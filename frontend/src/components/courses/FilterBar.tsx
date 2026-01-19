import { Search, X } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import type { CourseFilters } from '@/types';

interface FilterBarProps {
  filters: CourseFilters;
  onFilterChange: (filters: CourseFilters) => void;
  onSearch: () => void;
  onClear: () => void;
}

const categories = [
  'All Categories',
  'Web Development',
  'Mobile Development',
  'Data Science',
  'Machine Learning',
  'Design',
  'Business',
  'Marketing',
];

const difficulties = ['All Levels', 'beginner', 'intermediate', 'advanced'];

const priceOptions = [
  { value: 'all', label: 'All Prices' },
  { value: 'free', label: 'Free' },
  { value: 'paid', label: 'Paid' },
  { value: '0-50', label: 'Under $50' },
  { value: '50-100', label: '$50 - $100' },
  { value: '100+', label: '$100+' },
];

export const FilterBar: React.FC<FilterBarProps> = ({
  filters,
  onFilterChange,
  onSearch,
  onClear,
}) => {
  const hasActiveFilters =
    filters.search || filters.category || filters.difficulty || filters.price;

  return (
    <div className="bg-card rounded-xl border p-4 md:p-6 card-shadow">
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-5">
        {/* Search */}
        <div className="lg:col-span-2 relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search courses..."
            value={filters.search || ''}
            onChange={(e) => onFilterChange({ ...filters, search: e.target.value })}
            onKeyDown={(e) => e.key === 'Enter' && onSearch()}
            className="pl-9"
          />
        </div>

        {/* Category */}
        <Select
          value={filters.category || 'All Categories'}
          onValueChange={(value) =>
            onFilterChange({
              ...filters,
              category: value === 'All Categories' ? undefined : value,
            })
          }
        >
          <SelectTrigger>
            <SelectValue placeholder="Category" />
          </SelectTrigger>
          <SelectContent>
            {categories.map((cat) => (
              <SelectItem key={cat} value={cat}>
                {cat}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        {/* Difficulty */}
        <Select
          value={filters.difficulty || 'All Levels'}
          onValueChange={(value) =>
            onFilterChange({
              ...filters,
              difficulty: value === 'All Levels' ? undefined : value,
            })
          }
        >
          <SelectTrigger>
            <SelectValue placeholder="Difficulty" />
          </SelectTrigger>
          <SelectContent>
            {difficulties.map((diff) => (
              <SelectItem key={diff} value={diff}>
                {diff.charAt(0).toUpperCase() + diff.slice(1)}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        {/* Price */}
        <Select
          value={filters.price || 'all'}
          onValueChange={(value) =>
            onFilterChange({
              ...filters,
              price: value === 'all' ? undefined : value,
            })
          }
        >
          <SelectTrigger>
            <SelectValue placeholder="Price" />
          </SelectTrigger>
          <SelectContent>
            {priceOptions.map((option) => (
              <SelectItem key={option.value} value={option.value}>
                {option.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Action Buttons */}
      <div className="flex items-center gap-3 mt-4 pt-4 border-t">
        <Button onClick={onSearch}>Search Courses</Button>
        {hasActiveFilters && (
          <Button variant="ghost" onClick={onClear} className="gap-2">
            <X className="h-4 w-4" />
            Clear Filters
          </Button>
        )}
      </div>
    </div>
  );
};
