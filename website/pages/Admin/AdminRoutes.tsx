import { Route, Routes } from "react-router-dom";
import AdminLayout from "./AdminLayout";
import AdminDashboard from './Dashboard/index'
import { admin_routes } from "../page_routes";
import ProtectedRoute from "../../components/routing/ProtectedRoute";

import Admin_AllCourses from "./CoursesManagement/AllCourses";
import Admin_CourseDetail from "./CoursesManagement/AllCourses/CourseDetail";
import Admin_Approval from "./CoursesManagement/Approval";
import Admin_Certificates from "./CoursesManagement/Certificates";
import Admin_CoursesOverview from "./CoursesManagement/CoursesOverview";
import Admin_CourseGrades from "./CoursesManagement/Grades";
import Admin_LessonPreview from "./CoursesManagement/LessonPreview";
import Admin_CategoryManagement from "./CategoryManagement";
import Admin_DocumentLibrary from "./DocumentLibrary";

import Admin_StudentManagement from "./StudentManagement"
import Admin_InstructorManagement from './InstructorManagement'
import Admin_InstructorVertification from './InstructorVertification'

import Admin_Transactions from './Finance/Transactions'
import Admin_Revenue from './Finance/Revenue'
import Admin_Payouts from './Finance/Payouts'

import Admin_CMS from './CMS'
import Admin_Notification from './Notification'
import Admin_AnalyticsReports from './Analytics_Reports'
import Admin_Settings from './Settings'

export default function AdminRoutes() {
    return (
        <Routes>
            {/* Protected routes - yêu cầu role ADMIN */}
            <Route element={
                <ProtectedRoute requiredRole={'ADMIN'}>
                    <AdminLayout />
                </ProtectedRoute>
            }>
                {/* DASHBOARD */}
                <Route path="/" element={<AdminDashboard />}></Route>
                <Route path="/dashboard" element={<AdminDashboard />}></Route>

                {/*  COURSES MANAGEMENT  */}
                <Route path={admin_routes.all_courses} element={<Admin_AllCourses />} />
                <Route path={admin_routes.course_detail(':id')} element={<Admin_CourseDetail />} />
                <Route path={admin_routes.lesson_preview(':courseId', ':lessonId')} element={<Admin_LessonPreview />} />
                <Route path={admin_routes.approval} element={<Admin_Approval />} />
                <Route path={admin_routes.certificates} element={<Admin_Certificates />} />
                <Route path={admin_routes.courses_overview} element={<Admin_CoursesOverview />} />
                <Route path={admin_routes.category_management} element={<Admin_CategoryManagement />} />
                <Route path={admin_routes.course_grades} element={<Admin_CourseGrades />} />

                {/*  USERS & LIBRARY  */}
                <Route path={admin_routes.document_library} element={<Admin_DocumentLibrary />} />
                <Route path={admin_routes.student_management} element={<Admin_StudentManagement />} />
                <Route path={admin_routes.instructor_management} element={<Admin_InstructorManagement />} />
                <Route path={admin_routes.instructor_verification} element={<Admin_InstructorVertification />} />

                {/*  FINANCE  */}
                <Route path={admin_routes.transactions} element={<Admin_Transactions />} />
                <Route path={admin_routes.revenue} element={<Admin_Revenue />} />
                <Route path={admin_routes.payouts} element={<Admin_Payouts />} />

                {/*  OTHER  */}
                <Route path={admin_routes.cms} element={<Admin_CMS />} />
                <Route path={admin_routes.notification} element={<Admin_Notification />} />
                <Route path={admin_routes.analytics_reports} element={<Admin_AnalyticsReports />} />
                <Route path={admin_routes.settings} element={<Admin_Settings />} />
            </Route>
        </Routes>
    );
}