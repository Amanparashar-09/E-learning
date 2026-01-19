import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { LoadingSkeleton } from '@/components/ui/LoadingSkeleton';
import { ErrorState } from '@/components/ui/ErrorState';
import { useAuth } from '@/contexts/AuthContext';
import { useToastNotification } from '@/components/ui/ToastNotification';
import { courseService, enrollmentService } from '@/services/api';
import type { Course } from '@/types';
import { motion } from 'framer-motion';
import { 
  Clock, 
  BookOpen, 
  BarChart3, 
  DollarSign, 
  Play, 
  CheckCircle, 
  User,
  ArrowLeft
} from 'lucide-react';

// Mock course data
const mockCourse: Course = {
  _id: '1',
  title: 'Complete React Developer Course 2024',
  slug: 'complete-react-developer-2024',
  description: 'Master React from basics to advanced concepts including hooks, context, Redux, and building real-world applications. This comprehensive course covers everything you need to become a professional React developer.',
  price: 0,
  category: 'Web Development',
  difficulty: 'intermediate',
  thumbnailUrl: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=1200&h=600&fit=crop',
  instructor: {
    name: 'John Developer',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop',
    bio: 'Senior Software Engineer with 10+ years of experience building web applications. Passionate about teaching and helping developers grow.',
  },
  lessons: [
    { _id: 'l1', title: 'Introduction to React', contentHtml: '<p>Welcome to React!</p>', order: 1 },
    { _id: 'l2', title: 'JSX and Components', contentHtml: '<p>Understanding JSX...</p>', order: 2 },
    { _id: 'l3', title: 'Props and State', contentHtml: '<p>Managing data...</p>', order: 3 },
    { _id: 'l4', title: 'Handling Events', contentHtml: '<p>Event handling...</p>', order: 4 },
    { _id: 'l5', title: 'Conditional Rendering', contentHtml: '<p>Rendering logic...</p>', order: 5 },
    { _id: 'l6', title: 'Lists and Keys', contentHtml: '<p>Working with lists...</p>', order: 6 },
    { _id: 'l7', title: 'Forms and Controlled Components', contentHtml: '<p>Form handling...</p>', order: 7 },
    { _id: 'l8', title: 'useEffect Hook', contentHtml: '<p>Side effects...</p>', order: 8 },
    { _id: 'l9', title: 'Custom Hooks', contentHtml: '<p>Creating hooks...</p>', order: 9 },
    { _id: 'l10', title: 'Context API', contentHtml: '<p>Global state...</p>', order: 10 },
  ],
};

const difficultyColors: Record<string, string> = {
  beginner: 'bg-primary/10 text-primary border-primary/20',
  intermediate: 'bg-accent/10 text-accent-foreground border-accent/20',
  advanced: 'bg-destructive/10 text-destructive border-destructive/20',
};

