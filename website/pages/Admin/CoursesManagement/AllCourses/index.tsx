import React, { useState, useEffect } from 'react';
import { Search, Eye, Users, BookOpen, Star } from 'lucide-react';
import { getStorageUrl } from '@/utils/storageUrl';
import { Link } from 'react-router-dom';
import { coursesApi } from '../../../../api/courses.api';
import { CourseStatusBadge } from '../../../../components/course/CourseStatusBadge';
import { LoadingSpinner, ErrorMessage, EmptyState } from '../../../../components/common';

const useAdminCourses = () => {
    const [data, setData] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const fetchCourses = async () => {
        try {
            console.log('[AdminAllCourses] Fetching courses...');
            setLoading(true);
            const response = await coursesApi.getAll();
            console.log('[AdminAllCourses] API response:', response);
            console.log('[AdminAllCourses] Courses data:', response.data);
            console.log('[AdminAllCourses] Number of courses:', response.data?.length || 0);

            if (response.success) {
                setData(response.data || []);
                setError(null);
            } else {
                console.error('[AdminAllCourses] API error:', response.error);
                setError(response.error || 'Failed to fetch courses');
                setData([]);
            }
        } catch (err: any) {
            console.error('[AdminAllCourses] Fetch error:', err);
            setError(err.message || 'Failed to fetch courses');
            setData([]);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchCourses();
    }, []);

    return { data, loading, error, refetch: fetchCourses };
};

