import React, { useState, useEffect, useCallback } from 'react';
import { X, Edit2, Plus, EyeOff, Eye, AlertCircle, Mail, User, Shield, Activity, Lock } from 'lucide-react';
import { Account } from '../../../types/types';

export interface AccountModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSubmit: (data: Account) => Promise<void>;
    initialData?: Account;
    title: string;
}

const defaultFormData: Account = {
    id: 0,
    full_name: '',
    email: '',
    username: '',
    password_hash: '',
    role: 'STUDENT',
    status: 0,
};

const AccountModal: React.FC<AccountModalProps> = ({ isOpen, onClose, onSubmit, initialData, title }) => {
    const [formData, setFormData] = useState<Account>(defaultFormData);
    const [isDirty, setIsDirty] = useState(false);
    const [showPassword, setShowPassword] = useState(false);
    const [submitting, setSubmitting] = useState(false);
    const [errorMessage, setErrorMessage] = useState<string | null>(null);

    useEffect(() => {
        if (isOpen) {
            if (initialData) {
                // Ensure we don't display the hashed password
                setFormData({ ...initialData, password_hash: '' });
            } else {
                setFormData(defaultFormData);
            }
            setIsDirty(false);
            setErrorMessage(null);
            setShowPassword(false);
        }
    }, [isOpen, initialData]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: name === 'status' ? Number(value) : value
        }));
        setIsDirty(true);
    };

    const handleSafeClose = useCallback(() => {
        if (isDirty && !window.confirm('Bạn có thay đổi chưa lưu. Bạn có chắc muốn đóng?')) return;
        onClose();
    }, [isDirty, onClose]);

    useEffect(() => {
        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === 'Escape' && isOpen) handleSafeClose();
        };
        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [isOpen, handleSafeClose]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setErrorMessage(null);
        setSubmitting(true);

        const submitData = { ...formData };
        if (initialData && submitData.password_hash === '') {
            delete submitData.password_hash;
        }

        try {
            await onSubmit(submitData);
            setIsDirty(false);
        } catch (err: any) {
            setErrorMessage(err.message || 'Có lỗi xảy ra');
        } finally {
            setSubmitting(false);
        }
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
            {/* Backdrop */}
            <div
                className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm transition-opacity"
                onClick={handleSafeClose}
            />
            
            {/* Modal Content */}
            <div className="relative w-full max-w-lg transform overflow-hidden rounded-2xl bg-white text-left shadow-2xl transition-all animate-in fade-in zoom-in duration-200">
                {/* Header */}
                <div className="flex items-center justify-between border-b border-slate-100 bg-slate-50/50 px-6 py-4">
                    <div className="flex items-center gap-3">
                        <div className={`flex h-10 w-10 items-center justify-center rounded-xl shadow-sm ${initialData ? 'bg-blue-100 text-blue-600' : 'bg-emerald-100 text-emerald-600'}`}>
                            {initialData ? <Edit2 size={20} /> : <Plus size={20} />}
                        </div>
                        <h3 className="text-lg font-bold text-slate-800">{title}</h3>
                    </div>
                    <button 
                        type="button" 
                        onClick={handleSafeClose}
                        className="rounded-full p-2 text-slate-400 hover:bg-slate-100 hover:text-slate-600 transition-colors"
                    >
                        <X size={20} />
                    </button>
                </div>

                {/* Body */}
                <div className="px-6 py-5 max-h-[75vh] overflow-y-auto custom-scrollbar">
                    {/* Error Message */}
                    {errorMessage && (
                        <div className="mb-6 flex items-start gap-3 rounded-xl bg-red-50 p-4 text-red-800 border border-red-100 animate-in slide-in-from-top-2">
                            <AlertCircle size={20} className="mt-0.5 text-red-500 shrink-0" />
                            <div>
                                <h4 className="text-sm font-semibold">Đã xảy ra lỗi</h4>
                                <p className="mt-1 text-sm text-red-600">{errorMessage}</p>
                            </div>
                        </div>
                    )}

                    <form id="account-form" onSubmit={handleSubmit} className="space-y-5">
                        {/* Name Input */}
                        <div>
                            <label htmlFor="full_name" className="mb-1.5 flex items-center gap-2 text-sm font-semibold text-slate-700">
                                <User size={16} className="text-slate-400" />
                                Họ và tên
                            </label>
                            <input
                                type="text"
                                id="full_name"
                                name="full_name"
                                value={formData.full_name}
                                onChange={handleChange}
                                required
                                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-slate-800 outline-none transition-all placeholder:text-slate-400 hover:border-blue-400 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10"
                                placeholder="VD: Nguyễn Văn A"
                            />
                        </div>

                        {/* Username Input */}
                        <div>
                            <label htmlFor="username" className="mb-1.5 flex items-center gap-2 text-sm font-semibold text-slate-700">
                                <span className="text-slate-400 font-bold ml-1 mr-0.5">@</span>
                                Tên đăng nhập
                            </label>
                            <input
                                type="text"
                                id="username"
                                name="username"
                                value={formData.username}
                                onChange={handleChange}
                                required
                                disabled={!!initialData} // Usually username isn't editable, optional feature
                                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-slate-800 outline-none transition-all placeholder:text-slate-400 hover:border-blue-400 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10 disabled:bg-slate-100 disabled:text-slate-500 disabled:cursor-not-allowed disabled:hover:border-slate-200"
                                placeholder="VD: nguyenvana_123"
                            />
                        </div>

                        {/* Email Input */}
                        <div>
                            <label htmlFor="email" className="mb-1.5 flex items-center gap-2 text-sm font-semibold text-slate-700">
                                <Mail size={16} className="text-slate-400" />
                                Địa chỉ Email
                            </label>
                            <input
                                type="email"
                                id="email"
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                required
                                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-slate-800 outline-none transition-all placeholder:text-slate-400 hover:border-blue-400 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10"
                                placeholder="VD: nguyenvana@gmail.com"
                            />
                        </div>

                        {/* Password Input */}
                        <div>
                            <label htmlFor="password_hash" className="mb-1.5 flex items-center gap-2 text-sm font-semibold text-slate-700">
                                <Lock size={16} className="text-slate-400" />
                                Mật khẩu
                            </label>
                            <div className="relative group">
                                <input
                                    type={showPassword ? 'text' : 'password'}
                                    id="password_hash"
                                    name="password_hash"
                                    value={formData.password_hash || ''}
                                    onChange={handleChange}
                                    className="w-full rounded-xl border border-slate-200 bg-slate-50 pl-4 pr-12 py-2.5 text-slate-800 outline-none transition-all placeholder:text-slate-400 group-hover:border-blue-400 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10"
                                    placeholder={initialData ? 'Chỉ nhập nếu muốn đổi mật khẩu mới' : 'Thiết lập mật khẩu'}
                                    required={!initialData}
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPassword(prev => !prev)}
                                    className="absolute inset-y-0 right-2 flex items-center p-2 text-slate-400 hover:text-blue-600 transition-colors outline-none"
                                >
                                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                                </button>
                            </div>
                        </div>

                        {/* Select Fields */}
                        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 pt-2">
                            {/* Role Select */}
                            <div>
                                <label htmlFor="role" className="mb-1.5 flex items-center gap-2 text-sm font-semibold text-slate-700">
                                    <Shield size={16} className="text-slate-400" />
                                    Vai trò
                                </label>
                                <select
                                    id="role"
                                    name="role"
                                    value={formData.role ?? 'STUDENT'}
                                    onChange={handleChange}
                                    className="w-full appearance-none rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-slate-800 outline-none transition-all hover:border-blue-400 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10 cursor-pointer"
                                >
                                    <option value="SUPER_ADMIN">Quản trị viên cao cấp</option>
                                    <option value="ADMIN">Quản trị viên</option>
                                    <option value="INSTRUCTOR">Giảng viên</option>
                                    <option value="STUDENT">Học viên</option>
                                </select>
                            </div>

                            {/* Status Select */}
                            <div>
                                <label htmlFor="status" className="mb-1.5 flex items-center gap-2 text-sm font-semibold text-slate-700">
                                    <Activity size={16} className="text-slate-400" />
                                    Trạng thái
                                </label>
                                <div className="relative">
                                    <select
                                        id="status"
                                        name="status"
                                        value={formData.status as number}
                                        onChange={handleChange}
                                        className="w-full appearance-none rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-slate-800 outline-none transition-all hover:border-blue-400 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10 cursor-pointer"
                                    >
                                        <option value={1}>Hoạt động</option>
                                        <option value={0}>Không hoạt động</option>
                                        <option value={2}>Đang chờ</option>
                                    </select>
                                    {/* Status Indicator Dot */}
                                    <span className={`absolute right-4 top-1/2 -translate-y-1/2 w-2.5 h-2.5 rounded-full pointer-events-none ${(formData.status as number) === 1 ? 'bg-emerald-500' : (formData.status as number) === 0 ? 'bg-red-500' : 'bg-yellow-500'}`}></span>
                                </div>
                            </div>
                        </div>
                    </form>
                </div>

                {/* Footer */}
                <div className="border-t border-slate-100 bg-slate-50/50 px-6 py-4 flex items-center justify-end gap-3">
                    <button
                        type="button"
                        onClick={handleSafeClose}
                        disabled={submitting}
                        className="rounded-xl bg-white border border-slate-200 px-5 py-2.5 text-sm font-semibold text-slate-700 shadow-sm transition-all hover:bg-slate-50 hover:text-slate-900 focus:ring-4 focus:ring-slate-100 disabled:opacity-50"
                    >
                        Hủy bỏ
                    </button>
                    <button
                        type="submit"
                        form="account-form"
                        disabled={submitting}
                        className="rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-blue-700 hover:shadow-md focus:ring-4 focus:ring-blue-500/20 disabled:opacity-70 flex items-center gap-2"
                    >
                        {submitting && (
                            <svg className="animate-spin h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                            </svg>
                        )}
                        {submitting ? 'Đang lưu...' : (initialData ? 'Lưu thay đổi' : 'Hoàn tất')}
                    </button>
                </div>
            </div>
        </div>
    );
};

export default AccountModal;
