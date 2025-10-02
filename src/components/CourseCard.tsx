import React, { useState } from 'react';
import {
  Card,
  CardContent,
  CardMedia,
  Typography,
  Chip,
  Avatar,
  Stack,
  Box,
  IconButton,
  Fade,
  styled,
  alpha,
} from '@mui/material';
import {
  IconUsers,
  IconStar,
  IconClock,
  IconEdit,
  IconTrash,
} from '@tabler/icons-react';
import { useNavigate } from 'react-router-dom';
import type { Course } from '../types';
import LoadingSpinner from './LoadingSpinner';

interface CourseCardProps {
  course: Course;
  onDelete?: (courseId: string) => void;
  onEdit?: (courseId: string) => void;
}

const statusColors = {
  Live: 'success',
  New: 'primary',
  Upcoming: 'warning',
  Created: 'info',
  Assigned: 'secondary',
  Enrolled: 'success',
} as const;

// Custom styled components
const StyledCard = styled(Card)(({ theme }) => ({
  height: '100%',
  display: 'flex',
  flexDirection: 'column',
  background: theme.palette.mode === 'dark'
    ? 'linear-gradient(145deg, #151B3B, #1A2142)'
    : 'linear-gradient(145deg, #ffffff, #f8fafc)',
  borderRadius: (theme.shape.borderRadius as number) * 2,
  boxShadow: theme.palette.mode === 'dark'
    ? '0 6px 24px rgba(0, 0, 0, 0.4)'
    : '0 6px 24px rgba(0, 0, 0, 0.1)',
  overflow: 'hidden',
  transition: 'transform 0.3s ease, box-shadow 0.3s ease',
  cursor: 'pointer',
  '&:hover': {
    transform: 'translateY(-8px)',
    boxShadow: theme.palette.mode === 'dark'
      ? '0 12px 32px rgba(0, 0, 0, 0.6)'
      : '0 12px 32px rgba(0, 0, 0, 0.15)',
  },
}));

const StyledChip = styled(Chip)<{ chipcolor?: string }>(({ theme, chipcolor = 'success' }) => ({
  fontWeight: 700,
  fontSize: '0.75rem',
  padding: '4px 8px',
  borderRadius: theme.shape.borderRadius as number,
  background:
    chipcolor === 'success'
      ? 'linear-gradient(90deg, #2ECC71, #27AE60)'
      : chipcolor === 'primary'
      ? 'linear-gradient(90deg, #1E88E5, #1565C0)'
      : chipcolor === 'warning'
      ? 'linear-gradient(90deg, #F1C40F, #E67E22)'
      : chipcolor === 'info'
      ? 'linear-gradient(90deg, #00ACC1, #00838F)'
      : chipcolor === 'secondary'
      ? 'linear-gradient(90deg, #8E24AA, #6A1B9A)'
      : 'linear-gradient(90deg, #2ECC71, #27AE60)',
  color: '#fff',
  boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)',
  '& .MuiChip-label': {
    padding: '0 8px',
  },
}));

const StyledIconButton = styled(IconButton)(({ theme }) => ({
  backgroundColor: theme.palette.mode === 'dark'
    ? 'rgba(21, 27, 59, 0.95)'
    : 'rgba(255, 255, 255, 0.95)',
  boxShadow: theme.palette.mode === 'dark'
    ? '0 2px 8px rgba(0, 0, 0, 0.5)'
    : '0 2px 8px rgba(0, 0, 0, 0.1)',
  '&:hover': {
    backgroundColor: theme.palette.mode === 'dark'
      ? 'rgba(26, 33, 66, 1)'
      : '#ffffff',
    transform: 'scale(1.15)',
    boxShadow: theme.palette.mode === 'dark'
      ? '0 4px 12px rgba(0, 0, 0, 0.7)'
      : '0 4px 12px rgba(0, 0, 0, 0.15)',
  },
  transition: 'all 0.2s ease',
}));

const CertificationBadge = styled(Chip)(({ theme }) => ({
  fontWeight: 600,
  fontSize: '0.7rem',
  background: 'linear-gradient(90deg, #2ECC71, #27AE60)',
  color: '#fff',
  borderRadius: theme.shape.borderRadius as number,
  padding: '2px 6px',
}));

