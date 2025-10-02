import React, { useEffect, useRef, useCallback } from 'react';
import { Box, CircularProgress, Typography } from '@mui/material';
import CourseCard from './CourseCard';
import type { Course } from '../types';

interface Props {
  courses: Course[];
  loadedCount: number;
  onLoadMore: () => void;
  hasMore: boolean;
  onDelete: (courseId: string) => void;
  onEdit: (courseId: string) => void;
}

const CourseGridView: React.FC<Props> = ({
  courses,
  loadedCount,
  onLoadMore,
  hasMore,
  onDelete,
  onEdit,
}) => {
  const observerRef = useRef<IntersectionObserver | null>(null);
  const loadMoreRef = useRef<HTMLDivElement | null>(null);
  const isLoadingRef = useRef(false);

  const handleObserver = useCallback(
    (entries: IntersectionObserverEntry[]) => {
      const [target] = entries;
      if (target.isIntersecting && hasMore && !isLoadingRef.current) {
        isLoadingRef.current = true;
        onLoadMore();
        // Reset loading flag after a short delay
        setTimeout(() => {
          isLoadingRef.current = false;
        }, 500);
      }
    },
    [hasMore, onLoadMore]
  );

  useEffect(() => {
    const element = loadMoreRef.current;
    if (!element) return;

    const option = {
      root: null,
      rootMargin: '100px',
      threshold: 0,
    };

    observerRef.current = new IntersectionObserver(handleObserver, option);
    observerRef.current.observe(element);

    return () => {
      if (observerRef.current && element) {
        observerRef.current.unobserve(element);
      }
    };
  }, [handleObserver]);

  const displayedCourses = courses.slice(0, loadedCount);

  return (
    <Box>
      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: {
            xs: '1fr',
            sm: 'repeat(2, 1fr)',
            lg: 'repeat(3, 1fr)',
          },
          gap: 3,
          mb: 4,
        }}
      >
        {displayedCourses.map((course) => (
          <CourseCard
            key={course.id}
            course={course}
            onDelete={onDelete}
            onEdit={onEdit}
          />
        ))}
      </Box>

      {/* Intersection Observer Target */}
      <Box
        ref={loadMoreRef}
        sx={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          py: 4,
          minHeight: 80,
        }}
      >
        {hasMore ? (
          <Box sx={{ textAlign: 'center' }}>
            <CircularProgress size={40} />
            <Typography
              variant="body2"
              sx={{ color: '#6B7280', mt: 2 }}
            >
              Đang tải thêm khóa học...
            </Typography>
          </Box>
        ) : (
          displayedCourses.length > 0 && (
            <Typography
              variant="body2"
              sx={{ color: '#6B7280', fontWeight: 500 }}
            >
              Đã hiển thị tất cả {displayedCourses.length} khóa học
            </Typography>
          )
        )}
      </Box>

      {/* No Results */}
      {displayedCourses.length === 0 && (
        <Box sx={{ textAlign: 'center', py: 8 }}>
          <Typography
            variant="h5"
            sx={{ color: '#1A202C', fontWeight: 600, mb: 1 }}
          >
            Không tìm thấy khóa học
          </Typography>
          <Typography variant="body2" sx={{ color: '#6B7280' }}>
            Thử điều chỉnh bộ lọc hoặc từ khóa tìm kiếm
          </Typography>
        </Box>
      )}
    </Box>
  );
};

export default CourseGridView;
