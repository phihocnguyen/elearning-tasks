import React, { useEffect, useState } from 'react';
import { Box } from '@mui/material';
import { useNavigate, useParams } from 'react-router-dom';
import CourseBreadcrumbs from '../components/CourseBreadcrumbs';
import CourseHeader from '../components/CourseHeader';
import CourseForm from '../components/CourseForm';
import LoadingSpinner from '../components/LoadingSpinner';
import type { CourseFormData } from '../types';
import type { Course } from '../types';
import { useCourseStore } from '../stores/course-store';
import { useCourseFormStore } from '../stores/course-form-store';

const NewCoursePage: React.FC = () => {
  const navigate = useNavigate();
  const {courses : mockCourses} = useCourseStore()
  const { addCourse, updateCourse } = useCourseStore();
  const { clearFormData } = useCourseFormStore();
  const { courseId } = useParams<{ courseId: string }>();
  const isEditing = Boolean(courseId);

  const [initialValues, setInitialValues] = useState<CourseFormData>();
  const [isLoading, setIsLoading] = useState(false);
  const [loadingText, setLoadingText] = useState('Đang tải');

  useEffect(() => {
    if (isEditing && courseId) {
      const course = mockCourses.find((c) => c.id === courseId);
      if (course) {
        setInitialValues({
          title: course.title,
          shortDescription: course.shortDescription,
          description: course.description,
          instructor: course.instructor,
          category: course.category,
          tags: course.tags || [],
          duration: course.duration,
          thumbnail: course.thumbnail,
          status: course.status,
          isCertified: course.isCertified,
          isPublished: course.isPublished || false,
          publishedDate: course.publishedDate,
        });
      }
    }
  }, [isEditing, courseId, mockCourses]);

  const handleSubmit = (data: CourseFormData) => {
    setIsLoading(true);
    setLoadingText(isEditing ? 'Đang cập nhật khóa học...' : 'Đang tạo khóa học...');
    
    setTimeout(() => {
      if (isEditing && courseId) {
        updateCourse(courseId, data);
      } else {
        const newCourse = { 
          ...data as Course, 
          id: String(Date.now()), 
          instructorAvatar: data.instructor.charAt(0), 
          rating: 0.0, 
          students: 0, 
          image: '/api/placeholder/300/200',
          createdAt: new Date().toISOString(),
        };
        addCourse(newCourse);
        // Clear form draft after successful course creation
        clearFormData();
      }
      setIsLoading(false);
      navigate('/courses');
    }, 1000);
  };

  const handleCancel = () => {
    setIsLoading(true);
    setLoadingText('Đang hủy...');
    setTimeout(() => {
      setIsLoading(false);
      navigate('/courses');
    }, 1000);
  };

  return (
    <Box>
      <CourseBreadcrumbs isEditing={isEditing} />
      <CourseHeader isEditing={isEditing} onCancel={handleCancel} onSubmit={() => {}} />
      <CourseForm initialValues={initialValues} onSubmit={handleSubmit} />
      <LoadingSpinner open={isLoading} text={loadingText} />
    </Box>
  );
};

export default NewCoursePage;
