import React, { useState, useEffect } from 'react';
import { Clock, Users, Star, BookOpen, PlayCircle, CheckCircle, Award, ShoppingCart, Zap } from 'lucide-react';
import { getStorageUrl } from '../../utils/storageUrl';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../../contexts/CartContext';
import { useAuth } from '../../contexts/AuthContext';
import toast from 'react-hot-toast';

interface CoursePreviewHoverProps {
  courseId: number;
  position: { x: number; y: number };
  onMouseEnter: () => void;
  onMouseLeave: () => void;
}

interface CourseDetail {
  id: number;
  title: string;
  short_description: string;
  thumbnail_url: string;
  price: number;
  discount_price: number;
  level: string;
  rating: number;
  total_reviews: number;
  total_students: number;
  total_lessons: number;
  what_you_will_learn: string[];
  _count?: {
    sections: number;
  };
}

const CoursePreviewHover: React.FC<CoursePreviewHoverProps> = ({ 
  courseId, 
  position, 
  onMouseEnter,
  onMouseLeave 
}) => {
  const [course, setCourse] = useState<CourseDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const { addItem, isInCart } = useCart();
  const { user } = useAuth();

  useEffect(() => {
    const fetchCourseDetail = async () => {
      try {
        const API_BASE_URL = (import.meta as any).env.VITE_BACK_END_API_PATH || 'http://localhost:4000';
        const response = await fetch(`${API_BASE_URL}/api/courses/${courseId}`);
        const data = await response.json();
        setCourse(data);
      } catch (error) {
        // Failed to fetch course detail
      } finally {
        setLoading(false);
      }
    };

    fetchCourseDetail();
  }, [courseId]);

  const handleAddToCart = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    
    if (!user) {
      toast.error('Vui lòng đăng nhập để thêm vào giỏ hàng');
      navigate('/auth');
      return;
    }

    const success = await addItem(courseId);
    if (success) {
      toast.success('Đã thêm vào giỏ hàng');
    } else {
      toast.error('Không thể thêm vào giỏ hàng');
    }
  };

  const handleBuyNow = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    
    if (!user) {
      toast.error('Vui lòng đăng nhập để mua khóa học');
      navigate('/auth');
      return;
    }

    addItem(courseId).then((success) => {
      if (success) {
        navigate('/checkout');
      }
    });
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('vi-VN', {
      style: 'currency',
      currency: 'VND'
    }).format(amount);
  };

  const getLevelLabel = (level: string) => {
    const levels: Record<string, string> = {
      'BEGINNER': 'Cơ bản',
      'INTERMEDIATE': 'Trung cấp',
      'ADVANCED': 'Nâng cao',
      'ALL_LEVELS': 'Tất cả trình độ'
    };
    return levels[level] || level;
  };

  const popupWidth = 420;
  const popupHeight = 500;
  const viewportWidth = window.innerWidth;
  const viewportHeight = window.innerHeight;

  let left = position.x + 20;
  let top = position.y - 50;

  if (left + popupWidth > viewportWidth) {
    left = position.x - popupWidth - 20;
  }

  if (top + popupHeight > viewportHeight) {
    top = viewportHeight - popupHeight - 20;
  }

  if (top < 20) {
    top = 20;
  }

  if (loading) {
    return (
      <div
        className="fixed z-50 bg-white rounded-xl shadow-2xl border border-slate-200 p-6"
        style={{
          left: `${left}px`,
          top: `${top}px`,
          width: `${popupWidth}px`,
        }}
        onMouseEnter={onMouseEnter}
        onMouseLeave={onMouseLeave}
      >
        <div className="flex items-center justify-center h-40">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
        </div>
      </div>
    );
  }

  if (!course) {
    return null;
  }

  return (
    <div
      className="fixed z-50 bg-white rounded-xl shadow-2xl border border-slate-200 overflow-hidden"
      style={{
        left: `${left}px`,
        top: `${top}px`,
        width: `${popupWidth}px`,
        maxHeight: `${popupHeight}px`,
      }}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
    >
      <div className="p-4 max-h-[500px] overflow-y-auto">
        <div className="mb-3">
          <div className="flex items-start justify-between gap-2 mb-2">
            <h3 className="font-bold text-lg text-slate-900 line-clamp-2 flex-1">
              {course.title}
            </h3>
            <span className="px-2 py-1 text-xs font-semibold text-white bg-primary rounded-full whitespace-nowrap">
              {getLevelLabel(course.level)}
            </span>
          </div>

          {course.short_description && (
            <p className="text-sm text-slate-600 line-clamp-3">
              {course.short_description}
            </p>
          )}
        </div>

        <div className="flex items-center gap-4 text-xs text-slate-600 mb-3 pb-3 border-b border-slate-100">
          {course.rating > 0 && (
            <div className="flex items-center gap-1">
              <Star className="w-3 h-3 text-yellow-400 fill-yellow-400" />
              <span className="font-semibold">{course.rating}</span>
              <span className="text-slate-400">({course.total_reviews})</span>
            </div>
          )}
          <div className="flex items-center gap-1">
            <Users className="w-3 h-3" />
            <span>{course.total_students.toLocaleString()} học viên</span>
          </div>
        </div>

        <div className="mb-3 pb-3 border-b border-slate-100">
          <div className="flex items-center justify-between text-sm text-slate-600">
            <div className="flex items-center gap-1">
              <BookOpen className="w-4 h-4 text-primary" />
              <span className="font-medium">{course.total_lessons} bài học</span>
            </div>
            {course._count?.sections && (
              <div className="flex items-center gap-1">
                <PlayCircle className="w-4 h-4 text-primary" />
                <span className="font-medium">{course._count.sections} chương</span>
              </div>
            )}
          </div>
        </div>

        {course.what_you_will_learn && course.what_you_will_learn.length > 0 && (
          <div className="mb-3 pb-3 border-b border-slate-100">
            <h4 className="text-sm font-semibold text-slate-900 mb-2">Bạn sẽ học được gì</h4>
            <ul className="space-y-1.5">
              {course.what_you_will_learn.map((item, index) => (
                <li key={index} className="flex items-start gap-2 text-xs text-slate-600">
                  <CheckCircle className="w-3.5 h-3.5 text-green-500 flex-shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="flex gap-2">
          {!isInCart(courseId) ? (
            <>
              <button
                onClick={handleAddToCart}
                className="flex-1 py-2.5 px-4 bg-white border-2 border-primary text-primary font-semibold rounded-lg hover:bg-primary/5 transition-colors flex items-center justify-center gap-2"
              >
                <ShoppingCart className="w-4 h-4" />
                Thêm giỏ
              </button>
              <button
                onClick={handleBuyNow}
                className="flex-1 py-2.5 px-4 bg-primary text-white font-semibold rounded-lg hover:bg-primary-hover transition-colors flex items-center justify-center gap-2"
              >
                <Zap className="w-4 h-4" />
                Mua ngay
              </button>
            </>
          ) : (
            <button
              onClick={() => navigate('/cart')}
              className="w-full py-2.5 px-4 bg-green-600 text-white font-semibold rounded-lg hover:bg-green-700 transition-colors flex items-center justify-center gap-2"
            >
              <CheckCircle className="w-4 h-4" />
              Đã có trong giỏ - Xem giỏ hàng
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default CoursePreviewHover;
