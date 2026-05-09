import React, { useState, useEffect } from 'react';
import { CheckCircle, XCircle, Clock, FileText, User, Calendar } from 'lucide-react';
import { useVerifications, useVerificationStats, useVerificationActions } from '../../../hooks/useVerifications';
import { useAuth } from '../../../contexts/AuthContext';
import { LoadingSpinner, ErrorMessage } from '../../../components/common';

const AdminInstructorVerification: React.FC = () => {
    const [activeTab, setActiveTab] = useState<'pending' | 'approved' | 'rejected'>('pending');
    const { data: applications, loading, error, refetch } = useVerifications(activeTab);
    const { approveVerification, rejectVerification, loading: verifying } = useVerificationActions();
    const { stats, refetch: refetchStats } = useVerificationStats();
    const { user } = useAuth();

    useEffect(() => {
        refetch();
    }, [activeTab]);

    const handleApprove = async (verificationId: number) => {
        try {
            await approveVerification(verificationId, user?.id);
            refetch();
            refetchStats(); // Refresh stats after action
        } catch (error: any) {
            alert(error.message);
        }
    };

    const handleReject = async (verificationId: number) => {
        try {
            await rejectVerification(verificationId, undefined, user?.id);
            refetch();
            refetchStats(); // Refresh stats after action
        } catch (error: any) {
            alert(error.message);
        }
    };

    if (loading) {
        return <LoadingSpinner message="Đang tải danh sách xác minh..." />;
    }

    if (error) {
        return <ErrorMessage message={error} onRetry={refetch} />;
    }

    return (
        <div className="space-y-6">
            <h1 className="text-2xl font-bold text-gray-800">Xác minh giảng viên</h1>

            {/* Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                    <Clock className="w-8 h-8 text-yellow-600 mb-2" />
                    <p className="text-sm text-gray-600">Chờ xác minh</p>
                    <p className="text-2xl font-bold text-gray-900 mt-1">{stats.pending}</p>
                </div>
                <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                    <CheckCircle className="w-8 h-8 text-green-600 mb-2" />
                    <p className="text-sm text-gray-600">Đã duyệt</p>
                    <p className="text-2xl font-bold text-gray-900 mt-1">{stats.approved}</p>
                </div>
                <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                    <XCircle className="w-8 h-8 text-red-600 mb-2" />
                    <p className="text-sm text-gray-600">Từ chối</p>
                    <p className="text-2xl font-bold text-gray-900 mt-1">{stats.rejected}</p>
                </div>
            </div>

            {/* Tabs */}
            <div className="flex space-x-4 border-b border-gray-200">
                <button
                    onClick={() => setActiveTab('pending')}
                    className={`pb-2 px-1 border-b-2 font-medium text-sm ${
                        activeTab === 'pending'
                            ? 'border-blue-500 text-blue-600'
                            : 'border-transparent text-gray-500 hover:text-gray-700'
                    }`}
                >
                    Chờ xác minh
                </button>
                <button
                    onClick={() => setActiveTab('approved')}
                    className={`pb-2 px-1 border-b-2 font-medium text-sm ${
                        activeTab === 'approved'
                            ? 'border-blue-500 text-blue-600'
                            : 'border-transparent text-gray-500 hover:text-gray-700'
                    }`}
                >
                    Đã duyệt
                </button>
                <button
                    onClick={() => setActiveTab('rejected')}
                    className={`pb-2 px-1 border-b-2 font-medium text-sm ${
                        activeTab === 'rejected'
                            ? 'border-blue-500 text-blue-600'
                            : 'border-transparent text-gray-500 hover:text-gray-700'
                    }`}
                >
                    Từ chối
                </button>
            </div>

            {/* Applications */}
            <div className="space-y-4">
                {applications.map((app: any) => (
                    <div key={app.id} className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                        <div className="flex items-start justify-between mb-4">
                            <div className="flex-1">
                                <div className="flex items-center gap-2 mb-2">
                                    <User className="w-5 h-5 text-gray-400" />
                                    <h3 className="text-lg font-bold text-gray-900">
                                        {app.user?.full_name || 'N/A'}
                                    </h3>
                                </div>
                                <p className="text-sm text-gray-600 mb-2">{app.user?.email}</p>
                                
                                {/* Verification Details */}
                                <div className="space-y-2 mb-3">
                                    {app.experience && (
                                        <div className="text-sm">
                                            <span className="font-medium text-gray-700">Kinh nghiệm:</span>
                                            <span className="ml-2 text-gray-600">{app.experience}</span>
                                        </div>
                                    )}
                                    {app.education && (
                                        <div className="text-sm">
                                            <span className="font-medium text-gray-700">Học vấn:</span>
                                            <span className="ml-2 text-gray-600">{app.education}</span>
                                        </div>
                                    )}
                                    {app.documents_url && (
                                        <div className="text-sm">
                                            <span className="font-medium text-gray-700">Tài liệu:</span>
                                            <a 
                                                href={app.documents_url} 
                                                target="_blank" 
                                                rel="noopener noreferrer"
                                                className="ml-2 text-blue-600 hover:text-blue-800 underline"
                                            >
                                                Xem tài liệu
                                            </a>
                                        </div>
                                    )}
                                </div>
                                
                                <div className="flex items-center gap-4 text-xs text-gray-500">
                                    <div className="flex items-center gap-1">
                                        <Calendar className="w-3 h-3" />
                                        <span>Gửi ngày: {app.created_at ? new Date(app.created_at).toLocaleDateString('vi-VN') : '-'}</span>
                                    </div>
                                    {app.reviewed_at && (
                                        <div className="flex items-center gap-1">
                                            <CheckCircle className="w-3 h-3" />
                                            <span>Xử lý: {new Date(app.reviewed_at).toLocaleDateString('vi-VN')}</span>
                                        </div>
                                    )}
                                </div>
                            </div>
                            
                            <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                                app.status === 'PENDING' ? 'bg-yellow-100 text-yellow-700' :
                                app.status === 'APPROVED' ? 'bg-green-100 text-green-700' :
                                'bg-red-100 text-red-700'
                            }`}>
                                {app.status === 'PENDING' ? 'Chờ xác minh' :
                                 app.status === 'APPROVED' ? 'Đã duyệt' : 'Từ chối'}
                            </span>
                        </div>
                        
                        {/* Action buttons - only show for pending */}
                        {app.status === 'PENDING' && (
                            <div className="flex gap-2">
                                <button
                                    onClick={() => handleApprove(app.id)}
                                    disabled={verifying}
                                    className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 flex items-center gap-2 disabled:opacity-50"
                                >
                                    <CheckCircle className="w-4 h-4" />
                                    {verifying ? 'Đang xử lý...' : 'Duyệt'}
                                </button>
                                <button
                                    onClick={() => handleReject(app.id)}
                                    disabled={verifying}
                                    className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 flex items-center gap-2 disabled:opacity-50"
                                >
                                    <XCircle className="w-4 h-4" />
                                    {verifying ? 'Đang xử lý...' : 'Từ chối'}
                                </button>
                            </div>
                        )}
                    </div>
                ))}

                {applications.length === 0 && (
                    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-12 text-center">
                        <p className="text-gray-500">
                            {activeTab === 'pending' ? 'Không có đơn đăng ký nào đang chờ xác minh' :
                             activeTab === 'approved' ? 'Không có đơn nào được duyệt' :
                             'Không có đơn nào bị từ chối'}
                        </p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default AdminInstructorVerification;