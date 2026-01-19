const { z } = require('zod');
const mongoose = require('mongoose');

// Enroll in course validation
const enrollSchema = z.object({
  courseId: z.string()
    .refine(val => mongoose.Types.ObjectId.isValid(val), {
      message: 'Invalid course ID'
    })
});

// Update progress validation
const updateProgressSchema = z.object({
  lessonId: z.string()
    .refine(val => mongoose.Types.ObjectId.isValid(val), {
      message: 'Invalid lesson ID'
    }),
  completed: z.boolean()
});

module.exports = {
  enrollSchema,
  updateProgressSchema
};
