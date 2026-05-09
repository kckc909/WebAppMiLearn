import React, { useState, useEffect } from 'react';
import { IoHomeOutline } from 'react-icons/io5';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../../contexts/AuthContext';
import { verificationsApi } from '../../../api/verifications.api';
import { CheckCircle, Loader2, AlertCircle, FileText, GraduationCap, Briefcase } from 'lucide-react';
import toast from 'react-hot-toast';

const InstructorFeature: React.FC<{ imageUrl: string; title: string; description: string; reversed?: boolean; }> = ({ imageUrl, title, description, reversed }) => (
    <div className={`flex flex-col md:flex-row items-center gap-12 ${reversed ? 'md:flex-row-reverse' : ''}`}>
        <div className="md:w-1/2">
            <img src={imageUrl} alt={title} className="rounded-lg shadow-xl w-full" />
        </div>
        <div className="md:w-1/2">
            <h3 className="text-3xl font-bold text-secondary">{title}</h3>
            <p className="mt-4 text-slate-600 text-lg">{description}</p>
        </div>
    </div>
);

const InstructorStat: React.FC<{ value: string; label: string; icon: string }> = ({ value, label, icon }) => (
    <div className="flex flex-col items-center text-center p-6 bg-white rounded-lg shadow-md">
        <div className="text-primary text-5xl mb-3">
            <IoHomeOutline name={icon}></IoHomeOutline>
        </div>
        <p className="text-4xl font-bold text-secondary">{value}</p>
        <p className="text-slate-500">{label}</p>
    </div>
);

const SupportPolicy: React.FC<{ icon: string; title: string; description: string }> = ({ icon, title, description }) => (
    <div className="bg-light p-6 rounded-lg h-full">
        <div className="flex items-start space-x-4">
            <div className="text-primary text-3xl mt-1 flex-shrink-0">
                <IoHomeOutline name={icon}></IoHomeOutline>
            </div>
            <div>
                <h4 className="text-xl font-bold text-secondary">{title}</h4>
                <p className="mt-1 text-slate-600">{description}</p>
            </div>
        </div>
    </div>
);

const StepCard: React.FC<{ step: string; title: string; description: string }> = ({ step, title, description }) => (
    <div className="relative pl-10">
        <div className="absolute left-0 top-0 flex items-center justify-center h-8 w-8 rounded-full bg-primary text-white font-bold">
            {step}
        </div>
        <h3 className="text-xl font-bold text-secondary">{title}</h3>
        <p className="mt-1 text-slate-600">{description}</p>
    </div>
);

