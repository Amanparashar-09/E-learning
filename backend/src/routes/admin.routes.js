const express = require('express');
const {
  getAllUsers,
  getReports,
  updateUserRole
} = require('../controllers/admin.controller');
const { protect } = require('../middleware/auth');
const requireRole = require('../middleware/requireRole');

const router = express.Router();

// All admin routes require authentication and admin role
router.use(protect);
router.use(requireRole('admin'));

router.get('/users', getAllUsers);
router.get('/reports', getReports);
router.patch('/users/:id/role', updateUserRole);

module.exports = router;
