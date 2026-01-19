const Enrollment = require('../models/Enrollment');
const Course = require('../models/Course');
const asyncHandler = require('../middleware/asyncHandler');
const { AppError } = require('../middleware/errorHandler');
const mongoose = require('mongoose');

/**
 * @route   POST /api/enroll
 * @desc    Enroll in a course
 * @access  Private
 */
exports.enrollCourse = asyncHandler(async (req, res, next) => {
  const { courseId } = req.body;
  const userId = req.user._id;

  // Check if course exists
  const course = await Course.findById(courseId);
  if (!course) {
    return next(new AppError('Course not found', 404));
  }

  if (!course.isPublished) {
    return next(new AppError('Course is not available for enrollment', 400));
  }

  // Check if already enrolled
  const existingEnrollment = await Enrollment.findOne({ userId, courseId });
  if (existingEnrollment) {
    return res.status(400).json({
      success: false,
      message: 'Already enrolled in this course'
    });
  }

  // Create enrollment
  const enrollment = await Enrollment.create({
    userId,
    courseId
  });

  // Increment enrollment count
  await Course.findByIdAndUpdate(courseId, {
    $inc: { enrollmentCount: 1 }
  });

  // Populate course details (including lessons for virtual fields)
  await enrollment.populate('courseId', 'title slug description thumbnailUrl lessons');

  res.status(201).json({
    success: true,
    data: enrollment
  });
});

/**
 * @route   GET /api/enrollments/me
 * @desc    Get current user's enrollments
 * @access  Private
 */
exports.getMyEnrollments = asyncHandler(async (req, res) => {
  const enrollments = await Enrollment.find({ userId: req.user._id })
    .populate('courseId', 'title slug description thumbnailUrl price category difficulty lessons')
    .sort('-enrolledAt');

  // Calculate progress for each enrollment
  const enrollmentsWithProgress = enrollments.map(enrollment => {
    const enrollmentObj = enrollment.toObject();
    
    if (enrollment.courseId && enrollment.courseId.lessons) {
      const totalLessons = enrollment.courseId.lessons.length;
      enrollmentObj.percentage = enrollment.calculateProgress(totalLessons);
    } else {
      enrollmentObj.percentage = 0;
    }

    return enrollmentObj;
  });

  res.status(200).json({
    success: true,
    count: enrollments.length,
    data: enrollmentsWithProgress
  });
});

/**
 * @route   GET /api/enrollments/:id
 * @desc    Get single enrollment with detailed progress
 * @access  Private
 */
exports.getEnrollment = asyncHandler(async (req, res, next) => {
  const enrollment = await Enrollment.findOne({
    _id: req.params.id,
    userId: req.user._id
  }).populate('courseId');

  if (!enrollment) {
    return next(new AppError('Enrollment not found', 404));
  }

  const enrollmentObj = enrollment.toObject();
  
  if (enrollment.courseId && enrollment.courseId.lessons) {
    const totalLessons = enrollment.courseId.lessons.length;
    enrollmentObj.percentage = enrollment.calculateProgress(totalLessons);
  }

  res.status(200).json({
    success: true,
    data: enrollmentObj
  });
});

/**
 * @route   PUT /api/enrollments/:id/progress
 * @desc    Update lesson completion progress
 * @access  Private
 */
exports.updateProgress = asyncHandler(async (req, res, next) => {
  const { lessonId, completed } = req.body;

  const enrollment = await Enrollment.findOne({
    _id: req.params.id,
    userId: req.user._id
  }).populate('courseId');

  if (!enrollment) {
    return next(new AppError('Enrollment not found', 404));
  }

  // Verify lesson exists in course
  const course = enrollment.courseId;
  const lessonExists = course.lessons.some(
    lesson => lesson._id.toString() === lessonId
  );

  if (!lessonExists) {
    return next(new AppError('Lesson not found in this course', 404));
  }

  // Toggle lesson completion
  enrollment.toggleLessonCompletion(lessonId, completed);

  // Check if course is completed (all lessons done)
  const totalLessons = course.lessons.length;
  const completedLessons = enrollment.completedLessonIds.length;

  if (completedLessons === totalLessons && totalLessons > 0) {
    enrollment.status = 'completed';
    enrollment.completedAt = new Date();
  } else if (enrollment.status === 'completed') {
    enrollment.status = 'active';
    enrollment.completedAt = null;
  }

  await enrollment.save();

  const enrollmentObj = enrollment.toObject();
  enrollmentObj.percentage = enrollment.calculateProgress(totalLessons);

  res.status(200).json({
    success: true,
    data: enrollmentObj
  });
});
