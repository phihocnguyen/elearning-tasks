import React from 'react';
import { Box, Typography} from '@mui/material';
import { IconBookmarks } from '@tabler/icons-react';

const MyCoursesPage: React.FC = () => {
  return (
    <Box>
      <Box sx={{ mb: 3, display: 'flex', alignItems: 'center', gap: 1 }}>
        <IconBookmarks size={24} />
        <Typography variant="h4" component="h1" sx={{ fontWeight: 600 }}>
          My Courses
        </Typography>
      </Box>
    </Box>
  );
};

export default MyCoursesPage;