import React from 'react';
import { Box, Typography} from '@mui/material';
import { IconQuestionMark } from '@tabler/icons-react';

const QuizzesPage: React.FC = () => {
  return (
    <Box>
      <Box sx={{ mb: 3, display: 'flex', alignItems: 'center', gap: 1 }}>
        <IconQuestionMark size={24} />
        <Typography variant="h4" component="h1" sx={{ fontWeight: 600 }}>
          Quizzes
        </Typography>
      </Box>
    </Box>
  );
};

export default QuizzesPage;