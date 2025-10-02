import React, { useEffect, useState } from 'react';
import {
  Card,
  CardContent,
  CardActions,
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Switch,
  FormControlLabel,
  Typography,
  Box,
  Button,
  Chip,
  Autocomplete,
  Paper,
  Divider,
  Stack,
  styled,
  alpha,
} from '@mui/material';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns';
import { useForm, Controller } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import ReactQuill from 'react-quill-new';
import 'react-quill-new/dist/quill.snow.css';
import './quill-custom.css';
import { IconTag, IconCalendar, IconEdit, IconSend } from '@tabler/icons-react';
import type { CourseFormData } from '../types';
import UploadThumbnail from './UploadThumbnail';
import { useCourseFormStore } from '../stores/course-form-store';

const schema = z.object({
  title: z.string().min(1, 'Course title còn thiếu'),
  shortDescription: z.string().min(1, 'Short description còn thiếu'),
  description: z.string().min(10, 'Course description quá ngắn (tối thiểu 10 ký tự)'),
  instructor: z.string().min(1, 'Instructor name còn thiếu'),
  category: z.string().min(1, 'Category còn thiếu'),
  tags: z.array(z.string()).min(1, 'Ít nhất 1 tag là cần thiết'),
  duration: z.string().min(1, 'Duration còn thiếu'),
  thumbnail: z.string().min(1, 'Thumbnail còn thiếu'),
  status: z.enum(['Live', 'New', 'Upcoming', 'Created', 'Assigned', 'Enrolled']),
  isCertified: z.boolean(),
  isPublished: z.boolean(),
  publishedDate: z.string().optional(),
});

const categories = [
  'Development',
  'Web Development',
  'API Development',
  'Security',
  'Programming Basics',
  'Version Control',
  'Design',
  'Data Science',
  'Mobile Development',
  'Cloud Computing',
  'DevOps',
  'Machine Learning',
];

const predefinedTags = [
  'JavaScript',
  'React',
  'Node.js',
  'Python',
  'Java',
  'TypeScript',
  'HTML/CSS',
  'Vue.js',
  'Angular',
  'Docker',
  'AWS',
  'Git',
  'MongoDB',
  'PostgreSQL',
  'Firebase',
  'GraphQL',
  'REST API',
  'Machine Learning',
  'AI',
  'Blockchain',
  'Beginner',
  'Intermediate',
  'Advanced',
  'Free',
  'Premium',
];

const statuses: CourseFormData['status'][] = [
  'Live',
  'New',
  'Upcoming',
  'Created',
  'Assigned',
  'Enrolled',
];

// Styled Components
const StyledCard = styled(Card)(({ theme }) => ({
  background: 'linear-gradient(145deg, #ffffff 0%, #f8fafc 100%)',
  borderRadius: (theme.shape.borderRadius as number) * 3,
  boxShadow: '0 20px 40px rgba(0, 0, 0, 0.1)',
  border: '1px solid rgba(255, 255, 255, 0.2)',
  overflow: 'hidden',
}));

const StyledTextField = styled(TextField)(({ theme }) => ({
  '& .MuiOutlinedInput-root': {
    borderRadius: (theme.shape.borderRadius as number) * 2,
    backgroundColor: 'rgba(255, 255, 255, 0.8)',
    backdropFilter: 'blur(10px)',
    transition: 'all 0.3s ease',
    '&:hover': {
      backgroundColor: 'rgba(255, 255, 255, 0.95)',
      boxShadow: '0 4px 20px rgba(0, 0, 0, 0.1)',
    },
    '&.Mui-focused': {
      backgroundColor: '#fff',
      boxShadow: '0 8px 25px rgba(30, 136, 229, 0.15)',
      '& fieldset': {
        borderColor: theme.palette.primary.main,
        borderWidth: 2,
      },
    },
  },
  '& .MuiInputLabel-root': {
    fontWeight: 600,
    '&.Mui-focused': {
      color: theme.palette.primary.main,
    },
  },
}));

