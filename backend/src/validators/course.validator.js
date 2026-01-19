const { z } = require('zod');

// Create course validation schema
const createCourseSchema = z.object({
  title: z.string()
    .min(3, 'Title must be at least 3 characters')
    .max(200, 'Title cannot exceed 200 characters')
    .trim(),
  description: z.string()
    .min(10, 'Description must be at least 10 characters')
    .max(5000, 'Description cannot exceed 5000 characters'),
  price: z.number()
    .min(0, 'Price cannot be negative')
    .default(0),
  category: z.enum([
    'Web Development', 
    'Mobile Development', 
    'Data Science', 
    'AI & ML', 
    'DevOps', 
    'Design', 
    'Business', 
    'Marketing', 
    'Other'
  ]),
  difficulty: z.enum(['Beginner', 'Intermediate', 'Advanced']),
  thumbnailUrl: z.string().url().optional(),
  instructor: z.string().optional(),
  lessons: z.array(z.object({
    title: z.string().min(1, 'Lesson title is required'),
    contentHtml: z.string().default(''),
    videoUrl: z.string().url().optional().or(z.literal('')),
    order: z.number().min(0),
    duration: z.number().min(0).optional()
  })).optional(),
  isPublished: z.boolean().optional()
});

// Update course validation schema (all fields optional)
const updateCourseSchema = createCourseSchema.partial();

module.exports = {
  createCourseSchema,
  updateCourseSchema
};
