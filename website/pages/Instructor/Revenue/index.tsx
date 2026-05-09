import React from 'react';
import { DollarSign, TrendingUp, Calendar, CreditCard } from 'lucide-react';

const InstructorRevenue: React.FC = () => {
    return (
        <div className="p-8">
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-secondary mb-2">Doanh thu</h1>
                <p className="text-slate-600">Quản lý và theo dõi doanh thu từ các khóa học</p>
            </div>

            {/* Coming Soon */}
            <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-12 text-center">
                <div className="w-24 h-24 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-6">
                    <DollarSign className="w-12 h-12 text-green-600" />
                </div>
                <h2 className="text-2xl font-bold text-secondary mb-3">Tính năng đang phát triển</h2>
                <p className="text-slate-600 mb-8 max-w-md mx-auto">
                    Trang quản lý doanh thu đang được phát triển. Bạn sẽ có thể xem chi tiết doanh thu, lịch sử thanh toán và rút tiền.
                </p>

                {/* Quick Stats Preview */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-3xl mx-auto">
                    <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-xl p-6">
                        <DollarSign className="w-8 h-8 text-green-600 mb-3 mx-auto" />
                        <p className="text-sm text-green-700 mb-1">Tổng doanh thu</p>
                        <p className="text-2xl font-bold text-green-900">Sắp có</p>
                    </div>
                    <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-6">
                        <Calendar className="w-8 h-8 text-blue-600 mb-3 mx-auto" />
                        <p className="text-sm text-blue-700 mb-1">Tháng này</p>
                        <p className="text-2xl font-bold text-blue-900">Sắp có</p>
                    </div>
                    <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-xl p-6">
                        <CreditCard className="w-8 h-8 text-purple-600 mb-3 mx-auto" />
                        <p className="text-sm text-purple-700 mb-1">Có thể rút</p>
                        <p className="text-2xl font-bold text-purple-900">Sắp có</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default InstructorRevenue;
