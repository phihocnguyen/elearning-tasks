import React, { useState } from 'react';
import {
  Box,
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Typography,
  Avatar,
  Paper,
  IconButton,
  useMediaQuery,
  useTheme as useMuiTheme,
} from '@mui/material';
import {
  IconBook,
  IconUsers,
  IconBookmarks,
  IconBell,
  IconClipboardText,
  IconQuestionMark,
  IconChevronDown,
  IconSun,
  IconMoon,
} from '@tabler/icons-react';
import { NavLink, useLocation } from 'react-router-dom';
import { useTheme } from '../hooks/use-theme';

const drawerWidth = 280;
const mobileDrawerWidth = 70;

interface MenuItem {
  text: string;
  path: string;
  icon: React.ReactNode;
}

const menuItems: MenuItem[] = [
  {
    text: 'Courses',
    path: '/courses',
    icon: <IconBook size={20} />,
  },
  {
    text: 'Batches',
    path: '/batches',
    icon: <IconUsers size={20} />,
  },
  {
    text: 'My Courses',
    path: '/my-courses',
    icon: <IconBookmarks size={20} />,
  },
  {
    text: 'Notifications',
    path: '/notifications',
    icon: <IconBell size={20} />,
  },
  {
    text: 'Assignments',
    path: '/assignments',
    icon: <IconClipboardText size={20} />,
  },
  {
    text: 'Quizzes',
    path: '/quizzes',
    icon: <IconQuestionMark size={20} />,
  },
];

const Sidebar: React.FC = () => {
  const { darkMode, toggleDarkMode } = useTheme();
  const location = useLocation();
  const muiTheme = useMuiTheme();
  const isMobile = useMediaQuery(muiTheme.breakpoints.down('md'));
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  const drawerContent = (
    <Box sx={{ overflow: 'auto', height: '100%' }}>
      <Box sx={{ p: isMobile ? 1 : 2, pb: 1 }}>
        <Paper
          elevation={0}
          sx={{
            p: isMobile ? 1 : 2,
            backgroundColor: darkMode ? '#2d2d2d' : 'white',
            borderRadius: 2,
            display: 'flex',
            alignItems: 'center',
            justifyContent: isMobile ? 'center' : 'space-between',
            flexDirection: isMobile ? 'column' : 'row',
          }}
        >
          <Box sx={{ display: 'flex', alignItems: 'center', gap: isMobile ? 0.5 : 1.5, flexDirection: isMobile ? 'column' : 'row' }}>
            <Avatar
              sx={{
                width: isMobile ? 32 : 40,
                height: isMobile ? 32 : 40,
                backgroundColor: '#16a085',
              }}
            >
              LT
            </Avatar>
            {!isMobile && (
              <Box>
                <Typography
                  variant="subtitle1"
                  sx={{
                    fontWeight: 600,
                    color: darkMode ? '#fff' : '#2c3e50',
                    fontSize: '0.95rem',
                  }}
                >
                  Learning
                </Typography>
                <Typography
                  variant="body2"
                  sx={{
                    color: darkMode ? '#aaa' : '#7f8c8d',
                    fontSize: '0.8rem',
                  }}
                >
                  Trainer
                </Typography>
              </Box>
            )}
          </Box>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, mt: isMobile ? 1 : 0 }}>
            <IconButton
              onClick={toggleDarkMode}
              size="small"
              sx={{
                color: darkMode ? '#aaa' : '#7f8c8d',
                '&:hover': {
                  backgroundColor: darkMode ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.04)',
                },
              }}
            >
              {darkMode ? <IconSun size={16} /> : <IconMoon size={16} />}
            </IconButton>
            {!isMobile && <IconChevronDown size={16} color={darkMode ? '#aaa' : '#7f8c8d'} />}
          </Box>
        </Paper>
      </Box>
      <Box sx={{ px: isMobile ? 0.5 : 2 }}>
        <List sx={{ pt: 1 }}>
          {menuItems.map((item, index) => {
            const isActive = location.pathname === item.path;
            return (
              <ListItem key={index} disablePadding sx={{ mb: 0.5 }}>
                <ListItemButton
                  component={NavLink}
                  to={item.path}
                  onClick={isMobile ? handleDrawerToggle : undefined}
                  sx={{
                    borderRadius: 2,
                    py: 1.5,
                    px: isMobile ? 1 : 2,
                    textDecoration: 'none',
                    justifyContent: isMobile ? 'center' : 'flex-start',
                    backgroundColor: isActive 
                      ? (darkMode ? 'rgba(25, 118, 210, 0.2)' : 'rgba(25, 118, 210, 0.1)')
                      : 'transparent',
                    '&:hover': {
                      backgroundColor: isActive 
                        ? (darkMode ? 'rgba(25, 118, 210, 0.3)' : 'rgba(25, 118, 210, 0.15)')
                        : (darkMode ? 'rgba(255, 255, 255, 0.05)' : 'rgba(0, 0, 0, 0.04)'),
                    },
                  }}
                >
                  <ListItemIcon
                    sx={{
                      minWidth: isMobile ? 'auto' : 40,
                      justifyContent: 'center',
                      color: isActive 
                        ? (darkMode ? '#90caf9' : '#1976d2')
                        : (darkMode ? '#aaa' : '#6c757d'),
                    }}
                  >
                    {item.icon}
                  </ListItemIcon>
                  {!isMobile && (
                    <ListItemText
                      primary={item.text}
                      primaryTypographyProps={{
                        fontSize: '0.9rem',
                        fontWeight: isActive ? 600 : 500,
                        color: isActive 
                          ? (darkMode ? '#90caf9' : '#1976d2')
                          : (darkMode ? '#fff' : '#495057'),
                      }}
                    />
                  )}
                </ListItemButton>
              </ListItem>
            );
          })}
        </List>
      </Box>
    </Box>
  );

  return (
    <>
      <Drawer
        variant="permanent"
        sx={{
          width: isMobile ? mobileDrawerWidth : drawerWidth,
          flexShrink: 0,
          '& .MuiDrawer-paper': {
            width: isMobile ? mobileDrawerWidth : drawerWidth,
            boxSizing: 'border-box',
            backgroundColor: darkMode ? '#1e1e1e' : '#f8f9fa',
            borderRight: `1px solid ${darkMode ? '#333' : '#e9ecef'}`,
            color: darkMode ? '#fff' : 'inherit',
            transition: 'width 0.3s ease',
          },
        }}
      >
        {drawerContent}
      </Drawer>
    </>
  );
};

export default Sidebar;