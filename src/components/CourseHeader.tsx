import React from 'react';
import { Box, Button, Typography } from '@mui/material';
import { IconArrowLeft } from '@tabler/icons-react';
import { styled, alpha } from "@mui/material/styles";
interface Props {
  isEditing: boolean;
  onCancel: () => void;
  onSubmit: () => void;
}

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

const CourseHeader: React.FC<Props> = ({ isEditing, onCancel }) => {
  return (
    <Box
      sx={{ mb: 4, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}
    >
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
        <StyledButton
          startIcon={<IconArrowLeft size={20} />}
          onClick={onCancel}
          variant="outlined" size="large"
        >
          Back
        </StyledButton>
        <Typography variant="h4" component="h1" sx={{ fontWeight: 600 }}>
          {isEditing ? 'Edit Course' : 'Create New Course'}
        </Typography>
      </Box>
    </Box>
  );
};

export default CourseHeader;