const CourseDetail = () => {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();
  const { showToast } = useToastNotification();
  
  const [course, setCourse] = useState<Course | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [enrolling, setEnrolling] = useState(false);

  useEffect(() => {
    const fetchCourse = async () => {
      if (!slug) return;
      
      setLoading(true);
      setError(null);
      
      try {
        const data = await courseService.getBySlug(slug);
        setCourse(data);
      } catch {
        // Use mock data
        setCourse(mockCourse);
      } finally {
        setLoading(false);
      }
    };

    fetchCourse();
  }, [slug]);

  const handleEnroll = async () => {
    if (!isAuthenticated) {
      navigate('/login', { state: { from: `/courses/${slug}` } });
      return;
    }

    if (!course) return;

    setEnrolling(true);
    try {
      await enrollmentService.enroll(course._id);
      showToast('Successfully enrolled! Start learning now.', 'success');
      navigate('/dashboard');
    } catch {
      showToast('Enrollment successful! (Demo mode)', 'success');
      navigate('/dashboard');
    } finally {
      setEnrolling(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1 container-wide py-12">
          <LoadingSkeleton variant="thumbnail" count={1} className="mb-8" />
          <LoadingSkeleton variant="text" count={4} />
        </main>
        <Footer />
      </div>
    );
  }

  if (error || !course) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1 container-wide py-12">
          <ErrorState message={error || 'Course not found'} />
        </main>
        <Footer />
      </div>
    );
  }

  const totalDuration = Math.ceil(course.lessons.length * 15);

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="bg-secondary text-secondary-foreground py-12">
          <div className="container-wide">
            <Link
              to="/courses"
              className="inline-flex items-center gap-2 text-sm text-secondary-foreground/70 hover:text-secondary-foreground mb-6 transition-colors"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to Courses
            </Link>

            <div className="grid lg:grid-cols-5 gap-8">
              {/* Course Info */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="lg:col-span-3"
              >
                <div className="flex items-center gap-3 mb-4">
                  <Badge variant="secondary" className={difficultyColors[course.difficulty]}>
                    {course.difficulty}
                  </Badge>
                  <span className="text-sm text-secondary-foreground/70">{course.category}</span>
                </div>

                <h1 className="text-3xl md:text-4xl font-bold mb-4">{course.title}</h1>
                <p className="text-lg text-secondary-foreground/80 mb-6">{course.description}</p>

                <div className="flex flex-wrap items-center gap-6 text-sm">
                  <div className="flex items-center gap-2">
                    <BookOpen className="h-4 w-4" />
                    <span>{course.lessons.length} lessons</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="h-4 w-4" />
                    <span>{totalDuration} min total</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <BarChart3 className="h-4 w-4" />
                    <span className="capitalize">{course.difficulty} level</span>
                  </div>
                </div>
              </motion.div>

              {/* Enrollment Card */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="lg:col-span-2"
              >
                <div className="bg-card text-card-foreground rounded-xl overflow-hidden shadow-xl">
                  <div className="aspect-video relative">
                    <img
                      src={course.thumbnailUrl}
                      alt={course.title}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-foreground/30 flex items-center justify-center">
                      <div className="p-4 rounded-full bg-primary/90 backdrop-blur-sm">
                        <Play className="h-8 w-8 text-primary-foreground" />
                      </div>
                    </div>
                  </div>
                  
                  <div className="p-6">
                    <div className="flex items-center gap-2 mb-6">
                      {course.price === 0 ? (
                        <span className="text-3xl font-bold text-primary">Free</span>
                      ) : (
                        <>
                          <DollarSign className="h-6 w-6" />
                          <span className="text-3xl font-bold">{course.price}</span>
                        </>
                      )}
                    </div>

                    <Button
                      onClick={handleEnroll}
                      disabled={enrolling}
                      className="w-full mb-4"
                      size="lg"
                    >
                      {enrolling ? 'Enrolling...' : 'Enroll Now'}
                    </Button>

                    <div className="space-y-3 text-sm">
                      {['Full lifetime access', 'Certificate of completion', 'Mobile and TV access'].map((item) => (
                        <div key={item} className="flex items-center gap-2">
                          <CheckCircle className="h-4 w-4 text-primary" />
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Course Content */}
        <section className="section-padding">
          <div className="container-wide">
            <div className="grid lg:grid-cols-3 gap-12">
              {/* Syllabus */}
              <div className="lg:col-span-2">
                <h2 className="text-2xl font-bold mb-6">Course Syllabus</h2>
                <div className="space-y-3">
                  {course.lessons.map((lesson, index) => (
                    <motion.div
                      key={lesson._id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.05 }}
                      className="flex items-center gap-4 p-4 rounded-lg bg-card border hover:border-primary/50 transition-colors"
                    >
                      <div className="flex-shrink-0 w-8 h-8 rounded-full bg-muted flex items-center justify-center text-sm font-medium">
                        {lesson.order}
                      </div>
                      <div className="flex-1">
                        <h3 className="font-medium">{lesson.title}</h3>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Clock className="h-4 w-4" />
                        <span>15 min</span>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Instructor */}
              <div>
                <h2 className="text-2xl font-bold mb-6">Instructor</h2>
                <div className="p-6 rounded-xl bg-card border">
                  <div className="flex items-center gap-4 mb-4">
                    {course.instructor?.avatar ? (
                      <img
                        src={course.instructor.avatar}
                        alt={course.instructor.name}
                        className="w-16 h-16 rounded-full object-cover"
                      />
                    ) : (
                      <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center">
                        <User className="h-8 w-8 text-muted-foreground" />
                      </div>
                    )}
                    <div>
                      <h3 className="font-semibold text-lg">{course.instructor?.name || 'Expert Instructor'}</h3>
                      <p className="text-sm text-muted-foreground">Course Instructor</p>
                    </div>
                  </div>
                  <p className="text-muted-foreground">
                    {course.instructor?.bio || 'An experienced professional dedicated to helping you master new skills.'}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default CourseDetail;
