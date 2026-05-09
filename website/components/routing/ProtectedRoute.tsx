import React, { useState, useEffect, useRef } from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import toast from 'react-hot-toast';

interface ProtectedRouteProps {
    children: React.ReactNode;
    requiredRole?: string;
}

// Get display name for role
const getRoleDisplayName = (role: string): string => {
    switch (role) {
        case 'SUPER_ADMIN': return 'Super Admin';
        case 'ADMIN': return 'Admin';
        case 'INSTRUCTOR': return 'Giảng viên';
        case 'STUDENT': return 'Học viên';
        default: return String(role);
    }
};

const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ children, requiredRole }) => {
    const { user, isAuthenticated } = useAuth();
    const location = useLocation();
    const hasShownError = useRef(false);
    const [isLoading, setIsLoading] = useState(true);

    // Reset error ref khi location thay đổi
    useEffect(() => {
        hasShownError.current = false;
    }, [location.pathname]);

    useEffect(() => {
        const timer = setTimeout(() => {
            setIsLoading(false);
        }, 100); // Give AuthContext time to load

        return () => clearTimeout(timer);
    }, []);

    if (isLoading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
            </div>
        );
    }

    // Nếu chưa đăng nhập
    if (!isAuthenticated) {
        return <Navigate to={requiredRole === 'SUPER_ADMIN' ? "/superadmin/login" : "/auth"} state={{ from: location }} replace />;
    }

    // Kiểm tra role
    if (requiredRole && user?.role !== requiredRole) {
        // Chỉ show toast một lần
        if (!hasShownError.current) {
            hasShownError.current = true;
            const roleName = getRoleDisplayName(requiredRole);
            toast.error(`Bạn cần quyền ${roleName} để truy cập trang này!`);
        }
        
        return <Navigate to={requiredRole === 'SUPER_ADMIN' ? "/superadmin/login" : "/auth"} state={{ from: location }} replace />;
    }

    return <>{children}</>;
};

export default ProtectedRoute;

