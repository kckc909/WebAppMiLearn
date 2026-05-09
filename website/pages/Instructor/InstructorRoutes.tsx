import { Route, Routes } from "react-router-dom";
import { Toaster } from 'react-hot-toast';
import InstructorLayout from "./InstructorLayout";
import InstructorDashboard from "./Dashboard";
import { instructor_routes } from "../page_routes";
import ProtectedRoute from "../../components/routing/ProtectedRoute";

// Courses
import CoursesOverview from "./CoursesManagement";
import CourseList from "./CoursesManagement/Courses";
import CourseCreate from './CoursesManagement/InstructorCourseCreate'

import CourseDetail from "./CoursesManagement/Courses/CourseDetail";
import CourseCurriculum from "./CoursesManagement/Courses/Curriculum";
import LessonBuilder from "./CoursesManagement/Courses/LessonBuilder";

// New standalone course detail pages
import CourseStudents from './CoursesManagement/Courses/components/CourseStudents'
import CourseReviews from './CoursesManagement/Courses/components/CourseReviews'
import CourseAnalytics from './CoursesManagement/Courses/components/CourseAnalytics'
import CourseSettings from './CoursesManagement/Courses/components/CourseSettings'

// Others
import DocumentLibrary from "./DocumentLibrary";
import Notification from "./Notification";
import Settings from "./Settings";
import Analytics from "./Analytics";
import Revenue from "./Revenue";

export default function InstructorRoutes() {
    return (
        <>
            {/* Toast Notifications */}
            <Toaster
                position="top-right"
                gutter={12}
                containerStyle={{
                    top: 20,
                    right: 20,
                }}
                toastOptions={{
                    duration: 3000,
                    style: {
                        padding: '14px 20px',
                        borderRadius: '12px',
                        fontSize: '14px',
                        fontWeight: '500',
                        boxShadow: '0 10px 40px rgba(0, 0, 0, 0.2)',
                        maxWidth: '400px',
                    },
                    success: {
                        style: {
                            background: 'linear-gradient(135deg, #10B981 0%, #059669 100%)',
                            color: '#fff',
                        },
                        iconTheme: {
                            primary: '#fff',
                            secondary: '#10B981',
                        },
                    },
                    error: {
                        style: {
                            background: 'linear-gradient(135deg, #EF4444 0%, #DC2626 100%)',
                            color: '#fff',
                        },
                        iconTheme: {
                            primary: '#fff',
                            secondary: '#EF4444',
                        },
                    },
                    loading: {
                        style: {
                            background: 'linear-gradient(135deg, #3B82F6 0%, #2563EB 100%)',
                            color: '#fff',
                        },
                        iconTheme: {
                            primary: '#fff',
                            secondary: '#3B82F6',
                        },
                    },
                }}
            />
            <Routes>
                <Route element={
                    <ProtectedRoute requiredRole="INSTRUCTOR">
                        <InstructorLayout />
                    </ProtectedRoute>
                }>
                    <Route path={'/'} element={<InstructorDashboard />} />

                    {/* Dashboard */}
                    <Route path={instructor_routes.dashboard} element={<InstructorDashboard />} />

                    {/* COURSES */}
                    <Route path={instructor_routes.courses_overview} element={<CoursesOverview />} />
                    <Route path={instructor_routes.courses_list} element={<CourseList />} />
                    <Route path={instructor_routes.courses_create} element={<CourseCreate />} />

                    {/* Course Detail */}
                    <Route path={instructor_routes.course_curriculum(":courseId")} element={<CourseCurriculum />} />
                    <Route path={instructor_routes.course_analytics(':courseId')} element={<CourseAnalytics />} />
                    <Route path={instructor_routes.course_students(':courseId')} element={<CourseStudents />} />
                    <Route path={instructor_routes.course_settings(':courseId')} element={<CourseSettings />} />
                    <Route path={instructor_routes.course_reviews(':courseId')} element={<CourseReviews />} />
                    <Route path={instructor_routes.course_detail(":courseId")} element={<CourseDetail />} />

                    {/* OTHER */}
                    <Route path={instructor_routes.document_library} element={<DocumentLibrary />} />
                    <Route path={instructor_routes.notification} element={<Notification />} />
                    <Route path={instructor_routes.settings} element={<Settings />} />
                    <Route path={instructor_routes.analytics} element={<Analytics />} />
                    <Route path={instructor_routes.revenue} element={<Revenue />} />
                </Route>

                {/* Lesson Builder - Standalone without InstructorLayout */}
                <Route element={
                    <ProtectedRoute requiredRole="INSTRUCTOR">
                        <LessonBuilder />
                    </ProtectedRoute>
                }>
                    <Route path="courses/:courseId/lesson-builder/:lessonId" element={<LessonBuilder />} />
                    <Route path="courses/:courseId/lesson-builder" element={<LessonBuilder />} />
                </Route>
            </Routes>
        </>
    );
} 