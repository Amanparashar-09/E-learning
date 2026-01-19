const express = require('express');
const {
  getCourses,
  getCourse,
  createCourse,
  updateCourse,
  deleteCourse
} = require('../controllers/courses.controller');
const { protect } = require('../middleware/auth');
const requireRole = require('../middleware/requireRole');
const validate = require('../middleware/validate');
const { createCourseSchema, updateCourseSchema } = require('../validators/course.validator');

const router = express.Router();

// Public routes
router.get('/', getCourses);
router.get('/:slug', getCourse);

// Admin routes
router.post(
  '/',
  protect,
  requireRole('admin'),
  validate(createCourseSchema),
  createCourse
);

router.put(
  '/:id',
  protect,
  requireRole('admin'),
  validate(updateCourseSchema),
  updateCourse
);

router.delete(
  '/:id',
  protect,
  requireRole('admin'),
  deleteCourse
);

module.exports = router;
