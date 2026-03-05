import { courses } from '../data/courses.mock';

export const fetchCourses = () => {
  return new Promise((resolve) => {
    setTimeout(() => resolve(courses), 500);
  });
};