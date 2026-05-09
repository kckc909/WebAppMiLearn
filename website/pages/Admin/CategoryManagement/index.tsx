import React, { useState, useEffect } from 'react';
import {
    Plus,
    Edit,
    Trash2,
    Search,
    Filter,
    MoreVertical,
    FolderOpen,
    Image as ImageIcon
} from 'lucide-react';
import toast from 'react-hot-toast';
import { coursesApi } from '@/api/courses.api';
import { LoadingSpinner } from '@/components/common';

const CategoryManagement: React.FC = () => {
    const [categories, setCategories] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [showCreateDialog, setShowCreateDialog] = useState(false);
    const [editingCategory, setEditingCategory] = useState<any>(null);
    const [isSubmitting, setIsSubmitting] = useState(false);

    // Form state
    const [formData, setFormData] = useState({
        name: '',
        slug: '',
        description: '',
        icon: '',
        parent_id: null as number | null,
        is_active: true
    });

    useEffect(() => {
        fetchCategories();
    }, []);

    const fetchCategories = async () => {
        try {
            setLoading(true);
            const response = await coursesApi.getCategories();
            if (response.success) {
                setCategories(response.data || []);
            }
        } catch (error) {
            console.error('Failed to fetch categories:', error);
            toast.error('Không thể tải danh mục');
        } finally {
            setLoading(false);
        }
    };

    // Function to generate slug from name
    const generateSlug = (name: string): string => {
        return name
            .toLowerCase()
            .normalize('NFD') // Normalize Unicode
            .replace(/[\u0300-\u036f]/g, '') // Remove diacritics
            .replace(/đ/g, 'd') // Replace đ
            .replace(/Đ/g, 'D') // Replace Đ
            .replace(/[^a-z0-9\s-]/g, '') // Remove special characters
            .replace(/\s+/g, '-') // Replace spaces with hyphens
            .replace(/-+/g, '-') // Replace multiple hyphens with single hyphen
            .replace(/^-+|-+$/g, ''); // Remove leading/trailing hyphens
    };

    // Handle name change and auto-generate slug
    const handleNameChange = (name: string) => {
        setFormData(prev => ({
            ...prev,
            name,
            slug: generateSlug(name)
        }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!formData.name.trim()) {
            toast.error('Tên danh mục là bắt buộc');
            return;
        }

        setIsSubmitting(true);
        try {
            if (editingCategory) {
                // Update category
                const response = await coursesApi.updateCategory(editingCategory.id, formData);

                if (response.success) {
                    toast.success('Cập nhật danh mục thành công');
                    resetForm();
                    fetchCategories();
                } else {
                    toast.error(response.error || 'Không thể cập nhật danh mục');
                }
            } else {
                // Create category
                const response = await coursesApi.createCategory(formData);

                if (response.success) {
                    toast.success('Tạo danh mục thành công');
                    resetForm();
                    fetchCategories();
                } else {
                    toast.error(response.error || 'Không thể tạo danh mục');
                }
            }
        } catch (error: any) {
            console.error('Submit error:', error);
            toast.error(error.message || 'Có lỗi xảy ra');
        } finally {
            setIsSubmitting(false);
        }
    };

    const handleEdit = (category: any) => {
        setEditingCategory(category);
        setFormData({
            name: category.name,
            slug: category.slug,
            description: category.description || '',
            icon: category.icon || '',
            parent_id: category.parent_id,
            is_active: category.is_active
        });
        setShowCreateDialog(true);
    };

    const handleDelete = async (id: number) => {
        if (!confirm('Bạn có chắc chắn muốn xóa danh mục này?')) return;

        try {
            const response = await coursesApi.deleteCategory(id);

            if (response.success) {
                toast.success('Xóa danh mục thành công');
                fetchCategories();
            } else {
                toast.error(response.error || 'Không thể xóa danh mục');
            }
        } catch (error: any) {
            console.error('Delete error:', error);
            toast.error(error.message || 'Có lỗi xảy ra');
        }
    };

    const resetForm = () => {
        setFormData({
            name: '',
            slug: '',
            description: '',
            icon: '',
            parent_id: null,
            is_active: true
        });
        setEditingCategory(null);
        setShowCreateDialog(false);
    };

    const filteredCategories = categories.filter(cat =>
        cat.name.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const getParentCategories = () => {
        return categories.filter(cat => !cat.parent_id);
    };

    const getSubCategories = (parentId: number) => {
        return categories.filter(cat => cat.parent_id === parentId);
    };

    if (loading) {
        return <LoadingSpinner message="Đang tải danh mục..." />;
    }

    return (
        <div className="p-8">
            {/* Header */}
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-secondary mb-2">Quản lý Danh mục</h1>
                <p className="text-slate-600">Quản lý danh mục khóa học và cấu trúc phân cấp</p>
            </div>

            {/* Actions Bar */}
            <div className="mb-6 flex items-center justify-between">
                <div className="flex items-center gap-4">
                    <div className="relative">
                        <Search className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                        <input
                            type="text"
                            placeholder="Tìm kiếm danh mục..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="pl-10 pr-4 py-2 border border-slate-300 rounded-xl focus:ring-2 focus:ring-primary focus:border-primary w-80"
                        />
                    </div>
                    <button className="flex items-center gap-2 px-4 py-2 border border-slate-300 rounded-xl hover:bg-slate-50">
                        <Filter className="w-4 h-4" />
                        Bộ lọc
                    </button>
                </div>
                <button
                    onClick={() => setShowCreateDialog(true)}
                    className="flex items-center gap-2 px-4 py-2 bg-primary hover:bg-primary-hover text-white rounded-xl"
                >
                    <Plus className="w-4 h-4" />
                    Thêm danh mục
                </button>
            </div>

            {/* Categories Table */}
            <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead className="bg-slate-50 border-b border-slate-200">
                            <tr>
                                <th className="px-6 py-4 text-left text-sm font-semibold text-slate-700">Tên danh mục</th>
                                <th className="px-6 py-4 text-left text-sm font-semibold text-slate-700">Slug</th>
                                <th className="px-6 py-4 text-left text-sm font-semibold text-slate-700">Icon</th>
                                <th className="px-6 py-4 text-left text-sm font-semibold text-slate-700">Danh mục cha</th>
                                <th className="px-6 py-4 text-left text-sm font-semibold text-slate-700">Trạng thái</th>
                                <th className="px-6 py-4 text-left text-sm font-semibold text-slate-700">Thao tác</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredCategories.map((category) => (
                                <tr key={category.id} className="border-b border-slate-100 hover:bg-slate-50">
                                    <td className="px-6 py-4">
                                        <div className="flex items-center gap-3">
                                            {category.icon && (
                                                <span className="text-lg">{category.icon}</span>
                                            )}
                                            <div>
                                                <div className="font-semibold text-secondary">{category.name}</div>
                                                {category.description && (
                                                    <div className="text-sm text-slate-500">{category.description}</div>
                                                )}
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <code className="px-2 py-1 bg-slate-100 rounded text-sm">{category.slug}</code>
                                    </td>
                                    <td className="px-6 py-4">
                                        {category.icon ? (
                                            <span className="text-lg">{category.icon}</span>
                                        ) : (
                                            <span className="text-slate-400">-</span>
                                        )}
                                    </td>
                                    <td className="px-6 py-4">
                                        {category.parent_id ? (
                                            <span className="px-2 py-1 bg-blue-100 text-blue-700 rounded-full text-sm">
                                                {categories.find(c => c.id === category.parent_id)?.name}
                                            </span>
                                        ) : (
                                            <span className="text-slate-400">Danh mục gốc</span>
                                        )}
                                    </td>
                                    <td className="px-6 py-4">
                                        <span className={`px-2 py-1 rounded-full text-sm ${category.is_active
                                            ? 'bg-green-100 text-green-700'
                                            : 'bg-red-100 text-red-700'
                                            }`}>
                                            {category.is_active ? 'Hoạt động' : 'Không hoạt động'}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="flex items-center gap-2">
                                            <button
                                                onClick={() => handleEdit(category)}
                                                className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                                                title="Chỉnh sửa"
                                            >
                                                <Edit className="w-4 h-4" />
                                            </button>
                                            <button
                                                onClick={() => handleDelete(category.id)}
                                                className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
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

            {/* Create/Edit Dialog */}
            {showCreateDialog && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
                    <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
                        <div className="sticky top-0 bg-white p-6 border-b border-slate-200 flex items-center justify-between">
                            <h2 className="text-xl font-bold text-secondary">
                                {editingCategory ? 'Chỉnh sửa danh mục' : 'Thêm danh mục mới'}
                            </h2>
                            <button
                                onClick={resetForm}
                                className="p-2 hover:bg-slate-100 rounded-lg transition-colors"
                            >
                                <Plus className="w-5 h-5 rotate-45" />
                            </button>
                        </div>

                        <form onSubmit={handleSubmit} className="p-6 space-y-5">
                            {/* Name */}
                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-2">
                                    Tên danh mục <span className="text-red-500">*</span>
                                </label>
                                <input
                                    type="text"
                                    value={formData.name}
                                    onChange={(e) => handleNameChange(e.target.value)}
                                    placeholder="VD: Lập trình Web"
                                    className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-primary focus:border-primary"
                                    required
                                />
                            </div>

                            {/* Slug */}
                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-2">
                                    Slug
                                </label>
                                <input
                                    type="text"
                                    value={formData.slug}
                                    onChange={(e) => setFormData({ ...formData, slug: e.target.value })}
                                    placeholder="VD: lap-trinh-web"
                                    className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-primary focus:border-primary"
                                />
                                <p className="text-xs text-slate-500 mt-1">
                                    Slug tự động tạo từ tên danh mục. Bạn có thể chỉnh sửa nếu cần.
                                </p>
                            </div>

                            {/* Icon */}
                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-2">
                                    Icon
                                </label>
                                <div className="flex items-center gap-3">
                                    <input
                                        type="text"
                                        value={formData.icon}
                                        onChange={(e) => setFormData({ ...formData, icon: e.target.value })}
                                        placeholder="VD: 💻 hoặc icon-name"
                                        className="flex-1 px-4 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-primary focus:border-primary"
                                    />
                                    <div className="text-2xl">
                                        {formData.icon || '📁'}
                                    </div>
                                </div>
                                <p className="text-xs text-slate-500 mt-1">
                                    Có thể dùng emoji hoặc tên icon
                                </p>
                            </div>

                            {/* Parent Category */}
                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-2">
                                    Danh mục cha
                                </label>
                                <select
                                    value={formData.parent_id || ''}
                                    onChange={(e) => setFormData({ ...formData, parent_id: e.target.value ? Number(e.target.value) : null })}
                                    className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-primary focus:border-primary"
                                >
                                    <option value="">Không có (Danh mục gốc)</option>
                                    {getParentCategories().map((cat) => (
                                        <option key={cat.id} value={cat.id}>
                                            {cat.icon && `${cat.icon} `}{cat.name}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            {/* Description */}
                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-2">
                                    Mô tả
                                </label>
                                <textarea
                                    value={formData.description}
                                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                                    placeholder="Mô tả về danh mục này..."
                                    rows={4}
                                    className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-primary focus:border-primary resize-none"
                                />
                            </div>

                            {/* Active Status */}
                            <div>
                                <label className="flex items-center gap-3 cursor-pointer">
                                    <input
                                        type="checkbox"
                                        checked={formData.is_active}
                                        onChange={(e) => setFormData({ ...formData, is_active: e.target.checked })}
                                        className="w-4 h-4 text-primary border-slate-300 rounded focus:ring-primary"
                                    />
                                    <span className="text-sm font-medium text-slate-700">
                                        Kích hoạt danh mục
                                    </span>
                                </label>
                            </div>

                            {/* Form Actions */}
                            <div className="flex gap-3 pt-4 border-t border-slate-200">
                                <button
                                    type="button"
                                    onClick={resetForm}
                                    disabled={isSubmitting}
                                    className="flex-1 px-6 py-3 border border-slate-300 text-slate-700 rounded-xl hover:bg-slate-50 font-semibold disabled:opacity-50 disabled:cursor-not-allowed"
                                >
                                    Hủy
                                </button>
                                <button
                                    type="submit"
                                    disabled={!formData.name.trim() || isSubmitting}
                                    className="flex-1 px-6 py-3 bg-primary hover:bg-primary-hover text-white rounded-xl font-semibold disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                                >
                                    {isSubmitting ? (
                                        <LoadingSpinner />
                                    ) : (
                                        <>
                                            <Plus className="w-5 h-5" />
                                            {editingCategory ? 'Cập nhật' : 'Tạo mới'}
                                        </>
                                    )}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default CategoryManagement;
