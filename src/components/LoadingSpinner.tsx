import React from 'react';
import {
  Box,
  CircularProgress,
  Typography,
  Backdrop,
  styled,
} from '@mui/material';

interface LoadingSpinnerProps {
  open: boolean;
  text?: string;
}

const StyledBackdrop = styled(Backdrop)(({ theme }) => ({
  zIndex: theme.zIndex.drawer + 1,
  color: '#fff',
  backgroundColor: 'rgba(0, 0, 0, 0.7)',
  backdropFilter: 'blur(4px)',
}));

const LoadingContainer = styled(Box)(({ theme }) => ({
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  gap: theme.spacing(2),
  padding: theme.spacing(4),
  backgroundColor: 'rgba(255, 255, 255, 0.95)',
  borderRadius: (theme.shape.borderRadius as number) * 2,
  boxShadow: '0 8px 32px rgba(0, 0, 0, 0.2)',
  backdropFilter: 'blur(10px)',
  border: '1px solid rgba(255, 255, 255, 0.2)',
}));

const LoadingSpinner: React.FC<LoadingSpinnerProps> = ({ 
  open, 
  text = 'Đang tải' 
}) => {
  return (
    <StyledBackdrop open={open}>
      <LoadingContainer>
        <CircularProgress
          size={60}
          thickness={4}
          sx={{
            color: '#1E88E5',
            animationDuration: '1.2s',
          }}
        />
        <Typography
          variant="h6"
          sx={{
            color: '#1A202C',
            fontWeight: 600,
            textAlign: 'center',
            fontSize: '1.1rem',
          }}
        >
          {text}
        </Typography>
      </LoadingContainer>
    </StyledBackdrop>
  );
};

export default LoadingSpinner;