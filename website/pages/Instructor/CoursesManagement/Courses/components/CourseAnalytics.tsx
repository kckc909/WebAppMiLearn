import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
    ArrowLeft, Users, TrendingUp, DollarSign,
    Award, BarChart3, Activity, Calendar,
    Loader2
} from 'lucide-react';
import {
    LineChart, Line, BarChart, Bar, PieChart, Pie, Cell,
    XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend
} from 'recharts';
import { instructor_routes } from '../../../../page_routes';
import { useQuery } from '@tanstack/react-query';
import { analyticsApi } from '@/api';

const CourseAnalyticsPage: React.FC = () => {
    const { courseId } = useParams();
    const navigate = useNavigate();

    // Fetch analytics data
    const { data: analyticsData, isLoading } = useQuery({
        queryKey: ['course-analytics', courseId],
        queryFn: async () => {
            const response = await analyticsApi.getCourseAnalytics(parseInt(courseId || '0'));
            return response.data;
        },
        enabled: !!courseId
    });

    const handleBack = () => {
        navigate(`/${instructor_routes.base}${instructor_routes.course_detail(courseId!)}`);
    };

    if (isLoading || !analyticsData) {
        return (
            <div className="flex items-center justify-center min-h-screen">
                <Loader2 className="w-8 h-8 text-primary animate-spin" />
            </div>
        );
    }

    const { overview, enrollmentTrend, progressDistribution, revenueByMonth } = analyticsData;

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
            {/* Header */}
            <div className="bg-white border-b border-slate-200 sticky top-0 z-10">
                <div className="max-w-7xl mx-auto px-6 py-4">
                    <div className="flex items-center gap-4">
                        <button
                            onClick={handleBack}
                            className="p-2 hover:bg-slate-100 rounded-lg transition-colors"
                        >
                            <ArrowLeft className="w-5 h-5" />
                        </button>
                        <div>
                            <h1 className="text-2xl font-bold text-secondary">Phân tích khóa học</h1>
                            <p className="text-sm text-slate-500 mt-1">Thống kê chi tiết về hiệu suất và tăng trưởng</p>
                        </div>
                    </div>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-6 py-8">
                {/* Overview Stats */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
                    <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl p-6 text-white">
                        <div className="flex items-center justify-between mb-4">
                            <Users className="w-8 h-8 opacity-80" />
                            <TrendingUp className="w-5 h-5 opacity-60" />
                        </div>
                        <p className="text-blue-100 text-sm mb-1">Tổng học viên</p>
                        <p className="text-4xl font-bold">{overview.totalStudents.toLocaleString()}</p>
                        <p className="text-blue-100 text-sm mt-2">{overview.activeStudents} đang hoạt động</p>
                    </div>

                    <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-xl p-6 text-white">
                        <div className="flex items-center justify-between mb-4">
                            <Award className="w-8 h-8 opacity-80" />
                            <BarChart3 className="w-5 h-5 opacity-60" />
                        </div>
                        <p className="text-green-100 text-sm mb-1">Tỷ lệ hoàn thành</p>
                        <p className="text-4xl font-bold">{overview.completionRate}%</p>
                        <p className="text-green-100 text-sm mt-2">Tiến độ TB: {overview.avgProgress}%</p>
                    </div>

                    <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl p-6 text-white">
                        <div className="flex items-center justify-between mb-4">
                            <DollarSign className="w-8 h-8 opacity-80" />
                            <Activity className="w-5 h-5 opacity-60" />
                        </div>
                        <p className="text-purple-100 text-sm mb-1">Tổng doanh thu</p>
                        <p className="text-4xl font-bold">
                            {(overview.totalRevenue / 1000000).toFixed(0)}M
                        </p>
                        <p className="text-purple-100 text-sm mt-2">⭐ {overview.avgRating} rating</p>
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
                    {/* Enrollment Trend */}
                    <div className="bg-white rounded-xl border border-slate-200 p-6">
                        <div className="flex items-center justify-between mb-6">
                            <div>
                                <h3 className="font-bold text-secondary">Xu hướng đăng ký</h3>
                                <p className="text-sm text-slate-500">6 tháng gần nhất</p>
                            </div>
                            <Calendar className="w-5 h-5 text-slate-400" />
                        </div>
                        <div className="h-64">
                            <ResponsiveContainer width="100%" height="100%">
                                <LineChart data={enrollmentTrend}>
                                    <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                                    <XAxis dataKey="month" stroke="#64748b" fontSize={12} />
                                    <YAxis stroke="#64748b" fontSize={12} />
                                    <Tooltip />
                                    <Line
                                        type="monotone"
                                        dataKey="students"
                                        stroke="#3b82f6"
                                        strokeWidth={3}
                                        dot={{ fill: '#3b82f6', r: 4 }}
                                        name="Học viên"
                                    />
                                </LineChart>
                            </ResponsiveContainer>
                        </div>
                    </div>

                    {/* Progress Distribution */}
                    <div className="bg-white rounded-xl border border-slate-200 p-6">
                        <div className="flex items-center justify-between mb-6">
                            <div>
                                <h3 className="font-bold text-secondary">Phân bố tiến độ</h3>
                                <p className="text-sm text-slate-500">Theo % hoàn thành</p>
                            </div>
                            <BarChart3 className="w-5 h-5 text-slate-400" />
                        </div>
                        <div className="h-64">
                            <ResponsiveContainer width="100%" height="100%">
                                <PieChart>
                                    <Pie
                                        data={progressDistribution}
                                        cx="50%"
                                        cy="50%"
                                        outerRadius={80}
                                        dataKey="value"
                                        label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                                    >
                                        {progressDistribution.map((entry, index) => (
                                            <Cell key={`cell-${index}`} fill={entry.color} />
                                        ))}
                                    </Pie>
                                    <Tooltip />
                                </PieChart>
                            </ResponsiveContainer>
                        </div>
                    </div>
                </div>

                {/* Revenue by Month */}
                <div className="bg-white rounded-xl border border-slate-200 p-6 mb-6">
                    <div className="flex items-center justify-between mb-6">
                        <div>
                            <h3 className="font-bold text-secondary">Doanh thu theo tháng</h3>
                            <p className="text-sm text-slate-500">Biểu đồ cột doanh thu</p>
                        </div>
                        <DollarSign className="w-5 h-5 text-slate-400" />
                    </div>
                    <div className="h-80 w-full">
                        <ResponsiveContainer width="100%" height={320}>
                            <BarChart data={revenueByMonth}>
                                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                                <XAxis dataKey="month" stroke="#64748b" fontSize={12} />
                                <YAxis stroke="#64748b" fontSize={12} tickFormatter={(value) => `${(value / 1000000).toFixed(0)}M`} />
                                <Tooltip formatter={(value: number) => new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(value)} />
                                <Bar dataKey="revenue" fill="#22c55e" radius={[8, 8, 0, 0]} name="Doanh thu" />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CourseAnalyticsPage;
