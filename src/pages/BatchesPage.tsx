import React from 'react';
import { Box, Typography} from '@mui/material';
import { IconUsers } from '@tabler/icons-react';

const BatchesPage: React.FC = () => {
  return (
    <Box>
      <Box sx={{ mb: 3, display: 'flex', alignItems: 'center', gap: 1 }}>
        <IconUsers size={24} />
        <Typography variant="h4" component="h1" sx={{ fontWeight: 600 }}>
          Batches
        </Typography>
      </Box>
    </Box>
  );
};

export default BatchesPage;