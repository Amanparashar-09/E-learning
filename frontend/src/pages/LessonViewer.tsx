import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { Header } from '@/components/layout/Header';
import { Button } from '@/components/ui/button';
import { LoadingSkeleton } from '@/components/ui/LoadingSkeleton';
import { useToastNotification } from '@/components/ui/ToastNotification';
import { courseService, enrollmentService } from '@/services/api';
import type { Course, Enrollment } from '@/types';
import DOMPurify from 'dompurify';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, CheckCircle, Menu, X } from 'lucide-react';

const LessonViewer = () => {
  const { courseSlug, lessonId } = useParams();
  const navigate = useNavigate();
  const { showToast } = useToastNotification();
  
  const [course, setCourse] = useState<Course | null>(null);
  const [enrollment, setEnrollment] = useState<Enrollment | null>(null);
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      if (!courseSlug) return;
      
      setLoading(true);
      try {
        // Fetch course details
        const courseData = await courseService.getBySlug(courseSlug);
        setCourse(courseData);

        // Fetch enrollments to get the enrollment ID
        const enrollments = await enrollmentService.getMyEnrollments();
        const currentEnrollment = enrollments.find(e => e.courseId.slug === courseSlug);
        
        if (!currentEnrollment) {
          showToast('You are not enrolled in this course', 'error');
          navigate('/courses');
          return;
        }
        
        setEnrollment(currentEnrollment);
      } catch (error) {
        console.error('Failed to fetch course data:', error);
        showToast('Failed to load course', 'error');
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [courseSlug, navigate, showToast]);

  const currentLesson = course?.lessons.find((l) => l._id === lessonId) || course?.lessons[0];
  const currentIndex = course?.lessons.findIndex((l) => l._id === currentLesson?._id) ?? -1;
  const prevLesson = currentIndex > 0 ? course?.lessons[currentIndex - 1] : null;
  const nextLesson = currentIndex >= 0 && course?.lessons ? course.lessons[currentIndex + 1] : null;
  const isCompleted = enrollment?.completedLessonIds.includes(currentLesson?._id || '') || false;

  const handleMarkComplete = async () => {
    if (!enrollment || !currentLesson || updating) return;

    setUpdating(true);
    try {
      const updated = await enrollmentService.updateProgress(
        enrollment._id,
        currentLesson._id,
        !isCompleted
      );
      setEnrollment(updated);
      showToast(isCompleted ? 'Lesson unmarked' : 'Lesson completed!', 'success');
    } catch (error) {
      console.error('Failed to update progress:', error);
      showToast('Failed to update progress', 'error');
    } finally {
      setUpdating(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header />
        <div className="flex-1 p-12">
          <LoadingSkeleton variant="text" count={10} />
        </div>
      </div>
    );
  }

  if (!course || !currentLesson) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header />
        <div className="flex-1 flex items-center justify-center">
          <p>Lesson not found</p>
        </div>
      </div>
    );
  }

  const progress = enrollment ? Math.round((enrollment.completedLessonIds.length / course.lessons.length) * 100) : 0;

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <div className="flex-1 flex">
        {/* Sidebar */}
        <aside className={`fixed lg:static inset-y-0 left-0 z-40 w-72 bg-card border-r transform transition-transform ${sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}`}>
          <div className="p-4 border-b flex items-center justify-between">
            <div className="flex-1">
              <h2 className="font-semibold text-sm mb-1">Course Content</h2>
              <div className="w-full bg-muted rounded-full h-2">
                <div className="bg-primary h-2 rounded-full transition-all" style={{ width: `${progress}%` }} />
              </div>
              <p className="text-xs text-muted-foreground mt-1">{progress}% Complete</p>
            </div>
            <button className="lg:hidden ml-2" onClick={() => setSidebarOpen(false)}><X className="h-5 w-5" /></button>
          </div>
          <nav className="p-2 overflow-y-auto" style={{ maxHeight: 'calc(100vh - 180px)' }}>
            {course.lessons.map((lesson) => {
              const completed = enrollment?.completedLessonIds.includes(lesson._id) || false;
              return (
                <Link
                  key={lesson._id}
                  to={`/learn/${courseSlug}/${lesson._id}`}
                  className={`flex items-center gap-3 p-3 rounded-lg transition-colors ${lesson._id === currentLesson._id ? 'bg-primary/10 text-primary' : 'hover:bg-muted'}`}
                >
                  <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs flex-shrink-0 ${completed ? 'bg-primary text-primary-foreground' : 'bg-muted'}`}>
                    {completed ? <CheckCircle className="h-4 w-4" /> : lesson.order}
                  </span>
                  <span className="text-sm line-clamp-2">{lesson.title}</span>
                </Link>
              );
            })}
          </nav>
        </aside>

        {/* Main Content */}
        <main className="flex-1 overflow-auto">
          <div className="p-4 border-b flex items-center gap-4 lg:hidden">
            <button onClick={() => setSidebarOpen(true)}><Menu className="h-5 w-5" /></button>
            <span className="text-sm text-muted-foreground">Lesson {currentLesson.order}</span>
          </div>
          
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="max-w-4xl mx-auto p-6 lg:p-12">
            {currentLesson.videoUrl && (
              <div className="aspect-video mb-8 rounded-xl overflow-hidden bg-muted">
                <iframe src={currentLesson.videoUrl} className="w-full h-full" allowFullScreen title={currentLesson.title} />
              </div>
            )}
            
            <h1 className="text-2xl lg:text-3xl font-bold mb-6">{currentLesson.title}</h1>
            <div className="prose prose-slate max-w-none mb-8" dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(currentLesson.contentHtml) }} />
            
            <div className="flex flex-col sm:flex-row gap-4 items-center justify-between pt-6 border-t">
              <Button 
                onClick={handleMarkComplete} 
                variant={isCompleted ? 'secondary' : 'default'} 
                className="gap-2"
                disabled={updating}
              >
                <CheckCircle className="h-4 w-4" />
                {updating ? 'Updating...' : isCompleted ? 'Completed' : 'Mark as Complete'}
              </Button>
              
              <div className="flex gap-3">
                {prevLesson && (
                  <Link to={`/learn/${courseSlug}/${prevLesson._id}`}>
                    <Button variant="outline" className="gap-2"><ChevronLeft className="h-4 w-4" /> Previous</Button>
                  </Link>
                )}
                {nextLesson && (
                  <Link to={`/learn/${courseSlug}/${nextLesson._id}`}>
                    <Button className="gap-2">Next <ChevronRight className="h-4 w-4" /></Button>
                  </Link>
                )}
              </div>
            </div>
          </motion.div>
        </main>
      </div>
    </div>
  );
};

export default LessonViewer;
