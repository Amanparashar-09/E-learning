import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { LoadingSkeleton } from '@/components/ui/LoadingSkeleton';
import { EmptyState } from '@/components/ui/EmptyState';
import { useAuth } from '@/contexts/AuthContext';
import type { Enrollment } from '@/types';
import { enrollmentService } from '@/services/api';
import { motion } from 'framer-motion';
import { BookOpen, Play, Trophy, TrendingUp, Target } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

const mockEnrollments: Enrollment[] = [
  {
    _id: 'e1',
    courseId: {
      _id: '1',
      title: 'Complete React Developer Course 2024',
      slug: 'complete-react-developer-2024',
      description: 'Master React from basics to advanced.',
      price: 0,
      category: 'Web Development',
      difficulty: 'intermediate',
      thumbnailUrl: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=400&h=225&fit=crop',
      lessonsCount: 10,
    },
    completedLessonIds: ['l1', 'l2', 'l3'],
    percentage: 30,
  },
];

const Dashboard = () => {
  const { user } = useAuth();
  const location = useLocation();
  const [enrollments, setEnrollments] = useState<Enrollment[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchEnrollments = async () => {
      setLoading(true);
      try {
        const data = await enrollmentService.getMyEnrollments();
        setEnrollments(data);
      } catch (error) {
        console.error('Failed to fetch enrollments:', error);
        setEnrollments([]);
      } finally {
        setLoading(false);
      }
    };
    fetchEnrollments();
  }, [location.key]);

  const totalCourses = enrollments.length;
  const completedCourses = enrollments.filter(e => e.percentage === 100).length;
  const inProgressCourses = enrollments.filter(e => e.percentage > 0 && e.percentage < 100).length;
  const avgProgress = totalCourses > 0
    ? Math.round(enrollments.reduce((sum, e) => sum + e.percentage, 0) / totalCourses)
    : 0;

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 section-padding">
        <div className="container-wide">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
            <h1 className="text-3xl font-bold mb-2">Welcome back, {user?.name || 'Learner'}! 👋</h1>
            <p className="text-muted-foreground">Continue your learning journey and achieve your goals</p>
          </motion.div>

          {loading ? (
            <LoadingSkeleton variant="card" count={3} />
          ) : (
            <div className="space-y-6">
              {/* Stats Cards */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
                  <Card>
                    <CardContent className="p-6">
                      <div className="flex items-center gap-4">
                        <div className="p-3 rounded-lg bg-primary/10">
                          <BookOpen className="h-5 w-5 text-primary" />
                        </div>
                        <div>
                          <p className="text-sm text-muted-foreground">Total Courses</p>
                          <p className="text-2xl font-bold">{totalCourses}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
                  <Card>
                    <CardContent className="p-6">
                      <div className="flex items-center gap-4">
                        <div className="p-3 rounded-lg bg-green-500/10">
                          <Target className="h-5 w-5 text-green-600" />
                        </div>
                        <div>
                          <p className="text-sm text-muted-foreground">In Progress</p>
                          <p className="text-2xl font-bold">{inProgressCourses}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
                  <Card>
                    <CardContent className="p-6">
                      <div className="flex items-center gap-4">
                        <div className="p-3 rounded-lg bg-yellow-500/10">
                          <Trophy className="h-5 w-5 text-yellow-600" />
                        </div>
                        <div>
                          <p className="text-sm text-muted-foreground">Completed</p>
                          <p className="text-2xl font-bold">{completedCourses}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}>
                  <Card>
                    <CardContent className="p-6">
                      <div className="flex items-center gap-4">
                        <div className="p-3 rounded-lg bg-blue-500/10">
                          <TrendingUp className="h-5 w-5 text-blue-600" />
                        </div>
                        <div>
                          <p className="text-sm text-muted-foreground">Avg Progress</p>
                          <p className="text-2xl font-bold">{avgProgress}%</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              </div>

              {enrollments.length === 0 ? (
                <EmptyState
                  title="No courses yet"
                  message="Start your learning journey by enrolling in a course."
                  actionLabel="Browse Courses"
                  actionHref="/courses"
                />
              ) : (
                <div>
                  <h2 className="text-2xl font-bold mb-4">My Courses</h2>
                  <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {enrollments.map((enrollment, index) => (
                      <motion.div
                        key={enrollment._id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className="bg-card rounded-xl border overflow-hidden card-shadow"
                      >
                        <div className="aspect-video relative">
                          <img src={enrollment.courseId.thumbnailUrl} alt={enrollment.courseId.title} className="w-full h-full object-cover" />
                          {enrollment.percentage === 100 && (
                            <div className="absolute top-3 right-3 p-2 rounded-full bg-primary">
                              <Trophy className="h-4 w-4 text-primary-foreground" />
                            </div>
                          )}
                        </div>
                        <div className="p-5">
                          <h3 className="font-semibold mb-2 line-clamp-2">{enrollment.courseId.title}</h3>
                          <div className="flex items-center gap-2 text-sm text-muted-foreground mb-4">
                            <BookOpen className="h-4 w-4" />
                            <span>{enrollment.completedLessonIds.length}/{enrollment.courseId.lessons?.length || enrollment.courseId.lessonsCount || 0} lessons</span>
                          </div>
                          <Progress value={enrollment.percentage} className="mb-4" />
                          <Link to={`/learn/${enrollment.courseId.slug}/l1`}>
                            <Button className="w-full gap-2">
                              <Play className="h-4 w-4" />
                              {enrollment.percentage > 0 ? 'Continue' : 'Start'} Learning
                            </Button>
                          </Link>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Dashboard;