const StyledFormControl = styled(FormControl)(({ theme }) => ({
  '& .MuiOutlinedInput-root': {
    borderRadius: (theme.shape.borderRadius as number) * 2,
    backgroundColor: 'rgba(255, 255, 255, 0.8)',
    backdropFilter: 'blur(10px)',
    transition: 'all 0.3s ease',
    '&:hover': {
      backgroundColor: 'rgba(255, 255, 255, 0.95)',
      boxShadow: '0 4px 20px rgba(0, 0, 0, 0.1)',
    },
    '&.Mui-focused': {
      backgroundColor: '#fff',
      boxShadow: '0 8px 25px rgba(30, 136, 229, 0.15)',
      '& fieldset': {
        borderColor: theme.palette.primary.main,
        borderWidth: 2,
      },
    },
  },
  '& .MuiInputLabel-root': {
    fontWeight: 600,
    '&.Mui-focused': {
      color: theme.palette.primary.main,
    },
  },
}));

const SectionCard = styled(Paper)(({ theme }) => ({
  padding: theme.spacing(3),
  borderRadius: (theme.shape.borderRadius as number) * 2,
  background: 'rgba(255, 255, 255, 0.6)',
  backdropFilter: 'blur(10px)',
  border: '1px solid rgba(255, 255, 255, 0.3)',
  boxShadow: '0 8px 32px rgba(0, 0, 0, 0.08)',
}));

const StyledButton = styled(Button)(({ theme }) => ({
  borderRadius: (theme.shape.borderRadius as number) * 2,
  padding: '12px 32px',
  fontWeight: 600,
  textTransform: 'none',
  fontSize: '1rem',
  transition: 'all 0.3s ease',
  '&.MuiButton-contained': {
    background: 'linear-gradient(135deg, #1E88E5 0%, #1565C0 100%)',
    boxShadow: '0 8px 25px rgba(30, 136, 229, 0.3)',
    '&:hover': {
      background: 'linear-gradient(135deg, #1565C0 0%, #0D47A1 100%)',
      boxShadow: '0 12px 35px rgba(30, 136, 229, 0.4)',
      transform: 'translateY(-2px)',
    },
  },
  '&.MuiButton-outlined': {
    borderWidth: 2,
    borderColor: theme.palette.grey[300],
    color: theme.palette.text.primary,
    '&:hover': {
      borderColor: theme.palette.primary.main,
      backgroundColor: alpha(theme.palette.primary.main, 0.05),
      transform: 'translateY(-2px)',
    },
  },
}));

const QuillWrapper = styled(Box)(({ theme }) => ({
  '& .ql-container': {
    borderBottomLeftRadius: (theme.shape.borderRadius as number) * 2,
    borderBottomRightRadius: (theme.shape.borderRadius as number) * 2,
    backgroundColor: 'rgba(255, 255, 255, 0.8)',
    backdropFilter: 'blur(10px)',
  },
  '& .ql-toolbar': {
    borderTopLeftRadius: (theme.shape.borderRadius as number) * 2,
    borderTopRightRadius: (theme.shape.borderRadius as number) * 2,
    backgroundColor: 'rgba(248, 250, 252, 0.9)',
    backdropFilter: 'blur(10px)',
    borderBottom: `1px solid ${alpha(theme.palette.divider, 0.2)}`,
  },
  '& .ql-editor': {
    minHeight: '150px',
    fontSize: '1rem',
    lineHeight: 1.6,
  },
}));

interface Props {
  initialValues?: CourseFormData;
  onSubmit: (data: CourseFormData) => void;
  onCancel?: () => void;
}