const CourseCard: React.FC<CourseCardProps> = ({ course, onDelete, onEdit }) => {
  const [isHovered, setIsHovered] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const handleEdit = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (onEdit) {
      onEdit(course.id);
    } else {
      setIsLoading(true);
      setTimeout(() => {
        setIsLoading(false);
        navigate(`/courses/edit/${course.id}`);
      }, 1000);
    }
  };

  const handleDelete = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (onDelete && window.confirm(`Are you sure you want to delete "${course.title}"?`)) {
      onDelete(course.id);
    }
  };

  const getCardDisplayText = (courseId: string) => {
    const texts = {
      '1': '> _',
      '2': 'HTTP Status Codes',
      '3': 'FastAPI',
      '4': 'Auth & JWT',
      '5': 'Variables & Functions',
      '6': 'GIT',
    };
    return texts[courseId as keyof typeof texts] || course.title;
  };

  return (
    <StyledCard
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={() => navigate(`/courses/${course.id}`)}
    >
      <Box sx={{ position: 'relative' }}>
        <CardMedia
          component="div"
          sx={{
            height: 180,
            backgroundImage: `url(${course.thumbnail || '/default-thumbnail.png'})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            position: 'relative',
            color: '#fff',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontWeight: 700,
            fontSize: { xs: '1.2rem', sm: '1.5rem' },
            '&::after': {
              content: '""',
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              background: 'linear-gradient(180deg, rgba(0,0,0,0.3), transparent)',
            },
          }}
        >
          {!course.thumbnail && getCardDisplayText(course.id)}
        </CardMedia>

        {/* Status Chip */}
        <StyledChip
          label={course.status}
          chipcolor={statusColors[course.status]}
          size="small"
          sx={{
            position: 'absolute',
            top: 12,
            right: 12,
            zIndex: 2,
          }}
        />

        <Fade in={isHovered} timeout={300}>
          <Box
            sx={{
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              backgroundColor: alpha('#000', 0.65),
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 2,
              zIndex: 3,
            }}
          >
            <StyledIconButton onClick={handleEdit} aria-label="Edit course">
              <IconEdit size={22} color="#1E88E5" />
            </StyledIconButton>
            <StyledIconButton onClick={handleDelete} aria-label="Delete course">
              <IconTrash size={22} color="#E74C3C" />
            </StyledIconButton>
          </Box>
        </Fade>
      </Box>

      <CardContent sx={{ flexGrow: 1, p: 3, pb: 2 }}>
        <Typography
          variant="h6"
          sx={{
            fontWeight: 700,
            color: (theme) => theme.palette.mode === 'dark' ? '#E8EAED' : '#1A202C',
            mb: 1.5,
            fontSize: { xs: '1rem', sm: '1.15rem' },
            lineHeight: 1.4,
            display: '-webkit-box',
            WebkitLineClamp: 2,
            WebkitBoxOrient: 'vertical',
            overflow: 'hidden',
          }}
        >
          {course.title}
        </Typography>

        <Typography
          variant="body2"
          sx={{
            color: (theme) => theme.palette.mode === 'dark' ? '#9CA3AF' : '#6B7280',
            mb: 2,
            fontSize: '0.85rem',
            lineHeight: 1.5,
            display: '-webkit-box',
            WebkitLineClamp: 3,
            WebkitBoxOrient: 'vertical',
            overflow: 'hidden',
          }}
        >
          {course.shortDescription || course.description}
        </Typography>

        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 2 }}>
          <Avatar
            sx={{
              width: 32,
              height: 32,
              fontSize: '0.9rem',
              bgcolor: (theme) => theme.palette.mode === 'dark' ? '#1F2937' : '#E5E7EB',
              color: (theme) => theme.palette.mode === 'dark' ? '#E8EAED' : '#1A202C',
              fontWeight: 600,
            }}
          >
            {course.instructorAvatar}
          </Avatar>
          <Box>
            <Typography
              variant="body2"
              sx={{ 
                color: (theme) => theme.palette.mode === 'dark' ? '#D1D5DB' : '#4B5563',
                fontWeight: 500,
                fontSize: '0.9rem'
              }}
            >
              {course.instructor}
            </Typography>
            {course.isCertified && (
              <CertificationBadge label="Certified" size="small" />
            )}
          </Box>
        </Box>

        <Stack
          direction="row"
          spacing={2}
          alignItems="center"
          sx={{ 
            color: (theme) => theme.palette.mode === 'dark' ? '#9CA3AF' : '#6B7280',
            fontSize: '0.85rem'
          }}
        >
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
            <IconStar
              size={16}
              fill={course.rating > 0 ? '#F1C40F' : 'none'}
              color={course.rating > 0 ? '#F1C40F' : '#ccc'}
            />
            <Typography variant="body2">
              {course.rating > 0 ? course.rating.toFixed(1) : 'N/A'}
            </Typography>
          </Box>

          <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
            <IconUsers size={16} />
            <Typography variant="body2">{course.students}</Typography>
          </Box>

          <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
            <IconClock size={16} />
            <Typography variant="body2">{course.duration}</Typography>
          </Box>
        </Stack>
      </CardContent>
      <LoadingSpinner open={isLoading} text="Đang chỉnh sửa..." />
    </StyledCard>
  );
};

export default CourseCard;