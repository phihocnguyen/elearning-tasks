import React from 'react';
import {
  Box,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Chip,
  Avatar,
  IconButton,
  Tooltip,
  Rating,
  Stack,
  Pagination,
  Typography,
  alpha,
  styled,
} from '@mui/material';
import {
  IconEdit,
  IconTrash,
  IconUsers,
  IconClock,
  IconCertificate,
} from '@tabler/icons-react';
import { format } from 'date-fns';
import type { Course } from '../types';

interface Props {
  courses: Course[];
  currentPage: number;
  itemsPerPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  onDelete: (courseId: string) => void;
  onEdit: (courseId: string) => void;
}

const StyledTableContainer = styled(TableContainer)(({ theme }) => ({
  borderRadius: (theme.shape.borderRadius as number) * 2,
  boxShadow: theme.palette.mode === 'dark'
    ? '0 4px 20px rgba(0, 0, 0, 0.5)'
    : '0 4px 20px rgba(0, 0, 0, 0.08)',
  overflow: 'hidden',
  backgroundColor: theme.palette.background.paper,
}));

const StyledTableHead = styled(TableHead)(({ theme }) => ({
  backgroundColor: theme.palette.mode === 'dark'
    ? alpha(theme.palette.background.default, 0.5)
    : '#F7FAFC',
  '& .MuiTableCell-head': {
    fontWeight: 700,
    fontSize: '0.875rem',
    color: theme.palette.text.primary,
    textTransform: 'uppercase',
    letterSpacing: '0.5px',
    borderBottom: `2px solid ${theme.palette.divider}`,
  },
}));

const StyledTableRow = styled(TableRow)(({ theme }) => ({
  '&:hover': {
    backgroundColor: alpha(theme.palette.primary.main, 0.04),
    transition: 'background-color 0.2s ease',
  },
  '&:last-child td': {
    borderBottom: 0,
  },
}));

const getStatusColor = (
  status: Course['status']
): 'success' | 'info' | 'warning' | 'default' | 'error' => {
  switch (status) {
    case 'Live':
      return 'success';
    case 'New':
      return 'info';
    case 'Upcoming':
      return 'warning';
    case 'Enrolled':
      return 'info';
    default:
      return 'default';
  }
};