const AdminAllCourses: React.FC = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [categoryFilter, setCategoryFilter] = useState('all');
    const [statusFilter, setStatusFilter] = useState('all');
    const [categories, setCategories] = useState<any[]>([]);
    const [categorySearch, setCategorySearch] = useState('');
    const [showCategoryDropdown, setShowCategoryDropdown] = useState(false);

    const { data: courses, loading, error, refetch } = useAdminCourses();

    console.log('[AdminAllCourses] Render - courses:', courses);
    console.log('[AdminAllCourses] Render - loading:', loading);
    console.log('[AdminAllCourses] Render - error:', error);

    useEffect(() => {
        refetch();
        fetchCategories();
    }, []);

    const fetchCategories = async () => {
        try {
            const response = await coursesApi.getCategories();
            if (response.success) {
                setCategories(response.data || []);
            }
        } catch (error) {
            console.error('Failed to fetch categories:', error);
        }
    };

    const courseList = courses || [];

    const filteredCourses = courseList.filter((course: any) => {
        const instructorName = course.users_courses_instructor_idTousers?.full_name || '';
        console.log(course)
        const matchesSearch = (course.title || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
            instructorName.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesCategory = categoryFilter === 'all' || String(course.category_id) === categoryFilter;
        const matchesStatus = statusFilter === 'all' || course.status === statusFilter;
        return matchesSearch && matchesCategory && matchesStatus;
    });

    const formatCurrency = (amount: number) => {
        return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(amount || 0);
    };

    // Filter categories based on search
    const filteredCategoriesForDropdown = categories.filter(cat =>
        cat.name.toLowerCase().includes(categorySearch.toLowerCase())
    );

    // Get selected category name for display
    const selectedCategory = categories.find(cat => String(cat.id) === categoryFilter);
    const selectedCategoryName = selectedCategory ? `${selectedCategory.icon || ''} ${selectedCategory.name}`.trim() : 'Tất cả danh mục';

    if (loading) {
        return <LoadingSpinner message="Đang tải danh sách khóa học..." />;
    }

    if (error) {
        return <ErrorMessage message={error} onRetry={refetch} />;
    }

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h1 className="text-2xl font-bold text-gray-800">Tất cả khóa học</h1>
                <p className="text-gray-500">Tổng cộng: {courseList.length} khóa học</p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm text-gray-600">Tổng khóa học</p>
                            <p className="text-2xl font-bold text-gray-900 mt-1">{courseList.length}</p>
                        </div>
                        <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center">
                            <BookOpen className="w-6 h-6 text-blue-600" />
                        </div>
                    </div>
                </div>

                <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm text-gray-600">Đã xuất bản</p>
                            <p className="text-2xl font-bold text-green-600 mt-1">
                                {courseList.filter((c: any) => c.status === 'PUBLISHED').length}
                            </p>
                        </div>
                        <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center">
                            <BookOpen className="w-6 h-6 text-green-600" />
                        </div>
                    </div>
                </div>

                <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm text-gray-600">Tổng học viên</p>
                            <p className="text-2xl font-bold text-purple-600 mt-1">
                                {courseList.reduce((sum: number, c: any) => sum + (c.students_count || c.students || 0), 0).toLocaleString()}
                            </p>
                        </div>
                        <div className="w-12 h-12 rounded-full bg-purple-100 flex items-center justify-center">
                            <Users className="w-6 h-6 text-purple-600" />
                        </div>
                    </div>
                </div>

                <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm text-gray-600">Đánh giá TB</p>
                            <p className="text-2xl font-bold text-yellow-600 mt-1">
                                {courseList.length > 0
                                    ? (courseList.reduce((sum: number, c: any) => sum + (c.rating || 0), 0) / courseList.length).toFixed(1)
                                    : '-'
                                }
                            </p>
                        </div>
                        <div className="w-12 h-12 rounded-full bg-yellow-100 flex items-center justify-center">
                            <Star className="w-6 h-6 text-yellow-600" />
                        </div>
                    </div>
                </div>
            </div>

            {/* Filters */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4">
                <div className="flex flex-col md:flex-row gap-4">
                    <div className="relative flex-1">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                        <input
                            type="text"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            placeholder="Tìm kiếm khóa học, giảng viên..."
                            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        />
                    </div>
                    
                    {/* Category Filter with Search */}
                    <div className="relative min-w-[200px]">
                        <input
                            type="text"
                            value={categorySearch || (categoryFilter === 'all' ? '' : selectedCategoryName)}
                            onChange={(e) => {
                                setCategorySearch(e.target.value);
                                setShowCategoryDropdown(true);
                            }}
                            onFocus={() => setShowCategoryDropdown(true)}
                            placeholder="Tìm danh mục..."
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        />
                        
                        {/* Dropdown */}
                        {showCategoryDropdown && (
                            <>
                                {/* Backdrop */}
                                <div 
                                    className="fixed inset-0 z-10"
                                    onClick={() => {
                                        setShowCategoryDropdown(false);
                                        setCategorySearch('');
                                    }}
                                />
                                
                                {/* Dropdown menu */}
                                <div className="absolute z-20 w-full mt-1 bg-white border border-gray-300 rounded-lg shadow-lg max-h-60 overflow-y-auto">
                                    {/* All option */}
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setCategoryFilter('all');
                                            setCategorySearch('');
                                            setShowCategoryDropdown(false);
                                        }}
                                        className={`w-full px-4 py-2 text-left hover:bg-blue-50 transition-colors ${
                                            categoryFilter === 'all' ? 'bg-blue-100 font-semibold' : ''
                                        }`}
                                    >
                                        Tất cả danh mục
                                    </button>
                                    
                                    {filteredCategoriesForDropdown.length > 0 ? (
                                        filteredCategoriesForDropdown.map((cat) => (
                                            <button
                                                key={cat.id}
                                                type="button"
                                                onClick={() => {
                                                    setCategoryFilter(String(cat.id));
                                                    setCategorySearch('');
                                                    setShowCategoryDropdown(false);
                                                }}
                                                className={`w-full px-4 py-2 text-left hover:bg-blue-50 transition-colors ${
                                                    String(categoryFilter) === String(cat.id) ? 'bg-blue-100 font-semibold' : ''
                                                }`}
                                            >
                                                <div className="flex items-center gap-2">
                                                    {cat.icon && <span>{cat.icon}</span>}
                                                    <span>{cat.name}</span>
                                                    {String(categoryFilter) === String(cat.id) && (
                                                        <svg className="w-4 h-4 text-blue-600 ml-auto" fill="currentColor" viewBox="0 0 20 20">
                                                            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                                                        </svg>
                                                    )}
                                                </div>
                                            </button>
                                        ))
                                    ) : (
                                        <div className="px-4 py-8 text-center text-gray-500">
                                            <p className="text-sm">Không tìm thấy danh mục</p>
                                        </div>
                                    )}
                                </div>
                            </>
                        )}
                    </div>
                    
                    <select
                        value={statusFilter}
                        onChange={(e) => setStatusFilter(e.target.value)}
                        className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    >
                        <option value="all">Tất cả trạng thái</option>
                        <option value="DRAFT">Bản nháp</option>
                        <option value="PENDING">Chờ duyệt</option>
                        <option value="PUBLISHED">Đã xuất bản</option>
                        <option value="REJECTED">Từ chối</option>
                        <option value="ARCHIVED">Lưu trữ</option>
                    </select>
                </div>
            </div>

            {/* Courses Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredCourses.map((course: any) => (
                    <div key={course.id} className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-shadow">
                        <img
                            src={getStorageUrl(course.thumbnail_url || course.thumbnail) || `https://picsum.photos/seed/course${course.id}/400/225`}
                            alt={course.title}
                            className="w-full h-40 object-cover"
                        />
                        <div className="p-4">
                            <div className="flex items-start justify-between mb-2">
                                <h3 className="font-semibold text-gray-900 line-clamp-2 flex-1">{course.title}</h3>
                                <div className="ml-2">
                                    <CourseStatusBadge status={course.status} />
                                </div>
                            </div>
                            <p className="text-sm text-gray-600 mb-3">{course.users_courses_instructor_idTousers?.full_name || 'N/A'}</p>

                            <div className="flex items-center gap-4 text-sm text-gray-600 mb-3">
                                <div className="flex items-center gap-1">
                                    <Users className="w-4 h-4" />
                                    <span>{(course.students_count || course.students || 0).toLocaleString()}</span>
                                </div>
                                <div className="flex items-center gap-1">
                                    <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                                    <span>{course.rating || '-'}</span>
                                    <span className="text-gray-400">({course.reviews_count || course.reviews || 0})</span>
                                </div>
                            </div>

                            <div className="flex items-center justify-between pt-3 border-t border-gray-100">
                                <span className="text-lg font-bold text-blue-600">{formatCurrency(course.price)}</span>
                                <Link
                                    to={`/admin/courses/${course.id}`}
                                    className="px-3 py-1.5 text-blue-600 bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors flex items-center gap-1 text-sm font-medium"
                                    title="Xem chi tiết"
                                >
                                    <Eye className="w-4 h-4" />
                                    Xem
                                </Link>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {filteredCourses.length === 0 && (
                <EmptyState
                    icon={BookOpen}
                    title="Không tìm thấy khóa học"
                    description="Thử thay đổi bộ lọc hoặc tìm kiếm khác"
                />
            )}
        </div>
    );
};

export default AdminAllCourses;