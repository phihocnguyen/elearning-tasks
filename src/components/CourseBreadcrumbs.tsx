import React from 'react';
import { Breadcrumbs, Typography, Link } from '@mui/material';
import { useNavigate } from 'react-router-dom';

interface Props {
  isEditing: boolean;
}

const CourseBreadcrumbs: React.FC<Props> = ({ isEditing }) => {
  const navigate = useNavigate();

  return (
    <Breadcrumbs sx={{ mb: 3 }}>
      <Link
        component="button"
        variant="body1"
        onClick={() => navigate('/courses')}
        sx={{ textDecoration: 'none' }}
      >
        Courses
      </Link>
      <Typography color="text.primary">
        {isEditing ? 'Edit Course' : 'New Course'}
      </Typography>
    </Breadcrumbs>
  );
};

export default CourseBreadcrumbs;
