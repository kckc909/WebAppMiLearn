import React from 'react';
import { BarChart3, TrendingUp, Users, DollarSign } from 'lucide-react';

const InstructorAnalytics: React.FC = () => {
    return (
        <div className="p-8">
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-secondary mb-2">Phân tích</h1>
                <p className="text-slate-600">Xem thống kê và phân tích chi tiết về hoạt động giảng dạy</p>
            </div>

            {/* Coming Soon */}
            <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-12 text-center">
                <div className="w-24 h-24 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                    <BarChart3 className="w-12 h-12 text-primary" />
                </div>
                <h2 className="text-2xl font-bold text-secondary mb-3">Tính năng đang phát triển</h2>
                <p className="text-slate-600 mb-8 max-w-md mx-auto">
                    Trang phân tích tổng quan đang được phát triển. Hiện tại bạn có thể xem phân tích chi tiết của từng khóa học.
                </p>

                {/* Quick Stats Preview */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-3xl mx-auto">
                    <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-6">
                        <Users className="w-8 h-8 text-blue-600 mb-3 mx-auto" />
                        <p className="text-sm text-blue-700 mb-1">Tổng học viên</p>
                        <p className="text-2xl font-bold text-blue-900">Sắp có</p>
                    </div>
                    <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-xl p-6">
                        <DollarSign className="w-8 h-8 text-green-600 mb-3 mx-auto" />
                        <p className="text-sm text-green-700 mb-1">Doanh thu</p>
                        <p className="text-2xl font-bold text-green-900">Sắp có</p>
                    </div>
                    <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-xl p-6">
                        <TrendingUp className="w-8 h-8 text-purple-600 mb-3 mx-auto" />
                        <p className="text-sm text-purple-700 mb-1">Tăng trưởng</p>
                        <p className="text-2xl font-bold text-purple-900">Sắp có</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default InstructorAnalytics;