// Application Form Modal
const ApplicationFormModal: React.FC<{ isOpen: boolean; onClose: () => void; onSuccess: () => void }> = ({ isOpen, onClose, onSuccess }) => {
    const { user } = useAuth();
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [formData, setFormData] = useState({
        experience: '',
        education: '',
        documents_url: ''
    });

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        
        if (!user?.id) {
            toast.error('Vui lòng đăng nhập để tiếp tục');
            return;
        }

        setIsSubmitting(true);

        try {
            const response = await verificationsApi.create({
                user_id: user.id,
                experience: formData.experience,
                education: formData.education,
                documents_url: formData.documents_url || undefined
            });

            if (response.success) {
                toast.success(response.message || 'Gửi yêu cầu thành công!');
                onSuccess();
                onClose();
            } else {
                toast.error(response.error || 'Có lỗi xảy ra');
            }
        } catch (error: any) {
            toast.error(error.message || 'Không thể gửi yêu cầu');
        } finally {
            setIsSubmitting(false);
        }
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
                <div className="p-6 border-b border-gray-200">
                    <h2 className="text-2xl font-bold text-gray-900">Đăng ký trở thành giảng viên</h2>
                    <p className="text-gray-600 mt-1">Vui lòng điền thông tin để chúng tôi xem xét</p>
                </div>

                <form onSubmit={handleSubmit} className="p-6 space-y-6">
                    {/* Experience */}
                    <div>
                        <label className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-2">
                            <Briefcase className="w-4 h-4" />
                            Kinh nghiệm giảng dạy <span className="text-red-500">*</span>
                        </label>
                        <textarea
                            required
                            value={formData.experience}
                            onChange={(e) => setFormData({ ...formData, experience: e.target.value })}
                            placeholder="Mô tả kinh nghiệm giảng dạy, công việc liên quan..."
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent resize-none"
                            rows={4}
                        />
                    </div>

                    {/* Education */}
                    <div>
                        <label className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-2">
                            <GraduationCap className="w-4 h-4" />
                            Học vấn <span className="text-red-500">*</span>
                        </label>
                        <textarea
                            required
                            value={formData.education}
                            onChange={(e) => setFormData({ ...formData, education: e.target.value })}
                            placeholder="Bằng cấp, chứng chỉ, trình độ học vấn..."
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent resize-none"
                            rows={4}
                        />
                    </div>

                    {/* Documents URL */}
                    <div>
                        <label className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-2">
                            <FileText className="w-4 h-4" />
                            Link tài liệu chứng minh (tùy chọn)
                        </label>
                        <input
                            type="url"
                            value={formData.documents_url}
                            onChange={(e) => setFormData({ ...formData, documents_url: e.target.value })}
                            placeholder="https://drive.google.com/... hoặc link khác"
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                        />
                        <p className="text-xs text-gray-500 mt-1">
                            Link Google Drive, Dropbox hoặc nơi lưu trữ CV, bằng cấp, chứng chỉ...
                        </p>
                    </div>

                    {/* Actions */}
                    <div className="flex gap-3 justify-end pt-4 border-t border-gray-200">
                        <button
                            type="button"
                            onClick={onClose}
                            disabled={isSubmitting}
                            className="px-6 py-2.5 text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors disabled:opacity-50"
                        >
                            Hủy
                        </button>
                        <button
                            type="submit"
                            disabled={isSubmitting}
                            className="px-6 py-2.5 bg-primary text-white rounded-lg hover:bg-primary-hover transition-colors disabled:opacity-50 flex items-center gap-2"
                        >
                            {isSubmitting ? (
                                <>
                                    <Loader2 className="w-4 h-4 animate-spin" />
                                    Đang gửi...
                                </>
                            ) : (
                                'Gửi yêu cầu'
                            )}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

const BecomeInstructorPage: React.FC = () => {
    const { user, isAuthenticated } = useAuth();
    const navigate = useNavigate();
    const [showApplicationForm, setShowApplicationForm] = useState(false);
    const [applicationStatus, setApplicationStatus] = useState<'none' | 'pending' | 'approved' | 'rejected'>('none');
    const [isCheckingStatus, setIsCheckingStatus] = useState(false);

    // Kiểm tra role của user (dùng string)
    const isInstructor = user?.role === 'INSTRUCTOR';
    const isAdminOrAbove = user?.role === 'ADMIN' || user?.role === 'SUPER_ADMIN';

    // Redirect nếu user đã là instructor hoặc admin
    useEffect(() => {
        if (isAuthenticated && user) {
            if (isInstructor) {
                navigate('/instructor/dashboard', { replace: true });
                return;
            }
            if (isAdminOrAbove) {
                navigate('/admin/dashboard', { replace: true });
                return;
            }
        }
    }, [isAuthenticated, user, isInstructor, isAdminOrAbove, navigate]);

    useEffect(() => {
        if (isAuthenticated && user?.id && !isInstructor && !isAdminOrAbove) {
            checkApplicationStatus();
        }
    }, [isAuthenticated, user?.id, isInstructor, isAdminOrAbove]);

    const checkApplicationStatus = async () => {
        if (!user?.id) return;
        
        setIsCheckingStatus(true);
        try {
            const response = await verificationsApi.checkUserStatus(user.id);
            if (response.success && response.data) {
                setApplicationStatus(response.data.status.toLowerCase() as any);
            } else {
                setApplicationStatus('none');
            }
        } catch (error) {
            console.error('Error checking status:', error);
        } finally {
            setIsCheckingStatus(false);
        }
    };

    const handleApplyClick = () => {
        if (!isAuthenticated) {
            toast.error('Vui lòng đăng nhập để đăng ký trở thành giảng viên');
            navigate('/auth');
            return;
        }

        if (applicationStatus === 'pending') {
            toast.info('Yêu cầu của bạn đang được xem xét');
            return;
        }

        if (applicationStatus === 'approved' || isInstructor) {
            toast.success('Bạn đã là giảng viên!');
            navigate('/instructor/dashboard');
            return;
        }

        setShowApplicationForm(true);
    };

    const handleApplicationSuccess = () => {
        setApplicationStatus('pending');
        checkApplicationStatus();
    };

    // Nếu đang kiểm tra hoặc đang redirect, hiển thị loading
    if (isCheckingStatus || (isAuthenticated && (isInstructor || isAdminOrAbove))) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="text-center">
                    <Loader2 className="w-12 h-12 animate-spin text-primary mx-auto mb-4" />
                    <p className="text-gray-600">Đang chuyển hướng...</p>
                </div>
            </div>
        );
    }

    return (
        <div>
            {/* Hero Section */}
            <section className="relative bg-secondary py-20 md:py-32 text-white text-center">
                <div className="absolute inset-0">
                    <img src="https://picsum.photos/seed/instructor-hero/1600/900" alt="Teaching online" className="w-full h-full object-cover opacity-20" />
                </div>
                <div className="container mx-auto px-4 relative">
                    <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight">
                        Chia sẻ kiến thức, thay đổi cuộc sống
                    </h1>
                    <p className="mt-4 max-w-3xl mx-auto text-lg md:text-xl text-slate-300">
                        Trở thành giảng viên trên MiLearn và truyền cảm hứng cho hàng ngàn học viên trên khắp thế giới.
                    </p>
                    
                    {/* Status Badge */}
                    {isAuthenticated && !isInstructor && applicationStatus !== 'none' && (
                        <div className="mt-6 inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white/10 backdrop-blur-sm">
                            {applicationStatus === 'pending' && (
                                <>
                                    <AlertCircle className="w-5 h-5 text-yellow-300" />
                                    <span className="text-yellow-100">Yêu cầu đang chờ xét duyệt</span>
                                </>
                            )}
                            {applicationStatus === 'approved' && (
                                <>
                                    <CheckCircle className="w-5 h-5 text-green-300" />
                                    <span className="text-green-100">Đã được phê duyệt</span>
                                </>
                            )}
                            {applicationStatus === 'rejected' && (
                                <>
                                    <AlertCircle className="w-5 h-5 text-red-300" />
                                    <span className="text-red-100">Yêu cầu bị từ chối</span>
                                </>
                            )}
                        </div>
                    )}

                    {isInstructor && (
                        <div className="mt-6 inline-flex items-center gap-2 px-6 py-3 rounded-full bg-green-500/20 backdrop-blur-sm">
                            <CheckCircle className="w-5 h-5 text-green-300" />
                            <span className="text-green-100">Bạn đã là giảng viên</span>
                        </div>
                    )}

                    <div className="mt-8">
                        <button
                            onClick={handleApplyClick}
                            disabled={isCheckingStatus || (applicationStatus === 'pending' && !isInstructor)}
                            className="rounded-md bg-primary px-8 py-4 text-lg font-medium text-white transition-colors hover:bg-primary-hover disabled:opacity-50 disabled:cursor-not-allowed inline-flex items-center gap-2"
                        >
                            {isCheckingStatus ? (
                                <>
                                    <Loader2 className="w-5 h-5 animate-spin" />
                                    Đang kiểm tra...
                                </>
                            ) : isInstructor ? (
                                <>
                                    <GraduationCap className="w-5 h-5" />
                                    Đi tới Dashboard
                                </>
                            ) : applicationStatus === 'pending' ? (
                                <>
                                    <AlertCircle className="w-5 h-5" />
                                    Đang chờ xét duyệt
                                </>
                            ) : applicationStatus === 'approved' ? (
                                <>
                                    <CheckCircle className="w-5 h-5" />
                                    Đi tới Dashboard
                                </>
                            ) : (
                                'Đăng ký ngay'
                            )}
                        </button>
                    </div>
                </div>
            </section>

            {/* Benefits Section */}
            <section className="py-20 bg-light">
                <div className="container mx-auto px-4">
                    <h2 className="text-3xl font-bold text-center text-secondary mb-16">Tại sao nên giảng dạy trên MiLearn?</h2>
                    <div className="space-y-20">
                        <InstructorFeature
                            imageUrl="https://picsum.photos/seed/instructor-f1/800/600"
                            title="Mở rộng tầm ảnh hưởng"
                            description="Tiếp cận hàng ngàn học viên tiềm năng và xây dựng thương hiệu cá nhân của bạn trong lĩnh vực chuyên môn. MiLearn giúp bạn kết nối với cộng đồng học tập toàn cầu."
                        />
                        <InstructorFeature
                            imageUrl="https://picsum.photos/seed/instructor-f2/800/600"
                            title="Tạo nguồn thu nhập thụ động"
                            description="Kiếm tiền từ chính kiến thức và kinh nghiệm của bạn. Chúng tôi cung cấp mô hình chia sẻ doanh thu hấp dẫn và minh bạch, giúp bạn có nguồn thu nhập ổn định."
                            reversed
                        />
                        <InstructorFeature
                            imageUrl="https://picsum.photos/seed/instructor-f3/800/600"
                            title="Nền tảng và công cụ mạnh mẽ"
                            description="Sử dụng hệ thống quản lý học tập (LMS) trực quan, dễ dàng tải lên video, tài liệu, tạo bài kiểm tra và tương tác với học viên."
                        />
                    </div>
                </div>
            </section>

            {/* Stats Section */}
            <section className="py-20 bg-white">
                <div className="container mx-auto px-4">
                    <h2 className="text-3xl font-bold text-center text-secondary mb-12">MiLearn qua những con số</h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <InstructorStat value="10.000+" label="Học viên tiềm năng" icon="people-outline" />
                        <InstructorStat value="70%" label="Tỷ lệ chia sẻ doanh thu" icon="pie-chart-outline" />
                        <InstructorStat value="24/7" label="Hỗ trợ kỹ thuật" icon="headset-outline" />
                    </div>
                </div>
            </section>

            {/* How it works Section */}
            <section className="py-20 bg-light">
                <div className="container mx-auto px-4">
                    <h2 className="text-3xl font-bold text-center text-secondary mb-12">Quy trình đơn giản</h2>
                    <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                        <div>
                            <img src="https://picsum.photos/seed/process/800/600" alt="Planning a course" className="rounded-lg shadow-xl" />
                        </div>
                        <div className="space-y-8">
                            <StepCard step="1" title="Lên kế hoạch & Quay video" description="Xây dựng đề cương chi tiết và quay các bài giảng chất lượng cao. Chúng tôi sẽ hỗ trợ bạn về mặt kỹ thuật." />
                            <StepCard step="2" title="Xây dựng khóa học" description="Tải lên video và tài liệu của bạn lên nền tảng MiLearn thông qua các công cụ thân thiện." />
                            <StepCard step="3" title="Ra mắt & Quảng bá" description="Gửi khóa học để chúng tôi xét duyệt và ra mắt. Cùng chúng tôi quảng bá khóa học đến đúng đối tượng." />
                        </div>
                    </div>
                </div>
            </section>

            {/* Support Policy Section */}
            <section className="py-20 bg-white">
                <div className="container mx-auto px-4">
                    <h2 className="text-3xl font-bold text-center text-secondary mb-12">Chính sách hỗ trợ toàn diện</h2>
                    <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
                        <SupportPolicy
                            icon="videocam-outline"
                            title="Hỗ trợ sản xuất khóa học"
                            description="Chúng tôi cung cấp hướng dẫn chi tiết về quay phim, biên tập video và thiết kế bài giảng để khóa học của bạn đạt chất lượng tốt nhất."
                        />
                        <SupportPolicy
                            icon="megaphone-outline"
                            title="Marketing & Quảng bá"
                            description="Khóa học của bạn sẽ được quảng bá trên các kênh của MiLearn, giúp bạn tiếp cận đúng đối tượng học viên mục tiêu."
                        />
                        <SupportPolicy
                            icon="analytics-outline"
                            title="Phân tích & Báo cáo"
                            description="Theo dõi doanh thu, số lượng học viên và các chỉ số quan trọng khác thông qua bảng điều khiển dành riêng cho giảng viên."
                        />
                        <SupportPolicy
                            icon="chatbubbles-outline"
                            title="Cộng đồng giảng viên"
                            description="Tham gia cộng đồng các chuyên gia, chia sẻ kinh nghiệm và học hỏi lẫn nhau để cùng phát triển."
                        />
                    </div>
                </div>
            </section>

            {/* Final CTA Section */}
            <section className="py-20 bg-light">
                <div className="container mx-auto px-4 text-center">
                    <h2 className="text-3xl font-bold text-secondary">Sẵn sàng chia sẻ kiến thức của bạn?</h2>
                    <p className="mt-4 max-w-2xl mx-auto text-lg text-slate-600">
                        Hãy tham gia cộng đồng giảng viên của chúng tôi và tạo ra sự khác biệt ngay hôm nay.
                    </p>
                    <div className="mt-8">
                        <button
                            onClick={handleApplyClick}
                            disabled={isCheckingStatus || (applicationStatus === 'pending' && !isInstructor)}
                            className="rounded-md bg-primary px-8 py-4 text-lg font-medium text-white transition-colors hover:bg-primary-hover disabled:opacity-50 disabled:cursor-not-allowed inline-flex items-center gap-2"
                        >
                            {isCheckingStatus ? (
                                <>
                                    <Loader2 className="w-5 h-5 animate-spin" />
                                    Đang kiểm tra...
                                </>
                            ) : isInstructor ? (
                                <>
                                    <GraduationCap className="w-5 h-5" />
                                    Đi tới Dashboard
                                </>
                            ) : applicationStatus === 'pending' ? (
                                <>
                                    <AlertCircle className="w-5 h-5" />
                                    Đang chờ xét duyệt
                                </>
                            ) : applicationStatus === 'approved' ? (
                                <>
                                    <CheckCircle className="w-5 h-5" />
                                    Đi tới Dashboard
                                </>
                            ) : (
                                'Đăng ký giảng dạy'
                            )}
                        </button>
                    </div>
                </div>
            </section>

            {/* Application Form Modal */}
            <ApplicationFormModal
                isOpen={showApplicationForm}
                onClose={() => setShowApplicationForm(false)}
                onSuccess={handleApplicationSuccess}
            />
        </div>
    );
};

export default BecomeInstructorPage;