const CourseForm: React.FC<Props> = ({ initialValues, onSubmit, onCancel }) => {
  const [publishedDate, setPublishedDate] = useState<Date | null>(null);
  const { getFormData, setFormData, clearFormData } = useCourseFormStore();

  // Load persisted data on mount (only if no initialValues provided)
  const savedData = !initialValues ? getFormData() : null;

  const {
    control,
    handleSubmit,
    reset,
    watch,
    formState: { errors },
  } = useForm<CourseFormData>({
    resolver: zodResolver(schema),
    defaultValues: initialValues ?? savedData ?? {
      title: '',
      shortDescription: '',
      description: '',
      instructor: '',
      category: '',
      tags: [],
      duration: '',
      thumbnail: '',
      status: 'Created',
      isCertified: false,
      isPublished: false,
      publishedDate: undefined,
    },
  });

  const watchIsPublished = watch('isPublished');
  
  // Watch all form values for persistence
  const watchedValues = watch();

  useEffect(() => {
    if (initialValues) {
      reset(initialValues);
      if (initialValues.publishedDate) {
        setPublishedDate(new Date(initialValues.publishedDate));
      }
    } else if (savedData) {
      // Restore saved data
      reset(savedData);
      if (savedData.publishedDate) {
        setPublishedDate(new Date(savedData.publishedDate));
      }
    }
  }, [initialValues, reset]); // eslint-disable-line react-hooks/exhaustive-deps

  // Auto-save form data to localStorage
  useEffect(() => {
    if (!initialValues) {
      // Only persist if creating a new course (not editing)
      const timer = setTimeout(() => {
        setFormData(watchedValues);
      }, 500); // Debounce save

      return () => clearTimeout(timer);
    }
  }, [watchedValues, setFormData, initialValues]);

  // Auto-clear draft after 1 minute of inactivity
  useEffect(() => {
    if (!initialValues) {
      const clearTimer = setTimeout(() => {
        // Check if draft has expired (1 minute)
        const savedFormData = getFormData();
        if (savedFormData) {
          clearFormData();
          console.log('Draft auto-cleared after 1 minute of inactivity');
        }
      }, 60000); // 1 minute

      return () => clearTimeout(clearTimer);
    }
  }, [initialValues, getFormData, clearFormData]);

  const handleFormSubmit = (data: CourseFormData) => {
    onSubmit(data);
    // Clear will be called from parent after successful course creation
  };

  const handleCancel = () => {
    if (onCancel) {
      onCancel();
    }
  };

  const quillModules = {
    toolbar: [
      [{ 'header': [1, 2, 3, false] }],
      ['bold', 'italic', 'underline', 'strike'],
      [{ 'list': 'ordered'}, { 'list': 'bullet' }],
      ['blockquote', 'code-block'],
      ['link'],
      ['clean']
    ],
  };

  return (
    <LocalizationProvider dateAdapter={AdapterDateFns}>
      <StyledCard>
        <form onSubmit={handleSubmit(handleFormSubmit)}>
          <CardContent sx={{ p: 4 }}>
            <Stack spacing={4}>
              <SectionCard elevation={0}>
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
                  <IconEdit size={24} style={{ marginRight: 12, color: '#1E88E5' }} />
                  <Typography variant="h6" sx={{ fontWeight: 700, color: '#1A202C' }}>
                    Thông tin cơ bản
                  </Typography>
                </Box>
                
                <Box display="grid" gridTemplateColumns={{ xs: '1fr', md: '1fr 1fr' }} gap={3}>
                  <Box gridColumn="1 / -1">
                    <Controller
                      name="title"
                      control={control}
                      render={({ field }) => (
                        <StyledTextField
                          {...field}
                          fullWidth
                          label="Tiêu đề khóa học"
                          error={!!errors.title}
                          helperText={errors.title?.message}
                        />
                      )}
                    />
                  </Box>

                  <Box gridColumn="1 / -1">
                    <Controller
                      name="shortDescription"
                      control={control}
                      render={({ field }) => (
                        <StyledTextField
                          {...field}
                          fullWidth
                          label="Mô tả ngắn"
                          multiline
                          rows={2}
                          error={!!errors.shortDescription}
                          helperText={errors.shortDescription?.message || 'Mô tả ngắn gọn về khóa học (hiển thị trong danh sách)'}
                        />
                      )}
                    />
                  </Box>

                  <Controller
                    name="instructor"
                    control={control}
                    render={({ field }) => (
                      <StyledTextField
                        {...field}
                        fullWidth
                        label="Giảng viên"
                        error={!!errors.instructor}
                        helperText={errors.instructor?.message}
                      />
                    )}
                  />

                  <Controller
                    name="duration"
                    control={control}
                    render={({ field }) => (
                      <StyledTextField
                        {...field}
                        fullWidth
                        label="Thời lượng"
                        error={!!errors.duration}
                        helperText={errors.duration?.message || 'VD: 4h, 2 tuần, 3 tháng'}
                      />
                    )}
                  />

                  <Controller
                    name="category"
                    control={control}
                    render={({ field }) => (
                      <StyledFormControl fullWidth error={!!errors.category}>
                        <InputLabel>Danh mục *</InputLabel>
                        <Select {...field} label="Danh mục *">
                          {categories.map((category) => (
                            <MenuItem key={category} value={category}>
                              {category}
                            </MenuItem>
                          ))}
                        </Select>
                        {errors.category && (
                          <Typography variant="caption" color="error" sx={{ ml: 2, mt: 0.5 }}>
                            {errors.category.message}
                          </Typography>
                        )}
                      </StyledFormControl>
                    )}
                  />

                  <Controller
                    name="status"
                    control={control}
                    render={({ field }) => (
                      <StyledFormControl fullWidth>
                        <InputLabel>Trạng thái</InputLabel>
                        <Select {...field} label="Trạng thái">
                          {statuses.map((status) => (
                            <MenuItem key={status} value={status}>
                              {status}
                            </MenuItem>
                          ))}
                        </Select>
                      </StyledFormControl>
                    )}
                  />
                </Box>
              </SectionCard>

              {/* Tags Section */}
              <SectionCard elevation={0}>
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
                  <IconTag size={24} style={{ marginRight: 12, color: '#1E88E5' }} />
                  <Typography variant="h6" sx={{ fontWeight: 700, color: '#1A202C' }}>
                    Tags
                  </Typography>
                </Box>
                
                <Controller
                  name="tags"
                  control={control}
                  render={({ field }) => (
                    <Autocomplete
                      {...field}
                      multiple
                      freeSolo
                      options={predefinedTags}
                      value={field.value || []}
                      onChange={(_, newValue) => field.onChange(newValue)}
                      renderTags={(value, getTagProps) =>
                        value.map((option, index) => (
                          <Chip
                            variant="outlined"
                            label={option}
                            {...getTagProps({ index })}
                            key={option}
                            sx={{
                              background: 'linear-gradient(135deg, #E3F2FD 0%, #BBDEFB 100%)',
                              borderColor: '#2196F3',
                              color: '#1565C0',
                              fontWeight: 600,
                            }}
                          />
                        ))
                      }
                      renderInput={(params) => (
                        <StyledTextField
                          {...params}
                          label="Chọn hoặc thêm tags"
                          error={!!errors.tags}
                          helperText={errors.tags?.message || 'Nhấn Enter để thêm tag mới'}
                        />
                      )}
                    />
                  )}
                />
              </SectionCard>

              {/* Description Section */}
              <SectionCard elevation={0}>
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
                  <IconEdit size={24} style={{ marginRight: 12, color: '#1E88E5' }} />
                  <Typography variant="h6" sx={{ fontWeight: 700, color: '#1A202C' }}>
                    Mô tả chi tiết
                  </Typography>
                </Box>
                
                <Controller
                  name="description"
                  control={control}
                  render={({ field }) => (
                    <Box>
                      <QuillWrapper>
                        <ReactQuill
                          {...field}
                          theme="snow"
                          modules={quillModules}
                          placeholder="Viết mô tả chi tiết về khóa học..."
                        />
                      </QuillWrapper>
                      {errors.description && (
                        <Typography variant="caption" color="error" sx={{ ml: 1, mt: 1, display: 'block' }}>
                          {errors.description.message}
                        </Typography>
                      )}
                    </Box>
                  )}
                />
              </SectionCard>

              {/* Publishing Section */}
              <SectionCard elevation={0}>
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
                  <IconSend size={24} style={{ marginRight: 12, color: '#1E88E5' }} />
                  <Typography variant="h6" sx={{ fontWeight: 700, color: '#1A202C' }}>
                    Xuất bản
                  </Typography>
                </Box>
                
                <Stack spacing={3}>
                  <Box display="flex" gap={3} alignItems="center" flexWrap="wrap">
                    <Controller
                      name="isCertified"
                      control={control}
                      render={({ field }) => (
                        <FormControlLabel
                          control={
                            <Switch
                              {...field}
                              checked={field.value}
                              sx={{
                                '& .MuiSwitch-switchBase.Mui-checked': {
                                  color: '#1E88E5',
                                },
                                '& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track': {
                                  backgroundColor: '#1E88E5',
                                },
                              }}
                            />
                          }
                          label={
                            <Typography sx={{ fontWeight: 600, color: '#1A202C' }}>
                              Cung cấp chứng chỉ
                            </Typography>
                          }
                        />
                      )}
                    />

                    <Controller
                      name="isPublished"
                      control={control}
                      render={({ field }) => (
                        <FormControlLabel
                          control={
                            <Switch
                              {...field}
                              checked={field.value}
                              sx={{
                                '& .MuiSwitch-switchBase.Mui-checked': {
                                  color: '#4CAF50',
                                },
                                '& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track': {
                                  backgroundColor: '#4CAF50',
                                },
                              }}
                            />
                          }
                          label={
                            <Typography sx={{ fontWeight: 600, color: '#1A202C' }}>
                              Xuất bản ngay
                            </Typography>
                          }
                        />
                      )}
                    />
                  </Box>

                  {watchIsPublished && (
                    <Box sx={{ maxWidth: 300 }}>
                      <Controller
                        name="publishedDate"
                        control={control}
                        render={({ field }) => (
                          <DatePicker
                            label="Ngày xuất bản"
                            value={publishedDate}
                            onChange={(newValue) => {
                              setPublishedDate(newValue);
                              field.onChange(newValue?.toISOString());
                            }}
                            slotProps={{
                              textField: {
                                fullWidth: true,
                                variant: 'outlined',
                                sx: {
                                  '& .MuiOutlinedInput-root': {
                                    borderRadius: 2,
                                    backgroundColor: 'rgba(255, 255, 255, 0.8)',
                                  },
                                },
                              },
                            }}
                          />
                        )}
                      />
                    </Box>
                  )}
                </Stack>
              </SectionCard>

              {/* Thumbnail Section */}
              <SectionCard elevation={0}>
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
                  <IconCalendar size={24} style={{ marginRight: 12, color: '#1E88E5' }} />
                  <Typography variant="h6" sx={{ fontWeight: 700, color: '#1A202C' }}>
                    Hình ảnh
                  </Typography>
                </Box>
                <UploadThumbnail control={control} />
              </SectionCard>
            </Stack>
          </CardContent>

          <Divider />

          <CardActions sx={{ px: 4, py: 3, justifyContent: 'flex-end', gap: 2 }}>
            {onCancel && (
              <StyledButton onClick={handleCancel} variant="outlined" size="large">
                Hủy bỏ
              </StyledButton>
            )}
            <StyledButton type="submit" variant="contained" size="large">
              Lưu khóa học
            </StyledButton>
          </CardActions>
        </form>
      </StyledCard>
    </LocalizationProvider>
  );
};

export default CourseForm;
