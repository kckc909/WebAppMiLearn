import { Navigate, Outlet, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import InstructorSidebar from "./InstructorSidebar";
import InstructorPageHeader from './IntructorHeader'
import { useAuth } from "../../contexts/AuthContext";

export default function InstructorLayout() {
    const navigate = useNavigate();
    const { logout } = useAuth();
    // Protect Route - 1
    // Kiểm tra đăng nhập - quyền truy cập
    const [user, setUser] = useState<any>();
    const [redirect, setRedirect] = useState(false);
    const [isSidebarOpen, setSidebarOpen] = useState(false);

    // Load collapsed state from localStorage
    const [isSidebarCollapsed, setSidebarCollapsed] = useState(() => {
        try {
            const saved = localStorage.getItem('instructor_sidebar_collapsed');
            return saved ? JSON.parse(saved) : false;
        } catch {
            return false;
        }
    });

    function handleLogout(): void {
        logout();
        navigate('/');
    }

    return (
        <main className="flex h-screen bg-gray-50 overflow-hidden">
            <InstructorSidebar
                isOpen={isSidebarOpen}
                setIsOpen={setSidebarOpen}
                isCollapsed={isSidebarCollapsed}
                setIsCollapsed={setSidebarCollapsed}
            />
            <div className="flex-1 flex flex-col overflow-hidden">
                <InstructorPageHeader toggleSidebar={() => setSidebarOpen(!isSidebarOpen)} handleLogout={handleLogout} />
                <div className="flex-1 overflow-y-auto">
                    <Outlet />
                </div>
            </div>
        </main>
    );
}
