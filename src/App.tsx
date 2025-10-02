import React from 'react';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import { Box } from '@mui/material';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import { ThemeProvider as CustomThemeProvider } from './contexts/ThemeContext';
import { useTheme } from './hooks/use-theme';
import CoursesPage from './pages/CoursesPage';
import BatchesPage from './pages/BatchesPage';
import MyCoursesPage from './pages/MyCoursesPage';
import NotificationsPage from './pages/NotificationsPage';
import AssignmentsPage from './pages/AssignmentsPage';
import QuizzesPage from './pages/QuizzesPage';
import NewCoursePage from './pages/NewCoursePage';
const AppContent: React.FC = () => {
  const { darkMode } = useTheme();

  const theme = createTheme({
    palette: {
      mode: darkMode ? 'dark' : 'light',
      primary: {
        main: '#1E88E5',
        dark: '#1565C0',
        light: '#42A5F5',
      },
      secondary: {
        main: '#26A69A',
      },
      background: {
        default: darkMode ? '#0A0E27' : '#F8F9FA',
        paper: darkMode ? '#151B3B' : '#FFFFFF',
      },
      text: {
        primary: darkMode ? '#E8EAED' : '#1A202C',
        secondary: darkMode ? '#9AA0A6' : '#6B7280',
      },
      divider: darkMode ? 'rgba(255, 255, 255, 0.12)' : 'rgba(0, 0, 0, 0.12)',
    },
    typography: {
      fontFamily: '"Inter", "Roboto", "Helvetica", "Arial", sans-serif',
    },
    shape: {
      borderRadius: 8,
    },
  });

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box sx={{ display: 'flex', height: '100vh', width: '100vw', overflow: 'hidden' }}>
        <Sidebar />
        <Box
          component="main"
          sx={{
            flexGrow: 1,
            p: { xs: 1, sm: 2, md: 3 },
            backgroundColor: 'background.default',
            overflow: 'auto',
            width: { xs: '100%', md: 'calc(100% - 280px)' },
            ml: { xs: 0, md: 0 },
          }}
        >
          <Routes>
            <Route path="/" element={<Navigate to="/courses" replace />} />
            <Route path="/courses" element={<CoursesPage />} />
            <Route path="/courses/new" element={<NewCoursePage />} />
            <Route path="/courses/edit/:courseId" element={<NewCoursePage />} />
            <Route path="/batches" element={<BatchesPage />} />
            <Route path="/my-courses" element={<MyCoursesPage />} />
            <Route path="/notifications" element={<NotificationsPage />} />
            <Route path="/assignments" element={<AssignmentsPage />} />
            <Route path="/quizzes" element={<QuizzesPage />} />
          </Routes>
        </Box>
      </Box>
    </ThemeProvider>
  );
};

function App() {
  return (
    <Router>
      <CustomThemeProvider>
        <AppContent />
      </CustomThemeProvider>
    </Router>
  );
}

export default App;