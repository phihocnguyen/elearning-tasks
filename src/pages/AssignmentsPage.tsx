import React from 'react';
import { Box, Typography} from '@mui/material';
import { IconClipboardText } from '@tabler/icons-react';

const AssignmentsPage: React.FC = () => {
  return (
    <Box>
      <Box sx={{ mb: 3, display: 'flex', alignItems: 'center', gap: 1 }}>
        <IconClipboardText size={24} />
        <Typography variant="h4" component="h1" sx={{ fontWeight: 600 }}>
          Assignments
        </Typography>
      </Box>
    </Box>
  );
};

export default AssignmentsPage;