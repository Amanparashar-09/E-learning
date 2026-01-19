require('dotenv').config();
const mongoose = require('mongoose');
const Course = require('../models/Course');

const sampleCourses = [
  {
    title: 'Complete Web Development Bootcamp',
    description: 'Learn HTML, CSS, JavaScript, React, Node.js, and MongoDB from scratch. Build real-world projects and become a full-stack developer.',
    price: 99.99,
    category: 'Web Development',
    difficulty: 'Beginner',
    instructor: 'John Doe',
    rating: 4.8,
    thumbnailUrl: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=640',
    lessons: [
      { title: 'Introduction to Web Development', contentHtml: '<h1>Welcome</h1><p>Introduction to the course</p>', videoUrl: 'https://example.com/video1', order: 0, duration: 15 },
      { title: 'HTML Fundamentals', contentHtml: '<p>Learn HTML basics</p>', videoUrl: '', order: 1, duration: 45 },
      { title: 'CSS Styling Basics', contentHtml: '<p>Master CSS</p>', videoUrl: '', order: 2, duration: 60 },
      { title: 'JavaScript Essentials', contentHtml: '<p>JavaScript fundamentals</p>', videoUrl: '', order: 3, duration: 90 },
      { title: 'Building Your First Project', contentHtml: '<p>Create a complete website</p>', videoUrl: '', order: 4, duration: 120 }
    ]
  },
  {
    title: 'Advanced React and Redux',
    description: 'Master React hooks, Context API, Redux, and build scalable applications. Includes Next.js and TypeScript.',
    price: 149.99,
    category: 'Web Development',
    difficulty: 'Advanced',
    instructor: 'Jane Smith',
    rating: 4.9,
    thumbnailUrl: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=640',
    lessons: [
      { title: 'React Hooks Deep Dive', contentHtml: '<p>useState, useEffect, and custom hooks</p>', videoUrl: '', order: 0, duration: 90 },
      { title: 'State Management with Redux', contentHtml: '<p>Redux toolkit and best practices</p>', videoUrl: '', order: 1, duration: 120 },
      { title: 'Next.js Framework', contentHtml: '<p>Server-side rendering and static generation</p>', videoUrl: '', order: 2, duration: 100 }
    ]
  },
  {
    title: 'Python for Data Science',
    description: 'Learn Python programming, NumPy, Pandas, Matplotlib, and machine learning basics. Perfect for aspiring data scientists.',
    price: 0,
    category: 'Data Science',
    difficulty: 'Intermediate',
    instructor: 'Dr. Alice Johnson',
    rating: 4.7,
    thumbnailUrl: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=640',
    lessons: [
      { title: 'Python Basics Review', contentHtml: '<p>Variables, functions, and control flow</p>', videoUrl: '', order: 0, duration: 45 },
      { title: 'NumPy Arrays', contentHtml: '<p>Working with arrays and matrices</p>', videoUrl: '', order: 1, duration: 60 },
      { title: 'Data Analysis with Pandas', contentHtml: '<p>DataFrames and data manipulation</p>', videoUrl: '', order: 2, duration: 75 },
      { title: 'Data Visualization', contentHtml: '<p>Matplotlib and Seaborn</p>', videoUrl: '', order: 3, duration: 50 }
    ]
  },
  {
    title: 'Machine Learning A-Z',
    description: 'Complete guide to machine learning algorithms, including regression, classification, clustering, and neural networks.',
    price: 199.99,
    category: 'AI & ML',
    difficulty: 'Advanced',
    instructor: 'Prof. Robert Chen',
    rating: 4.9,
    thumbnailUrl: 'https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=640',
    lessons: [
      { title: 'Introduction to ML', contentHtml: '<p>What is machine learning?</p>', videoUrl: '', order: 0, duration: 30 },
      { title: 'Linear Regression', contentHtml: '<p>Understanding regression models</p>', videoUrl: '', order: 1, duration: 90 },
      { title: 'Classification Algorithms', contentHtml: '<p>Logistic regression and decision trees</p>', videoUrl: '', order: 2, duration: 100 },
      { title: 'Neural Networks', contentHtml: '<p>Deep learning fundamentals</p>', videoUrl: '', order: 3, duration: 120 }
    ]
  },
  {
    title: 'DevOps Essentials',
    description: 'Master Docker, Kubernetes, CI/CD pipelines, and cloud deployment. Become a DevOps engineer.',
    price: 129.99,
    category: 'DevOps',
    difficulty: 'Intermediate',
    instructor: 'Mike Wilson',
    rating: 4.6,
    thumbnailUrl: 'https://images.unsplash.com/photo-1667372393119-3d4c48d07fc9?w=640',
    lessons: [
      { title: 'Docker Fundamentals', contentHtml: '<p>Containers and images</p>', videoUrl: '', order: 0, duration: 60 },
      { title: 'Kubernetes Basics', contentHtml: '<p>Orchestration and deployments</p>', videoUrl: '', order: 1, duration: 90 },
      { title: 'CI/CD with GitHub Actions', contentHtml: '<p>Automated pipelines</p>', videoUrl: '', order: 2, duration: 75 }
    ]
  },
  {
    title: 'UI/UX Design Masterclass',
    description: 'Learn design principles, Figma, user research, prototyping, and create stunning user interfaces.',
    price: 0,
    category: 'Design',
    difficulty: 'Beginner',
    instructor: 'Sarah Martinez',
    rating: 4.8,
    thumbnailUrl: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=640',
    lessons: [
      { title: 'Design Principles', contentHtml: '<p>Color, typography, and layout</p>', videoUrl: '', order: 0, duration: 40 },
      { title: 'Introduction to Figma', contentHtml: '<p>Getting started with Figma</p>', videoUrl: '', order: 1, duration: 50 },
      { title: 'User Research Methods', contentHtml: '<p>Understanding your users</p>', videoUrl: '', order: 2, duration: 45 },
      { title: 'Prototyping', contentHtml: '<p>Create interactive prototypes</p>', videoUrl: '', order: 3, duration: 60 }
    ]
  }
];

const seedCourses = async () => {
  try {
    // Connect to database
    await mongoose.connect(process.env.MONGO_URI);
    console.log('✅ Connected to MongoDB');

    // Delete existing courses
    await Course.deleteMany({});
    console.log('🗑️  Deleted existing courses');

    // Insert sample courses with slug generation
    const coursesWithSlugs = await Promise.all(
      sampleCourses.map(async (course) => {
        const { generateUniqueSlug } = require('../utils/slugify');
        const slug = await generateUniqueSlug(Course, course.title);
        return { ...course, slug };
      })
    );

    const courses = await Course.insertMany(coursesWithSlugs);
    console.log(`✅ Seeded ${courses.length} courses`);

    console.log('\n📚 Sample courses:');
    courses.forEach(course => {
      console.log(`   - ${course.title} (${course.slug})`);
    });

    mongoose.connection.close();
    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding courses:', error);
    console.error(error.stack);
    process.exit(1);
  }
};

seedCourses();
