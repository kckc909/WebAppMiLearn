import React from 'react';
import { Construction, AlertCircle } from 'lucide-react';

const AuditLogsPage: React.FC = () => {
    return (
        <div className="min-h-[calc(100vh-200px)] flex items-center justify-center">
            <div className="text-center max-w-md mx-auto px-4">
                {/* Icon */}
                <div className="mb-6 flex justify-center">
                    <div className="relative">
                        <Construction className="w-24 h-24 text-yellow-500 animate-bounce" />
                        <AlertCircle className="w-8 h-8 text-orange-500 absolute -top-2 -right-2" />
                    </div>
                </div>

                {/* Title */}
                <h1 className="text-3xl font-bold text-gray-900 mb-3">
                    Chức năng đang phát triển
                </h1>

                {/* Description */}
                <p className="text-gray-600 mb-6 text-lg">
                    Tính năng <span className="font-semibold text-primary">Audit Logs</span> đang được phát triển và sẽ sớm ra mắt.
                </p>

                {/* Features List */}
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 text-left">
                    <h3 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
                        <span className="text-blue-600">📋</span>
                        Tính năng sắp có:
                    </h3>
                    <ul className="space-y-2 text-sm text-gray-700">
                        <li className="flex items-start gap-2">
                            <span className="text-green-600 mt-0.5">✓</span>
                            <span>Theo dõi toàn bộ hoạt động của người dùng</span>
                        </li>
                        <li className="flex items-start gap-2">
                            <span className="text-green-600 mt-0.5">✓</span>
                            <span>Lịch sử đăng nhập và thao tác CRUD</span>
                        </li>
                        <li className="flex items-start gap-2">
                            <span className="text-green-600 mt-0.5">✓</span>
                            <span>Lọc theo người dùng, hành động, thời gian</span>
                        </li>
                        <li className="flex items-start gap-2">
                            <span className="text-green-600 mt-0.5">✓</span>
                            <span>Xuất báo cáo audit log</span>
                        </li>
                    </ul>
                </div>

                {/* Back Button */}
                <div className="mt-8">
                    <a
                        href="/superadmin/dashboard"
                        className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-white rounded-lg hover:bg-primary-hover transition-colors font-medium"
                    >
                        ← Quay lại Dashboard
                    </a>
                </div>
            </div>
        </div>
    );
};

export default AuditLogsPage;
