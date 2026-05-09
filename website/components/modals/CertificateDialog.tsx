/**
 * Certificate Dialog Component
 * Hiển thị chứng chỉ dạng dialog với preview và tải xuống
 */

import React, { useState } from 'react';
import { X, Download, Share2, Award, Printer, RefreshCw } from 'lucide-react';
import toast from 'react-hot-toast';
import CertificatePreview from '../certificate/CertificatePreview';

interface CertificateDialogProps {
    isOpen: boolean;
    onClose: () => void;
    certificate: {
        id: number;
        course_id: number;
        course_title?: string;
        student_name?: string;
        instructor_name?: string;
        certificate_url?: string;
        issued_at?: string;
        certificate_code?: string;
    } | null;
    onRegenerate?: () => void; // Callback sau khi regenerate thành công
}

const CertificateDialog: React.FC<CertificateDialogProps> = ({ isOpen, onClose, certificate, onRegenerate }) => {
    const [isRegenerating, setIsRegenerating] = useState(false);

    if (!isOpen || !certificate) return null;

    const formatDate = (dateStr: string | undefined) => {
        if (!dateStr) return 'N/A';
        return new Date(dateStr).toLocaleDateString('vi-VN', {
            day: '2-digit',
            month: '2-digit',
            year: 'numeric'
        });
    };

    const handleDownload = () => {
        if (certificate.certificate_url) {
            window.open(certificate.certificate_url, '_blank');
        } else {
            toast.error('Chứng chỉ chưa có ảnh. Vui lòng tạo lại ảnh chứng chỉ.');
        }
    };

    const handlePrint = () => {
        window.print();
    };

    const handleShare = async () => {
        const shareData = {
            title: `Chứng chỉ: ${certificate.course_title}`,
            text: `Tôi đã hoàn thành khóa học "${certificate.course_title}" tại MiLearn!`,
            url: window.location.href
        };

        if (navigator.share) {
            try {
                await navigator.share(shareData);
            } catch (err) {
                // Share cancelled
            }
        } else {
            navigator.clipboard.writeText(`${shareData.text} ${shareData.url}`);
            toast.success('Đã sao chép link chia sẻ!');
        }
    };

    const handleRegenerate = async () => {
        if (!certificate.id) return;

        // Confirm dialog
        if (!window.confirm('Bạn có chắc muốn tạo lại ảnh chứng chỉ? Ảnh cũ sẽ bị thay thế.')) {
            return;
        }

        setIsRegenerating(true);

        try {
            const API_BASE_URL = (import.meta as any).env.VITE_BACK_END_API_PATH || 'http://localhost:4000';
            const response = await fetch(`${API_BASE_URL}/certificates/${certificate.id}/regenerate`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                }
            });

            if (!response.ok) {
                throw new Error('Failed to regenerate certificate');
            }

            const result = await response.json();
            
            toast.success('Đã tạo lại ảnh chứng chỉ thành công! 🎉');
            
            // Callback để refresh data
            if (onRegenerate) {
                onRegenerate();
            }

            // Reload page sau 1s để lấy URL mới
            setTimeout(() => {
                window.location.reload();
            }, 1000);

        } catch (error) {
            toast.error('Có lỗi xảy ra khi tạo lại ảnh chứng chỉ');
        } finally {
            setIsRegenerating(false);
        }
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop */}
            <div
                className="absolute inset-0 bg-black/60 backdrop-blur-sm"
                onClick={onClose}
            />

            {/* Dialog */}
            <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-3xl max-h-[90vh] overflow-hidden animate-fade-in-up">
                {/* Header */}
                <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-emerald-100 flex items-center justify-center">
                            <Award className="w-5 h-5 text-emerald-600" />
                        </div>
                        <div>
                            <h2 className="text-lg font-bold text-secondary">Chứng chỉ hoàn thành</h2>
                            <p className="text-sm text-slate-500">Mã: {certificate.certificate_code || 'CERT-XXXXX'}</p>
                        </div>
                    </div>
                    <button
                        onClick={onClose}
                        className="p-2 rounded-full hover:bg-slate-100 transition-colors"
                    >
                        <X className="w-5 h-5 text-slate-500" />
                    </button>
                </div>

                {/* Certificate Preview */}
                <div className="p-6 bg-gradient-to-br from-slate-50 to-slate-100">
                    <CertificatePreview
                        studentName={certificate.student_name || 'Học viên'}
                        courseTitle={certificate.course_title || 'Tên khóa học'}
                        instructorName={certificate.instructor_name || 'N/A'}
                        issuedDate={formatDate(certificate.issued_at)}
                        size="large"
                    />
                </div>

                {/* Actions */}
                <div className="flex items-center justify-between px-6 py-4 border-t border-slate-100 bg-white">
                    <div className="text-sm text-slate-500">
                        Cấp ngày: {formatDate(certificate.issued_at)}
                    </div>
                    <div className="flex gap-3">
                        <button
                            onClick={handleRegenerate}
                            disabled={isRegenerating}
                            className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-blue-600 bg-blue-50 rounded-lg hover:bg-blue-100 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                            title="Tạo lại ảnh chứng chỉ với template mới"
                        >
                            <RefreshCw className={`w-4 h-4 ${isRegenerating ? 'animate-spin' : ''}`} />
                            {isRegenerating ? 'Đang tạo...' : 'Tạo lại ảnh'}
                        </button>
                        <button
                            onClick={handleShare}
                            className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-slate-600 bg-slate-100 rounded-lg hover:bg-slate-200 transition-colors"
                        >
                            <Share2 className="w-4 h-4" />
                            Chia sẻ
                        </button>
                        <button
                            onClick={handlePrint}
                            className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-slate-600 bg-slate-100 rounded-lg hover:bg-slate-200 transition-colors"
                        >
                            <Printer className="w-4 h-4" />
                            In
                        </button>
                        <button
                            onClick={handleDownload}
                            className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-emerald-600 rounded-lg hover:bg-emerald-700 transition-colors"
                        >
                            <Download className="w-4 h-4" />
                            Tải xuống
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CertificateDialog;
