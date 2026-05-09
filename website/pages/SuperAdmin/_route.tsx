import { Routes, Route, Navigate } from "react-router-dom";
import { Toaster } from 'react-hot-toast';
import SuperAdminLayout from './_layout'
import { superadmin_routes } from "../page_routes";
import SuperAdminDashboard from "./Dashboard";
import SuperAdmin_Settings from "./Settings";
import SuperAdmin_AuditLogs from "./AuditLogs";
import SuperAdmin_UsersManagement from "./UsersManagement";
import Superadmin_Login from './Login'
import ProtectedRoute from "../../components/routing/ProtectedRoute";

export default function SuperAdminRoutes() {
    return (
        <>
            <Toaster
                position="top-right"
                toastOptions={{
                    duration: 4000,
                    style: {
                        background: '#363636',
                        color: '#fff',
                    },
                    success: {
                        style: {
                            background: '#22c55e',
                        },
                    },
                    error: {
                        style: {
                            background: '#ef4444',
                        },
                    },
                }}
            />
            <Routes>
                {/* Login route - không cần protection */}
                <Route path={superadmin_routes.login} element={<Superadmin_Login />} />

                {/* Protected routes - yêu cầu role SUPER_ADMIN */}
                <Route element={
                    <ProtectedRoute requiredRole={'SUPER_ADMIN'}>
                        <SuperAdminLayout />
                    </ProtectedRoute>
                }>
                    {/* Index route - redirect to dashboard when accessing /superadmin */}
                    <Route index element={<Navigate to={superadmin_routes.dashboard} replace />} />
                    <Route path={superadmin_routes.dashboard} element={<SuperAdminDashboard />} />
                    <Route path={superadmin_routes.users_management} element={<SuperAdmin_UsersManagement />} />
                    <Route path={superadmin_routes.audit_logs} element={<SuperAdmin_AuditLogs />} />
                    <Route path={superadmin_routes.settings} element={<SuperAdmin_Settings />} />
                </Route>
            </Routes>
        </>
    )
}