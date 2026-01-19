const mongoose = require('mongoose');

const enrollmentSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'User ID is required']
    },
    courseId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Course',
      required: [true, 'Course ID is required']
    },
    completedLessonIds: [{
      type: mongoose.Schema.Types.ObjectId
    }],
    enrolledAt: {
      type: Date,
      default: Date.now
    },
    lastAccessedAt: {
      type: Date,
      default: Date.now
    },
    completedAt: {
      type: Date
    },
    status: {
      type: String,
      enum: ['active', 'completed', 'dropped'],
      default: 'active'
    }
  },
  {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true }
  }
);

// Compound index to ensure one enrollment per user per course
enrollmentSchema.index({ userId: 1, courseId: 1 }, { unique: true });
enrollmentSchema.index({ userId: 1 });
enrollmentSchema.index({ courseId: 1 });
enrollmentSchema.index({ status: 1 });

// Virtual for progress percentage
enrollmentSchema.virtual('percentage').get(function () {
  // Will be populated when course is populated
  return 0; // Default, calculated in controller
});

// Method to calculate progress
enrollmentSchema.methods.calculateProgress = function (totalLessons) {
  if (!totalLessons || totalLessons === 0) return 0;
  const completed = this.completedLessonIds.length;
  return Math.round((completed / totalLessons) * 100);
};

// Method to mark lesson as complete/incomplete
enrollmentSchema.methods.toggleLessonCompletion = function (lessonId, completed) {
  const lessonObjectId = new mongoose.Types.ObjectId(lessonId);
  const index = this.completedLessonIds.findIndex(id => id.equals(lessonObjectId));

  if (completed && index === -1) {
    this.completedLessonIds.push(lessonObjectId);
  } else if (!completed && index !== -1) {
    this.completedLessonIds.splice(index, 1);
  }

  this.lastAccessedAt = new Date();
};

const Enrollment = mongoose.model('Enrollment', enrollmentSchema);

module.exports = Enrollment;
