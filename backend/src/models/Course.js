const mongoose = require('mongoose');

const lessonSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Lesson title is required'],
    trim: true
  },
  contentHtml: {
    type: String,
    default: ''
  },
  videoUrl: {
    type: String,
    default: ''
  },
  order: {
    type: Number,
    required: true,
    min: 0
  },
  duration: {
    type: Number, // in minutes
    default: 0
  }
}, { _id: true });

const courseSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Course title is required'],
      trim: true,
      minlength: [3, 'Title must be at least 3 characters'],
      maxlength: [200, 'Title cannot exceed 200 characters']
    },
    slug: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true
    },
    description: {
      type: String,
      required: [true, 'Course description is required'],
      minlength: [10, 'Description must be at least 10 characters'],
      maxlength: [5000, 'Description cannot exceed 5000 characters']
    },
    price: {
      type: Number,
      required: [true, 'Price is required'],
      min: [0, 'Price cannot be negative'],
      default: 0
    },
    category: {
      type: String,
      required: [true, 'Category is required'],
      trim: true,
      enum: {
        values: ['Web Development', 'Mobile Development', 'Data Science', 'AI & ML', 
                 'DevOps', 'Design', 'Business', 'Marketing', 'Other'],
        message: '{VALUE} is not a valid category'
      }
    },
    difficulty: {
      type: String,
      required: [true, 'Difficulty level is required'],
      enum: {
        values: ['Beginner', 'Intermediate', 'Advanced'],
        message: '{VALUE} is not a valid difficulty level'
      }
    },
    thumbnailUrl: {
      type: String,
      default: 'https://via.placeholder.com/640x360?text=Course+Thumbnail'
    },
    lessons: [lessonSchema],
    isPublished: {
      type: Boolean,
      default: true
    },
    instructor: {
      type: String,
      default: 'Platform Instructor'
    },
    rating: {
      type: Number,
      default: 0,
      min: 0,
      max: 5
    },
    enrollmentCount: {
      type: Number,
      default: 0,
      min: 0
    }
  },
  {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true }
  }
);

// Indexes
// slug index already created via unique: true
courseSchema.index({ category: 1 });
courseSchema.index({ difficulty: 1 });
courseSchema.index({ price: 1 });
courseSchema.index({ isPublished: 1 });
courseSchema.index({ title: 'text', description: 'text' }); // Text search

// Virtual for total lessons
courseSchema.virtual('totalLessons').get(function () {
  return this.lessons ? this.lessons.length : 0;
});

// Virtual for total duration
courseSchema.virtual('totalDuration').get(function () {
  return this.lessons ? this.lessons.reduce((total, lesson) => total + (lesson.duration || 0), 0) : 0;
});

const Course = mongoose.model('Course', courseSchema);

module.exports = Course;
