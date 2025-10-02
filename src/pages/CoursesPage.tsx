import React, { useState, useEffect, useMemo } from 'react';
import {
  Box,
  Typography,
  Button,
  Tabs,
  Tab,
  TextField,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  Checkbox,
  FormControlLabel,
  ToggleButtonGroup,
  ToggleButton,
  Stack,
  styled,
  alpha,
  useTheme,
  useMediaQuery,
} from '@mui/material';
import {
  IconBook,
  IconPlus,
  IconSearch,
  IconLayoutGrid,
  IconLayoutList,
  IconArrowUp,
  IconArrowDown,
  IconSortAscending,
} from '@tabler/icons-react';
import { useNavigate } from 'react-router-dom';

import CourseGridView from '../components/CourseGridView';
import CourseTableView from '../components/CourseTableView';
import LoadingSpinner from '../components/LoadingSpinner';

import { useCourseStore } from '../stores/course-store';
import { useCourseFilterStore } from '../stores/course-filter-store';
import { useDebounce } from '../hooks';

const StyledTab = styled(Tab)(({ theme }) => ({
  textTransform: 'none',
  fontWeight: 600,
  fontSize: '0.9rem',
  color: theme.palette.text.secondary,
  minHeight: 42,
  '&.Mui-selected': {
    color: theme.palette.primary.main,
    backgroundColor: alpha(theme.palette.primary.main, theme.palette.mode === 'dark' ? 0.15 : 0.1),
    borderRadius: theme.shape.borderRadius,
  },
  '&:hover': {
    color: theme.palette.primary.main,
    backgroundColor: alpha(theme.palette.primary.main, theme.palette.mode === 'dark' ? 0.08 : 0.05),
  },
  padding: '10px 16px',
  [theme.breakpoints.up('sm')]: {
    fontSize: '1rem',
    minHeight: 48,
    padding: '12px 24px',
  },
  transition: 'all 0.3s ease',
}));

const StyledButton = styled(Button)(({ theme }) => ({
  borderRadius: (theme.shape.borderRadius as number) * 2,
  padding: '10px 20px',
  textTransform: 'none',
  fontWeight: 600,
  backgroundColor: theme.palette.primary.main,
  color: theme.palette.common.white,
  boxShadow:
    theme.palette.mode === 'dark'
      ? '0 4px 12px rgba(30, 136, 229, 0.3)'
      : '0 4px 12px rgba(0, 0, 0, 0.1)',
  '&:hover': {
    backgroundColor: theme.palette.primary.dark,
    boxShadow:
      theme.palette.mode === 'dark'
        ? '0 6px 16px rgba(30, 136, 229, 0.4)'
        : '0 6px 16px rgba(0, 0, 0, 0.15)',
    transform: 'translateY(-2px)',
  },
  [theme.breakpoints.down('sm')]: {
    padding: '8px 16px',
    fontSize: '0.875rem',
  },
  transition: 'all 0.3s ease',
}));

const StyledTextField = styled(TextField)(({ theme }) => ({
  '& .MuiOutlinedInput-root': {
    borderRadius: (theme.shape.borderRadius as number) * 2,
    backgroundColor: theme.palette.background.paper,
    '&:hover fieldset': {
      borderColor: theme.palette.primary.main,
    },
    '&.Mui-focused fieldset': {
      borderColor: theme.palette.primary.main,
    },
  },
  '& .MuiInputBase-input': {
    padding: '12px 14px',
    fontSize: '0.9rem',
    [theme.breakpoints.down('sm')]: {
      fontSize: '0.875rem',
      padding: '10px 12px',
    },
  },
}));

const StyledFormControl = styled(FormControl)(({ theme }) => ({
  '& .MuiOutlinedInput-root': {
    borderRadius: (theme.shape.borderRadius as number) * 2,
    backgroundColor: theme.palette.background.paper,
    '&:hover fieldset': {
      borderColor: theme.palette.primary.main,
    },
    '&.Mui-focused fieldset': {
      borderColor: theme.palette.primary.main,
    },
  },
  '& .MuiInputBase-input': {
    fontSize: '0.9rem',
    [theme.breakpoints.down('sm')]: {
      fontSize: '0.875rem',
    },
  },
}));

