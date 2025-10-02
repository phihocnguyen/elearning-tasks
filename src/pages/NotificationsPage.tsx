import React from 'react';
import { Box, Typography} from '@mui/material';
import { IconBell } from '@tabler/icons-react';

const NotificationsPage: React.FC = () => {
  return (
    <Box>
      <Box sx={{ mb: 3, display: 'flex', alignItems: 'center', gap: 1 }}>
        <IconBell size={24} />
        <Typography variant="h4" component="h1" sx={{ fontWeight: 600 }}>
          Notifications
        </Typography>
      </Box>
    </Box>
  );
};

export default NotificationsPage;