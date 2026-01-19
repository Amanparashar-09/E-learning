const Course = require('../models/Course');
const asyncHandler = require('../middleware/asyncHandler');
const { AppError } = require('../middleware/errorHandler');
const { generateUniqueSlug } = require('../utils/slugify');
const ApiFeatures = require('../utils/apiFeatures');

/**
 * @route   GET /api/courses
 * @desc    Get all courses with filtering, search, pagination
 * @access  Public
 */
exports.getCourses = asyncHandler(async (req, res) => {
  // Build filter object
  let filter = { isPublished: true };

  // Category filter
  if (req.query.category) {
    filter.category = req.query.category;
  }

  // Difficulty filter
  if (req.query.difficulty) {
    filter.difficulty = req.query.difficulty;
  }

  // Price filter
  if (req.query.price) {
    if (req.query.price === 'free') {
      filter.price = 0;
    } else if (req.query.price === 'paid') {
      filter.price = { $gt: 0 };
    } else {
      // Support min/max price
      const priceRange = {};
      if (req.query.minPrice) priceRange.$gte = parseFloat(req.query.minPrice);
      if (req.query.maxPrice) priceRange.$lte = parseFloat(req.query.maxPrice);
      if (Object.keys(priceRange).length > 0) filter.price = priceRange;
    }
  }

  // Create API features instance
  const features = new ApiFeatures(Course.find(filter), req.query)
    .search(['title', 'description'])
    .sort()
    .limitFields()
    .paginate();

  // Execute query
  const courses = await features.query;

  // Get pagination data
  const paginationData = await features.getPaginationData(Course, filter);

  res.status(200).json({
    success: true,
    ...paginationData,
    data: courses
  });
});

/**
 * @route   GET /api/courses/:slug
 * @desc    Get single course by slug
 * @access  Public
 */
exports.getCourse = asyncHandler(async (req, res, next) => {
  const course = await Course.findOne({ 
    slug: req.params.slug,
    isPublished: true 
  });

  if (!course) {
    return next(new AppError('Course not found', 404));
  }

  res.status(200).json({
    success: true,
    data: course
  });
});

/**
 * @route   POST /api/courses
 * @desc    Create a new course
 * @access  Private/Admin
 */
exports.createCourse = asyncHandler(async (req, res) => {
  // Generate unique slug from title
  const slug = await generateUniqueSlug(Course, req.body.title);

  const course = await Course.create({
    ...req.body,
    slug
  });

  res.status(201).json({
    success: true,
    data: course
  });
});

/**
 * @route   PUT /api/courses/:id
 * @desc    Update course
 * @access  Private/Admin
 */
exports.updateCourse = asyncHandler(async (req, res, next) => {
  let course = await Course.findById(req.params.id);

  if (!course) {
    return next(new AppError('Course not found', 404));
  }

  // If title changed, regenerate slug
  if (req.body.title && req.body.title !== course.title) {
    req.body.slug = await generateUniqueSlug(Course, req.body.title, course._id);
  }

  course = await Course.findByIdAndUpdate(
    req.params.id,
    req.body,
    {
      new: true,
      runValidators: true
    }
  );

  res.status(200).json({
    success: true,
    data: course
  });
});

/**
 * @route   DELETE /api/courses/:id
 * @desc    Delete course
 * @access  Private/Admin
 */
exports.deleteCourse = asyncHandler(async (req, res, next) => {
  const course = await Course.findById(req.params.id);

  if (!course) {
    return next(new AppError('Course not found', 404));
  }

  await course.deleteOne();

  res.status(200).json({
    success: true,
    message: 'Course deleted successfully'
  });
});
