import { useState, useEffect, useCallback } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { CourseCard } from '@/components/courses/CourseCard';
import { FilterBar } from '@/components/courses/FilterBar';
import { Pagination } from '@/components/ui/Pagination';
import { LoadingSkeleton } from '@/components/ui/LoadingSkeleton';
import { ErrorState } from '@/components/ui/ErrorState';
import { EmptyState } from '@/components/ui/EmptyState';
import type { CourseSummary, CourseFilters, PaginatedResponse } from '@/types';
import { courseService } from '@/services/api';
import { motion } from 'framer-motion';

// Mock data for demo purposes
const mockCourses: CourseSummary[] = [
  {
    _id: '1',
    title: 'Complete React Developer Course 2024',
    slug: 'complete-react-developer-2024',
    description: 'Master React from basics to advanced concepts including hooks, context, Redux, and building real-world applications.',
    price: 0,
    category: 'Web Development',
    difficulty: 'intermediate',
    thumbnailUrl: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800&h=450&fit=crop',
    lessonsCount: 45,
  },
  {
    _id: '2',
    title: 'Python for Data Science & Machine Learning',
    slug: 'python-data-science-ml',
    description: 'Learn Python programming for data analysis, visualization, and machine learning with hands-on projects.',
    price: 49,
    category: 'Data Science',
    difficulty: 'beginner',
    thumbnailUrl: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=800&h=450&fit=crop',
    lessonsCount: 62,
  },
  {
    _id: '3',
    title: 'Advanced TypeScript Masterclass',
    slug: 'advanced-typescript-masterclass',
    description: 'Deep dive into TypeScript advanced patterns, generics, decorators, and enterprise-level architecture.',
    price: 79,
    category: 'Web Development',
    difficulty: 'advanced',
    thumbnailUrl: 'https://images.unsplash.com/photo-1516116216624-53e697fedbea?w=800&h=450&fit=crop',
    lessonsCount: 38,
  },
  {
    _id: '4',
    title: 'UI/UX Design Fundamentals',
    slug: 'ui-ux-design-fundamentals',
    description: 'Learn the principles of user interface and experience design. Create beautiful, functional designs.',
    price: 0,
    category: 'Design',
    difficulty: 'beginner',
    thumbnailUrl: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800&h=450&fit=crop',
    lessonsCount: 28,
  },
  {
    _id: '5',
    title: 'Node.js Backend Development',
    slug: 'nodejs-backend-development',
    description: 'Build scalable server-side applications with Node.js, Express, and MongoDB. RESTful APIs and authentication.',
    price: 59,
    category: 'Web Development',
    difficulty: 'intermediate',
    thumbnailUrl: 'https://images.unsplash.com/photo-1627398242454-45a1465c2479?w=800&h=450&fit=crop',
    lessonsCount: 52,
  },
  {
    _id: '6',
    title: 'Digital Marketing Masterclass',
    slug: 'digital-marketing-masterclass',
    description: 'Comprehensive guide to SEO, social media marketing, email campaigns, and growth hacking strategies.',
    price: 39,
    category: 'Marketing',
    difficulty: 'beginner',
    thumbnailUrl: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=450&fit=crop',
    lessonsCount: 35,
  },
];

const Courses = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [courses, setCourses] = useState<CourseSummary[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [totalPages, setTotalPages] = useState(1);
  
  const [filters, setFilters] = useState<CourseFilters>({
    search: searchParams.get('search') || '',
    category: searchParams.get('category') || undefined,
    difficulty: searchParams.get('difficulty') || undefined,
    price: searchParams.get('price') || undefined,
    page: parseInt(searchParams.get('page') || '1'),
    limit: 9,
  });

  const fetchCourses = useCallback(async () => {
    setLoading(true);
    setError(null);
    
    try {
      // Try to fetch from API, fall back to mock data
      const response = await courseService.getAll(filters);
      setCourses(response.data);
      setTotalPages(response.totalPages);
    } catch {
      // Use mock data for demo
      let filtered = [...mockCourses];
      
      if (filters.search) {
        const search = filters.search.toLowerCase();
        filtered = filtered.filter(
          (c) =>
            c.title.toLowerCase().includes(search) ||
            c.description.toLowerCase().includes(search)
        );
      }
      
      if (filters.category) {
        filtered = filtered.filter((c) => c.category === filters.category);
      }
      
      if (filters.difficulty) {
        filtered = filtered.filter((c) => c.difficulty === filters.difficulty);
      }
      
      if (filters.price === 'free') {
        filtered = filtered.filter((c) => c.price === 0);
      } else if (filters.price === 'paid') {
        filtered = filtered.filter((c) => c.price > 0);
      }
      
      setCourses(filtered);
      setTotalPages(Math.ceil(filtered.length / (filters.limit || 9)));
    } finally {
      setLoading(false);
    }
  }, [filters]);

  useEffect(() => {
    fetchCourses();
  }, [fetchCourses]);

  const handleFilterChange = (newFilters: CourseFilters) => {
    setFilters(newFilters);
  };

  const handleSearch = () => {
    // Update URL params
    const params = new URLSearchParams();
    if (filters.search) params.set('search', filters.search);
    if (filters.category) params.set('category', filters.category);
    if (filters.difficulty) params.set('difficulty', filters.difficulty);
    if (filters.price) params.set('price', filters.price);
    params.set('page', '1');
    setSearchParams(params);
    
    setFilters((prev) => ({ ...prev, page: 1 }));
  };

  const handleClear = () => {
    setFilters({
      search: '',
      category: undefined,
      difficulty: undefined,
      price: undefined,
      page: 1,
      limit: 9,
    });
    setSearchParams({});
  };

  const handlePageChange = (page: number) => {
    setFilters((prev) => ({ ...prev, page }));
    searchParams.set('page', page.toString());
    setSearchParams(searchParams);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1">
        {/* Header Section */}
        <section className="bg-muted/50 py-12">
          <div className="container-wide">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center mb-8"
            >
              <h1 className="text-3xl md:text-4xl font-bold mb-4">
                Explore Our Courses
              </h1>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Discover hundreds of courses taught by industry experts. Find your perfect learning path.
              </p>
            </motion.div>

            <FilterBar
              filters={filters}
              onFilterChange={handleFilterChange}
              onSearch={handleSearch}
              onClear={handleClear}
            />
          </div>
        </section>

        {/* Courses Grid */}
        <section className="section-padding">
          <div className="container-wide">
            {loading ? (
              <LoadingSkeleton variant="card" count={6} />
            ) : error ? (
              <ErrorState message={error} onRetry={fetchCourses} />
            ) : courses.length === 0 ? (
              <EmptyState
                title="No courses found"
                message="Try adjusting your filters or search terms to find what you're looking for."
                actionLabel="Clear Filters"
                onAction={handleClear}
              />
            ) : (
              <>
                <div className="flex items-center justify-between mb-6">
                  <p className="text-muted-foreground">
                    Showing <span className="font-medium text-foreground">{courses.length}</span> courses
                  </p>
                </div>

                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
                  {courses.map((course, index) => (
                    <CourseCard key={course._id} course={course} index={index} />
                  ))}
                </div>

                <Pagination
                  currentPage={filters.page || 1}
                  totalPages={totalPages}
                  onPageChange={handlePageChange}
                />
              </>
            )}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Courses;
