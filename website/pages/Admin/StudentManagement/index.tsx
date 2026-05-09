import React, { useState, useEffect } from 'react';
import { Search, Users, BookOpen, Award, Plus, Edit, Trash2, Eye, EyeOff, UserX, UserCheck } from 'lucide-react';
import { accountsApi } from '../../../api/accounts.api';
import { LoadingSpinner, ErrorMessage } from '../../../components/common';

// Custom hook for accounts
const useAccounts = (options?: { role?: number; key?: number }) => {
    const [accounts, setAccounts] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchAccounts = async () => {
            setLoading(true);
            try {
                const response = await accountsApi.getAll(options);
                setAccounts(response.data);
                setError(null);
            } catch (err: any) {
                setError(err.message || 'Failed to fetch accounts');
            } finally {
                setLoading(false);
            }
        };
        fetchAccounts();
    }, [options?.role, options?.key]);

    return { accounts, loading, error };
};

const AdminStudentManagement: React.FC = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [showCreateModal, setShowCreateModal] = useState(false);
    const [showEditModal, setShowEditModal] = useState(false);
    const [selectedStudent, setSelectedStudent] = useState<any>(null);
    const [refreshKey, setRefreshKey] = useState(0);

    // Use accounts hook with role filter (3 = Student)
    const { accounts: students, loading, error } = useAccounts({ role: 3, key: refreshKey });

    const formatCurrency = (amount: number) => {
        return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(amount);
    };

    // CRUD handlers
    const handleCreateStudent = async (data: any) => {
        try {
            await accountsApi.create({ ...data, role: 3 }); // Set role = 3 for student
            setShowCreateModal(false);
            setRefreshKey(prev => prev + 1); // Refresh data
        } catch (error: any) {
            alert(error.message || 'Failed to create student');
        }
    };

    const handleUpdateStudent = async (id: number, data: any) => {
        try {
            await accountsApi.update(id, data);
            setShowEditModal(false);
            setSelectedStudent(null);
            setRefreshKey(prev => prev + 1); // Refresh data
        } catch (error: any) {
            alert(error.message || 'Failed to update student');
        }
    };

    const handleDeleteStudent = async (id: number) => {
        if (window.confirm('Bạn có chắc chắn muốn xóa học viên này?')) {
            try {
                await accountsApi.delete(id);
                setRefreshKey(prev => prev + 1); // Refresh data
            } catch (error: any) {
                alert(error.message || 'Failed to delete student');
            }
        }
    };

    const handleToggleStatus = async (id: number, currentStatus: number) => {
        try {
            await accountsApi.update(id, { status: currentStatus === 1 ? 0 : 1 });
            setRefreshKey(prev => prev + 1); // Refresh data
        } catch (error: any) {
            alert(error.message || 'Failed to update status');
        }
    };

    if (loading) {
        return <LoadingSpinner message="Đang tải danh sách học viên..." />;
    }

    if (error) {
        return <ErrorMessage message={error} onRetry={() => setRefreshKey(prev => prev + 1)} />;
    }

    const filteredStudents = students.filter(s =>
        s.full_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        s.email.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="space-y-6">
            <h1 className="text-2xl font-bold text-gray-800">Quản lý học viên</h1>

            {/* Stats */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                    <Users className="w-8 h-8 text-blue-600 mb-2" />
                    <p className="text-sm text-gray-600">Tổng học viên</p>
                    <p className="text-2xl font-bold text-gray-900 mt-1">3,800</p>
                </div>
                <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                    <BookOpen className="w-8 h-8 text-green-600 mb-2" />
                    <p className="text-sm text-gray-600">Đang học</p>
                    <p className="text-2xl font-bold text-gray-900 mt-1">2,450</p>
                </div>
                <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                    <Award className="w-8 h-8 text-purple-600 mb-2" />
                    <p className="text-sm text-gray-600">Hoàn thành</p>
                    <p className="text-2xl font-bold text-gray-900 mt-1">1,350</p>
                </div>
                <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                    <p className="text-sm text-gray-600">Tổng doanh thu</p>
                    <p className="text-2xl font-bold text-yellow-600 mt-1">
                        {formatCurrency(0)} {/* TODO: Get from transactions */}
                    </p>
                </div>
            </div>

            {/* Actions Bar */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4">
                <div className="flex flex-col sm:flex-row gap-4">
                    <div className="flex-1 relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                        <input
                            type="text"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            placeholder="Tìm kiếm học viên..."
                            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg"
                        />
                    </div>
                    <button
                        onClick={() => setShowCreateModal(true)}
                        className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                    >
                        <Plus className="w-4 h-4" />
                        Thêm học viên
                    </button>
                </div>
            </div>

            {/* Students Table */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                <table className="w-full">
                    <thead className="bg-gray-50 border-b">
                        <tr>
                            <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Học viên</th>
                            <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Email</th>
                            <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Username</th>
                            <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Trạng thái</th>
                            <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Tham gia</th>
                            <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Thao tác</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y">
                        {filteredStudents.map((student) => (
                            <tr key={student.id} className="hover:bg-gray-50">
                                <td className="px-6 py-4 text-sm font-medium text-gray-900">{student.full_name}</td>
                                <td className="px-6 py-4 text-sm text-gray-600">{student.email}</td>
                                <td className="px-6 py-4 text-sm text-gray-900">{student.username}</td>
                                <td className="px-6 py-4">
                                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${student.status === 1 ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                                        }`}>
                                        {student.status === 1 ? 'Hoạt động' : 'Tạm khóa'}
                                    </span>
                                </td>
                                <td className="px-6 py-4 text-sm text-gray-600">
                                    {student.created_at ? new Date(student.created_at).toLocaleDateString('vi-VN') : '-'}
                                </td>
                                <td className="px-6 py-4">
                                    <div className="flex items-center gap-2">
                                        <button
                                            onClick={() => {
                                                setSelectedStudent(student);
                                                setShowEditModal(true);
                                            }}
                                            className="text-blue-600 hover:text-blue-800 transition-colors"
                                            title="Chỉnh sửa"
                                        >
                                            <Edit className="w-4 h-4" />
                                        </button>
                                        <button
                                            onClick={() => handleToggleStatus(student.id, student.status)}
                                            className={student.status === 1 ? "text-orange-600 hover:text-orange-800" : "text-green-600 hover:text-green-800"}
                                            title={student.status === 1 ? "Tạm khóa" : "Kích hoạt"}
                                        >
                                            {student.status === 1 ? <UserX className="w-4 h-4" /> : <UserCheck className="w-4 h-4" />}
                                        </button>
                                        <button
                                            onClick={() => handleDeleteStudent(student.id)}
                                            className="text-red-600 hover:text-red-800 transition-colors"
                                            title="Xóa"
                                        >
                                            <Trash2 className="w-4 h-4" />
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default AdminStudentManagement;