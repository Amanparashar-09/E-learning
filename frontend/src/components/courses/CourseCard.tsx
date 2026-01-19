import { Link } from 'react-router-dom';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Clock, BookOpen, DollarSign } from 'lucide-react';
import type { CourseSummary } from '@/types';
import { motion } from 'framer-motion';

interface CourseCardProps {
  course: CourseSummary;
  index?: number;
}

const difficultyColors: Record<string, string> = {
  beginner: 'bg-primary/10 text-primary border-primary/20',
  intermediate: 'bg-accent/10 text-accent-foreground border-accent/20',
  advanced: 'bg-destructive/10 text-destructive border-destructive/20',
};

export const CourseCard: React.FC<CourseCardProps> = ({ course, index = 0 }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      className="group"
    >
      <Link to={`/courses/${course.slug}`}>
        <div className="bg-card rounded-xl border overflow-hidden card-shadow hover:card-shadow-hover transition-all duration-300 group-hover:-translate-y-1">
          {/* Thumbnail */}
          <div className="aspect-video relative overflow-hidden bg-muted">
            <img
              src={course.thumbnailUrl || '/placeholder.svg'}
              alt={course.title}
              className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
            />
            <div className="absolute top-3 left-3">
              <Badge variant="secondary" className={difficultyColors[course.difficulty]}>
                {course.difficulty}
              </Badge>
            </div>
          </div>

          {/* Content */}
          <div className="p-5">
            <div className="mb-3">
              <span className="text-xs font-medium text-primary uppercase tracking-wide">
                {course.category}
              </span>
            </div>
            
            <h3 className="font-semibold text-lg mb-2 line-clamp-2 group-hover:text-primary transition-colors">
              {course.title}
            </h3>
            
            <p className="text-sm text-muted-foreground line-clamp-2 mb-4">
              {course.description}
            </p>

            <div className="flex items-center gap-4 text-sm text-muted-foreground mb-4">
              <div className="flex items-center gap-1">
                <BookOpen className="h-4 w-4" />
                <span>{course.lessonsCount} lessons</span>
              </div>
              <div className="flex items-center gap-1">
                <Clock className="h-4 w-4" />
                <span>{Math.ceil(course.lessonsCount * 15)}min</span>
              </div>
            </div>

            <div className="flex items-center justify-between pt-4 border-t">
              <div className="flex items-center gap-1">
                {course.price === 0 ? (
                  <span className="font-bold text-primary">Free</span>
                ) : (
                  <>
                    <DollarSign className="h-4 w-4 text-foreground" />
                    <span className="font-bold text-lg">{course.price}</span>
                  </>
                )}
              </div>
              <Button size="sm" variant="ghost" className="group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                View Course
              </Button>
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
};
