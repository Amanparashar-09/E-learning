const express = require('express');
const {
  enrollCourse,
  getMyEnrollments,
  getEnrollment,
  updateProgress
} = require('../controllers/enrollments.controller');
const { protect } = require('../middleware/auth');
const validate = require('../middleware/validate');
const { enrollSchema, updateProgressSchema } = require('../validators/enrollment.validator');

const router = express.Router();

// All routes require authentication
router.use(protect);

router.post('/', validate(enrollSchema), enrollCourse);
router.get('/', getMyEnrollments);
router.get('/:id', getEnrollment);
router.put('/:id/progress', validate(updateProgressSchema), updateProgress);

module.exports = router;
