const User = require('../models/User');
const Course = require('../models/Course');
const Enrollment = require('../models/Enrollment');
const asyncHandler = require('../middleware/asyncHandler');

/**
 * @route   GET /api/admin/users
 * @desc    Get all users
 * @access  Private/Admin
 */
exports.getAllUsers = asyncHandler(async (req, res) => {
  const page = parseInt(req.query.page, 10) || 1;
  const limit = parseInt(req.query.limit, 10) || 20;
  const skip = (page - 1) * limit;

  const users = await User.find()
    .select('-passwordHash')
    .sort('-createdAt')
    .skip(skip)
    .limit(limit);

  const totalUsers = await User.countDocuments();

  res.status(200).json({
    success: true,
    page,
    limit,
    totalPages: Math.ceil(totalUsers / limit),
    totalItems: totalUsers,
    data: users
  });
});

/**
 * @route   GET /api/admin/reports
 * @desc    Get platform statistics
 * @access  Private/Admin
 */
exports.getReports = asyncHandler(async (req, res) => {
  // Total counts
  const [totalUsers, totalCourses, totalEnrollments] = await Promise.all([
    User.countDocuments(),
    Course.countDocuments(),
    Enrollment.countDocuments()
  ]);

  // Active users (logged in last 30 days)
  const thirtyDaysAgo = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000);
  const activeUsers = await User.countDocuments({
    lastLogin: { $gte: thirtyDaysAgo }
  });

  // Top courses by enrollment
  const topCourses = await Course.find()
    .select('title slug enrollmentCount category')
    .sort('-enrollmentCount')
    .limit(10);

  // Enrollments by category
  const enrollmentsByCategory = await Enrollment.aggregate([
    {
      $lookup: {
        from: 'courses',
        localField: 'courseId',
        foreignField: '_id',
        as: 'course'
      }
    },
    { $unwind: '$course' },
    {
      $group: {
        _id: '$course.category',
        count: { $sum: 1 }
      }
    },
    { $sort: { count: -1 } }
  ]);

  // Recent enrollments
  const recentEnrollments = await Enrollment.find()
    .populate('userId', 'name email')
    .populate('courseId', 'title slug')
    .sort('-enrolledAt')
    .limit(10);

  res.status(200).json({
    success: true,
    data: {
      overview: {
        totalUsers,
        totalCourses,
        totalEnrollments,
        activeUsers
      },
      topCourses,
      enrollmentsByCategory,
      recentEnrollments
    }
  });
});

/**
 * @route   PATCH /api/admin/users/:id/role
 * @desc    Update user role
 * @access  Private/Admin
 */
exports.updateUserRole = asyncHandler(async (req, res) => {
  const { role } = req.body;

  if (!['user', 'admin'].includes(role)) {
    return res.status(400).json({
      success: false,
      message: 'Invalid role. Must be "user" or "admin"'
    });
  }

  const user = await User.findByIdAndUpdate(
    req.params.id,
    { role },
    { new: true, runValidators: true }
  ).select('-passwordHash');

  if (!user) {
    return res.status(404).json({
      success: false,
      message: 'User not found'
    });
  }

  res.status(200).json({
    success: true,
    data: user
  });
});