const CourseTableView: React.FC<Props> = ({
  courses,
  currentPage,
  itemsPerPage,
  totalPages,
  onPageChange,
  onDelete,
  onEdit,
}) => {
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const paginatedCourses = courses.slice(startIndex, endIndex);

  if (courses.length === 0) {
    return (
      <Box sx={{ textAlign: 'center', py: 8 }}>
        <Typography
          variant="h5"
          sx={{ color: (theme) => theme.palette.text.primary, fontWeight: 600, mb: 1 }}
        >
          Không tìm thấy khóa học
        </Typography>
        <Typography variant="body2" sx={{ color: (theme) => theme.palette.text.secondary }}>
          Thử điều chỉnh bộ lọc hoặc từ khóa tìm kiếm
        </Typography>
      </Box>
    );
  }

  return (
    <Box>
      <Paper sx={{ borderRadius: 2, boxShadow: '0 4px 20px rgba(0, 0, 0, 0.08)' }}>
        <Box sx={{ 
          overflowX: 'auto',
          '&::-webkit-scrollbar': {
            height: 8,
          },
          '&::-webkit-scrollbar-track': {
            backgroundColor: (theme) => theme.palette.mode === 'dark' ? '#1F2937' : '#f1f1f1',
            borderRadius: 10,
          },
          '&::-webkit-scrollbar-thumb': {
            backgroundColor: (theme) => theme.palette.mode === 'dark' ? '#4B5563' : '#888',
            borderRadius: 10,
            '&:hover': {
              backgroundColor: (theme) => theme.palette.mode === 'dark' ? '#6B7280' : '#555',
            },
          },
        }}>
          <StyledTableContainer>
            <Table sx={{ minWidth: { xs: 650, md: 800 } }}>
              <StyledTableHead>
                <TableRow>
                  <TableCell width="35%">Khóa học</TableCell>
                  <TableCell align="center" width="10%">
                    Trạng thái
                  </TableCell>
                  <TableCell align="center" width="12%" sx={{ display: { xs: 'none', md: 'table-cell' } }}>
                    Danh mục
                  </TableCell>
                  <TableCell align="center" width="10%" sx={{ display: { xs: 'none', sm: 'table-cell' } }}>
                    Đánh giá
                  </TableCell>
                  <TableCell align="center" width="10%" sx={{ display: { xs: 'none', sm: 'table-cell' } }}>
                    Học viên
                  </TableCell>
                  <TableCell align="center" width="13%">
                    Ngày tạo
                  </TableCell>
                  <TableCell align="center" width="10%">
                    Thao tác
                  </TableCell>
                </TableRow>
              </StyledTableHead>
          <TableBody>
            {paginatedCourses.map((course) => (
              <StyledTableRow key={course.id}>
                <TableCell>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                    <Avatar
                      src={course.thumbnail}
                      alt={course.title}
                      variant="rounded"
                      sx={{
                        width: 56,
                        height: 56,
                        borderRadius: 2,
                        border: '2px solid #E5E7EB',
                      }}
                    />
                    <Box sx={{ flex: 1, minWidth: 0 }}>
                      <Typography
                        variant="subtitle2"
                        sx={{
                          fontWeight: 600,
                          color: (theme) => theme.palette.text.primary,
                          mb: 0.5,
                          overflow: 'hidden',
                          textOverflow: 'ellipsis',
                          display: '-webkit-box',
                          WebkitLineClamp: 2,
                          WebkitBoxOrient: 'vertical',
                        }}
                      >
                        {course.title}
                      </Typography>
                      <Box
                        sx={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: 1.5,
                          flexWrap: 'wrap',
                        }}
                      >
                        <Box
                          sx={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: 0.5,
                          }}
                        >
                          <IconClock size={14} color="#6B7280" />
                          <Typography
                            variant="caption"
                            sx={{ color: '#6B7280' }}
                          >
                            {course.duration}
                          </Typography>
                        </Box>
                        {course.isCertified && (
                          <Tooltip title="Có chứng chỉ">
                            <IconCertificate size={16} color="#10B981" />
                          </Tooltip>
                        )}
                      </Box>
                    </Box>
                  </Box>
                </TableCell>
                <TableCell align="center">
                  <Chip
                    label={course.status}
                    color={getStatusColor(course.status)}
                    size="small"
                    sx={{
                      fontWeight: 600,
                      minWidth: 80,
                    }}
                  />
                </TableCell>
                <TableCell align="center" sx={{ display: { xs: 'none', md: 'table-cell' } }}>
                  <Typography
                    variant="body2"
                    sx={{
                      color: (theme) => theme.palette.text.primary,
                      fontWeight: 500,
                      fontSize: '0.8125rem',
                    }}
                  >
                    {course.category}
                  </Typography>
                </TableCell>
                <TableCell align="center" sx={{ display: { xs: 'none', sm: 'table-cell' } }}>
                  <Box
                    sx={{
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      gap: 0.5,
                    }}
                  >
                    <Rating
                      value={course.rating}
                      readOnly
                      size="small"
                      precision={0.5}
                    />
                    <Typography
                      variant="caption"
                      sx={{ color: '#6B7280', fontWeight: 600 }}
                    >
                      {course.rating.toFixed(1)}
                    </Typography>
                  </Box>
                </TableCell>
                <TableCell align="center" sx={{ display: { xs: 'none', sm: 'table-cell' } }}>
                  <Box
                    sx={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: 0.5,
                    }}
                  >
                    <IconUsers size={18} color="#6B7280" />
                    <Typography
                      variant="body2"
                      sx={{ color: (theme) => theme.palette.text.primary, fontWeight: 600 }}
                    >
                      {course.students}
                    </Typography>
                  </Box>
                </TableCell>
                <TableCell align="center">
                  <Typography
                    variant="body2"
                    sx={{ color: '#6B7280', fontSize: '0.8125rem' }}
                  >
                    {course.createdAt
                      ? format(new Date(course.createdAt), 'dd/MM/yyyy')
                      : 'N/A'}
                  </Typography>
                </TableCell>
                <TableCell align="center">
                  <Box
                    sx={{
                      display: 'flex',
                      gap: 0.5,
                      justifyContent: 'center',
                    }}
                  >
                    <Tooltip title="Chỉnh sửa">
                      <IconButton
                        size="small"
                        onClick={() => onEdit(course.id)}
                        sx={{
                          color: '#1E88E5',
                          '&:hover': {
                            backgroundColor: alpha('#1E88E5', 0.1),
                          },
                        }}
                      >
                        <IconEdit size={18} />
                      </IconButton>
                    </Tooltip>
                    <Tooltip title="Xóa">
                      <IconButton
                        size="small"
                        onClick={() => onDelete(course.id)}
                        sx={{
                          color: '#EF4444',
                          '&:hover': {
                            backgroundColor: alpha('#EF4444', 0.1),
                          },
                        }}
                      >
                        <IconTrash size={18} />
                      </IconButton>
                    </Tooltip>
                  </Box>
                </TableCell>
              </StyledTableRow>
            ))}
          </TableBody>
        </Table>
      </StyledTableContainer>
        </Box>
      </Paper>

      {/* Pagination */}
      {courses.length > itemsPerPage && (
        <Stack spacing={2} alignItems="center" sx={{ mt: 4, mb: 2 }}>
          <Pagination
            count={totalPages}
            page={currentPage}
            onChange={(_, page) => onPageChange(page)}
            color="primary"
            size="large"
            showFirstButton
            showLastButton
            sx={{
              '& .MuiPaginationItem-root': {
                fontSize: { xs: '0.875rem', sm: '1rem' },
                fontWeight: 500,
                borderRadius: 2,
                '&:hover': {
                  backgroundColor: alpha('#1E88E5', 0.1),
                },
                '&.Mui-selected': {
                  backgroundColor: '#1E88E5',
                  color: '#fff',
                  '&:hover': {
                    backgroundColor: '#1565C0',
                  },
                },
              },
            }}
          />
          <Typography variant="caption" sx={{ color: '#6B7280', textAlign: 'center', px: 2 }}>
            Hiển thị {startIndex + 1}–{Math.min(endIndex, courses.length)} trong{' '}
            {courses.length} khóa học (Trang {currentPage}/{totalPages})
          </Typography>
        </Stack>
      )}
    </Box>
  );
};

export default CourseTableView;
