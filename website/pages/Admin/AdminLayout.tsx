import { Outlet } from "react-router-dom";
import AdminPageHeader from "./AdminPageHeader"
import AdminPageSidebar from './AdminPageSidebar'
import { useState } from "react";

export default function AdminLayout() {
    const [isSidebarOpen, setSidebarOpen] = useState(false);

    return (
        <main className="flex h-screen bg-gray-100 overflow-hidden">
            <AdminPageSidebar isOpen={isSidebarOpen} setIsOpen={setSidebarOpen} />
            <div className="flex-1 flex flex-col">
                <AdminPageHeader toggleSidebar={() => setSidebarOpen(!isSidebarOpen)} handleLogout={() => { }}></AdminPageHeader>
                <div className="flex-1 overflow-auto bg-gray-50 rounded-tl-lg" style={{ marginTop: '5px', padding: '10px' }}>
                    <Outlet />
                </div>
            </div>
        </main>
    );
}