const CoursesPage: React.FC = () => {
  const navigate = useNavigate();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));

  const { courses: allCourses, removeCourse } = useCourseStore();

  const {
    searchTerm,
    setSearchTerm,
    sortField,
    sortOrder,
    setSortField,
    toggleSortOrder,
    viewMode,
    setViewMode,
    currentPage,
    setCurrentPage,
    itemsPerPage,
    setItemsPerPage,
    loadedItemsCount,
    setLoadedItemsCount,
  } = useCourseFilterStore();

  const [selectedTab, setSelectedTab] = useState(0);
  const [localSearchTerm, setLocalSearchTerm] = useState(searchTerm);
  const [selectedCategory, setSelectedCategory] = useState('');
  const [showCertifiedOnly, setShowCertifiedOnly] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [loadingText, setLoadingText] = useState('Đang tải');

  useEffect(() => {
    setLocalSearchTerm(searchTerm);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []); // only on mount

  const debouncedSearchTerm = useDebounce(localSearchTerm, 1000);

  useEffect(() => {
    setSearchTerm(debouncedSearchTerm);
  }, [debouncedSearchTerm, setSearchTerm]);

  const tabLabels = useMemo(
    () => ['All', 'Live', 'New', 'Upcoming', 'Created', 'Assigned', 'Enrolled'],
    []
  );

  const categories = useMemo(
    () => [
      'All',
      'Development',
      'Web Development',
      'API Development',
      'Security',
      'Programming Basics',
      'Version Control',
      'Data Science',
      'DevOps',
      'Cloud Computing',
      'Mobile Development',
      'Machine Learning',
    ],
    []
  );

  const filteredAndSortedCourses = useMemo(() => {
    const result = allCourses.filter((course) => {
      const matchesTab = selectedTab === 0 || course.status === tabLabels[selectedTab];
      const matchesSearch =
        course.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (course.shortDescription?.toLowerCase().includes(searchTerm.toLowerCase()) ?? false) ||
        course.description.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory =
        !selectedCategory || selectedCategory === 'All' || course.category === selectedCategory;
      const matchesCertification = !showCertifiedOnly || course.isCertified;

      return matchesTab && matchesSearch && matchesCategory && matchesCertification;
    });

    result.sort((a, b) => {
      let compareValue = 0;

      if (sortField === 'name') {
        compareValue = a.title.localeCompare(b.title);
      } else if (sortField === 'createdAt') {
        const dateA = a.createdAt ? new Date(a.createdAt).getTime() : 0;
        const dateB = b.createdAt ? new Date(b.createdAt).getTime() : 0;
        compareValue = dateA - dateB;
      }

      return sortOrder === 'asc' ? compareValue : -compareValue;
    });

    return result;
  }, [allCourses, selectedTab, searchTerm, selectedCategory, showCertifiedOnly, sortField, sortOrder, tabLabels]);

  const totalPages = Math.ceil(filteredAndSortedCourses.length / itemsPerPage);

  useEffect(() => {
    setIsLoading(true);
    setLoadingText('Đang lọc khóa học...');
    const timer = setTimeout(() => {
      setCurrentPage(1);
      // Reset về 9 hoặc số khóa học thực tế (nếu ít hơn 9)
      setLoadedItemsCount(Math.min(9, filteredAndSortedCourses.length));
      setIsLoading(false);
    }, 500);

    return () => clearTimeout(timer);
  }, [selectedTab, searchTerm, selectedCategory, showCertifiedOnly, filteredAndSortedCourses.length, setCurrentPage, setLoadedItemsCount]);

  const handleNewCourse = () => {
    setIsLoading(true);
    setLoadingText('Đang chuyển đến trang tạo khóa học...');
    setTimeout(() => {
      setIsLoading(false);
      navigate('/courses/new');
    }, 500);
  };

  const handleDeleteCourse = (courseId: string) => {
    setIsLoading(true);
    setLoadingText('Đang xóa khóa học...');
    setTimeout(() => {
      removeCourse(courseId);
      setIsLoading(false);
    }, 500);
  };

  const handleEditCourse = (courseId: string) => {
    setIsLoading(true);
    setLoadingText('Đang chuyển đến trang chỉnh sửa...');
    setTimeout(() => {
      setIsLoading(false);
      navigate(`/courses/edit/${courseId}`);
    }, 500);
  };

  const handleLoadMore = () => {
    setLoadedItemsCount(Math.min(loadedItemsCount + itemsPerPage, filteredAndSortedCourses.length));
  };

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  };

  const hasMoreItems = loadedItemsCount < filteredAndSortedCourses.length;

  return (
    <Box sx={{ mx: 'auto', px: { xs: 1, sm: 2, md: 3, lg: 4 }, py: { xs: 2, sm: 3, md: 4 } }}>
      <Box
        sx={{
          display: 'flex',
          flexDirection: { xs: 'column', sm: 'row' },
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 2,
          mb: { xs: 2, sm: 3, md: 4 },
        }}
      >
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
          <IconBook size={32} color="#1E88E5" />
          <Typography
            variant="h3"
            sx={{
              fontWeight: 700,
              color: 'text.primary',
              fontSize: { xs: '1.5rem', sm: '2rem', md: '2.5rem' },
            }}
          >
            Explore Courses
          </Typography>
        </Box>

        <StyledButton
          variant="contained"
          startIcon={<IconPlus size={20} />}
          onClick={handleNewCourse}
          fullWidth={isMobile}
          sx={{ width: { xs: '100%', sm: 'auto' } }}
        >
          Create New Course
        </StyledButton>
      </Box>
      <Box
        sx={{
          backgroundColor: (theme) =>
            theme.palette.mode === 'dark'
              ? alpha(theme.palette.background.paper, 0.6)
              : '#F7FAFC',
          borderRadius: 3,
          p: { xs: 2, sm: 3 },
          mb: 4,
          boxShadow: (theme) =>
            theme.palette.mode === 'dark'
              ? '0 2px 8px rgba(0, 0, 0, 0.3)'
              : '0 2px 8px rgba(0, 0, 0, 0.05)',
        }}
      >
        <Tabs
          value={selectedTab}
          onChange={(_, newValue) => setSelectedTab(newValue)}
          variant="scrollable"
          scrollButtons="auto"
          sx={{
            mb: 3,
            '& .MuiTabs-indicator': {
              backgroundColor: '#1E88E5',
              height: 3,
            },
          }}
        >
          {tabLabels.map((label) => (
            <StyledTab key={label} label={label} />
          ))}
        </Tabs>

        <Stack spacing={2}>
          <Stack
            direction={isMobile ? 'column' : 'row'}
            spacing={2}
            sx={{ width: '100%' }}
          >
            <StyledTextField
              placeholder="Tìm kiếm khóa học..."
              variant="outlined"
              size="small"
              value={localSearchTerm}
              onChange={(e) => setLocalSearchTerm(e.target.value)}
              InputProps={{
                startAdornment: (
                  <IconSearch size={20} style={{ marginRight: 8, color: '#6B7280' }} />
                ),
              }}
              sx={{ width: '100%', maxWidth: isMobile ? '100%' : 1200 }}
            />

            <StyledFormControl size="small" sx={{ width: '100%', maxWidth: isMobile ? '100%' : 300 }}>
              <InputLabel>Danh mục</InputLabel>
              <Select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                label="Danh mục"
              >
                {categories.map((category) => (
                  <MenuItem key={category} value={category === 'All' ? '' : category}>
                    {category}
                  </MenuItem>
                ))}
              </Select>
            </StyledFormControl>
          </Stack>
          <Stack
            direction={isMobile ? 'column' : 'row'}
            spacing={2}
            sx={{ width: '100%' }}
          >
            <StyledFormControl size="small" sx={{ width: '100%', maxWidth: isMobile ? '100%' : 300 }}>
              <InputLabel>Sắp xếp theo</InputLabel>
              <Select
                value={sortField}
                onChange={(e) => setSortField(e.target.value as 'name' | 'createdAt')}
                label="Sắp xếp theo"
                startAdornment={<IconSortAscending size={18} style={{ marginRight: 8 }} />}
              >
                <MenuItem value="name">Tên khóa học</MenuItem>
                <MenuItem value="createdAt">Ngày tạo</MenuItem>
              </Select>
            </StyledFormControl>

            <Button
              variant="outlined"
              onClick={toggleSortOrder}
              startIcon={sortOrder === 'asc' ? <IconArrowUp size={18} /> : <IconArrowDown size={18} />}
              fullWidth={isMobile}
              sx={{
                borderRadius: 2,
                textTransform: 'none',
                fontWeight: 600,
                maxWidth: isMobile ? '100%' : 160,
              }}
            >
              {sortOrder === 'asc' ? 'Tăng dần' : 'Giảm dần'}
            </Button>
          </Stack>
          <FormControlLabel
            control={
              <Checkbox
                checked={showCertifiedOnly}
                onChange={(e) => setShowCertifiedOnly(e.target.checked)}
                sx={{
                  color: '#6B7280',
                  '&.Mui-checked': { color: '#1E88E5' },
                }}
              />
            }
            label="Chỉ khóa học có chứng chỉ"
            sx={{ width: '100%', maxWidth: isMobile ? '100%' : 400 }}
          />

          <ToggleButtonGroup
            value={viewMode}
            exclusive
            onChange={(_, newMode) => {
              if (newMode !== null) setViewMode(newMode);
            }}
            fullWidth={isMobile}
            sx={{ maxWidth: isMobile ? '100%' : 400 }}
          >
            <ToggleButton value="grid">
              <IconLayoutGrid size={18} />
            </ToggleButton>
            <ToggleButton value="table">
              <IconLayoutList size={18}/>
            </ToggleButton>
          </ToggleButtonGroup>

          {viewMode === 'table' && (
            <StyledFormControl size="small" fullWidth sx={{ maxWidth: isMobile ? '100%' : 400 }}>
              <InputLabel>Số dòng/trang</InputLabel>
              <Select
                value={itemsPerPage}
                onChange={(e) => setItemsPerPage(Number(e.target.value))}
                label="Số dòng/trang"
              >
                <MenuItem value={9}>9</MenuItem>
                <MenuItem value={12}>12</MenuItem>
                <MenuItem value={18}>18</MenuItem>
                <MenuItem value={24}>24</MenuItem>
              </Select>
            </StyledFormControl>
          )}

          {filteredAndSortedCourses.length > 0 && (
            <Typography variant="body2" sx={{ color: 'text.secondary', pt: 1, maxWidth: 400 }}>
              Tìm thấy {filteredAndSortedCourses.length} khóa học
            </Typography>
          )}
        </Stack>
      </Box>

      {/* Course List View */}
      {viewMode === 'grid' ? (
        <CourseGridView
          courses={filteredAndSortedCourses}
          loadedCount={loadedItemsCount}
          onLoadMore={handleLoadMore}
          hasMore={hasMoreItems}
          onDelete={handleDeleteCourse}
          onEdit={handleEditCourse}
        />
      ) : (
        <CourseTableView
          courses={filteredAndSortedCourses}
          currentPage={currentPage}
          itemsPerPage={itemsPerPage}
          totalPages={totalPages}
          onPageChange={handlePageChange}
          onDelete={handleDeleteCourse}
          onEdit={handleEditCourse}
        />
      )}

      <LoadingSpinner open={isLoading} text={loadingText} />
    </Box>
  );
};

export default CoursesPage;
