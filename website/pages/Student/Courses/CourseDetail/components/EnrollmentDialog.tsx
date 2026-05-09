import React from 'react';
import { Clock, Users, Star, BookOpen, PlayCircle, Award, CheckCircle, Loader2, FileText, X, CheckCircle2, ShoppingCart } from 'lucide-react';
import { Course } from '@/types/course-detail.types';

interface EnrollmentDialogProps {
  course: Course;
  isOpen: boolean;
  onClose: () => void;
  onCheckout: () => void;
  onAddToCart: () => void;
  onFreeEnroll: () => Promise<void>;
  isEnrolling?: boolean;
}

export const EnrollmentDialog: React.FC<EnrollmentDialogProps> = ({ 
  course, 
  isOpen, 
  onClose, 
  onCheckout, 
  onAddToCart, 
  onFreeEnroll, 
  isEnrolling = false 
}) => {
  if (!isOpen) return null;

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('vi-VN', {
      style: 'currency',
      currency: 'VND'
    }).format(price);
  };

  // Check if course is free
  const effectivePrice = course.discount_price ?? course.price ?? 0;
  const isFree = effectivePrice == 0;
  const hasDiscount = course.price > 0 && course.discount_price < course.price;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="sticky top-0 bg-white border-b border-slate-200 p-6 flex items-center justify-between">
          <h2 className="text-2xl font-bold text-secondary">Xác nhận đăng ký khóa học</h2>
          <button
            onClick={onClose}
            disabled={isEnrolling}
            className="p-2 hover:bg-slate-100 rounded-lg transition-colors disabled:opacity-50"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6">
          {/* Course Info */}
          <div className="flex gap-4 mb-6">
            <img
              src={course.thumbnail}
              alt={course.title}
              className="w-32 h-32 object-cover rounded-lg"
              onError={(e) => {
                (e.target as HTMLImageElement).src = 'https://via.placeholder.com/128?text=No+Image';
              }}
            />
            <div className="flex-1">
              <h3 className="text-xl font-bold text-secondary mb-2">{course.title}</h3>
              <p className="text-slate-600 mb-3 line-clamp-2">{course.short_description}</p>
              <div className="flex items-center gap-4 text-sm text-slate-600">
                <div className="flex items-center gap-1">
                  <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                  <span>{Number(course.rating ?? 0).toFixed(1)}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Users className="w-4 h-4" />
                  <span>{(course.total_students ?? 0).toLocaleString()}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Clock className="w-4 h-4" />
                  <span>{Math.floor((course.total_duration ?? 0) / 60)}h</span>
                </div>
                <div className="flex items-center gap-1">
                  <BookOpen className="w-4 h-4" />
                  <span>{course.total_lessons ?? 0} bài</span>
                </div>
              </div>
            </div>
          </div>

          {/* Includes */}
          <div className="bg-slate-50 rounded-lg p-4 mb-6">
            <h4 className="font-bold text-secondary mb-3">Khóa học bao gồm:</h4>
            <div className="grid grid-cols-2 gap-3 text-sm">
              <div className="flex items-center gap-2">
                <PlayCircle className="w-5 h-5 text-primary" />
                <span>{course.total_lessons ?? 0} bài học</span>
              </div>
              <div className="flex items-center gap-2">
                <BookOpen className="w-5 h-5 text-primary" />
                <span>{course.sections?.length ?? 0} phần</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-5 h-5 text-primary" />
                <span>{Math.floor((course.total_duration ?? 0) / 60)}h nội dung</span>
              </div>
              <div className="flex items-center gap-2">
                <FileText className="w-5 h-5 text-primary" />
                <span>Tài liệu học tập</span>
              </div>
              <div className="flex items-center gap-2">
                <Award className="w-5 h-5 text-primary" />
                <span>Chứng chỉ hoàn thành</span>
              </div>
              <div className="flex items-center gap-2">
                <Users className="w-5 h-5 text-primary" />
                <span>Truy cập trọn đời</span>
              </div>
            </div>
          </div>

          {/* Pricing */}
          <div className="border-t border-b border-slate-200 py-4 mb-6">
            {isFree ? (
              <div className="flex items-center justify-between">
                <span className="text-lg font-bold text-secondary">Tổng thanh toán:</span>
                <span className="text-2xl font-bold text-green-600">Miễn phí</span>
              </div>
            ) : (
              <>
                {hasDiscount && (
                  <>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-slate-600">Giá gốc:</span>
                      <span className="text-slate-400 line-through">{formatPrice(course.price)}</span>
                    </div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-slate-600">Giảm giá:</span>
                      <span className="text-red-600 font-semibold">
                        -{Math.round((1 - course.discount_price / course.price) * 100)}%
                      </span>
                    </div>
                  </>
                )}
                <div className="flex items-center justify-between">
                  <span className="text-lg font-bold text-secondary">Tổng thanh toán:</span>
                  <span className="text-2xl font-bold text-primary">
                    {formatPrice(effectivePrice)}
                  </span>
                </div>
              </>
            )}
          </div>

          {/* Actions - Different for free vs paid courses */}
          {isFree ? (
            <button
              onClick={onFreeEnroll}
              disabled={isEnrolling}
              className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-3 rounded-xl transition-colors disabled:opacity-50 flex items-center justify-center gap-2"
            >
              {isEnrolling ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  Đang đăng ký...
                </>
              ) : (
                <>
                  <CheckCircle2 className="w-5 h-5" />
                  Đăng ký miễn phí ngay
                </>
              )}
            </button>
          ) : (
            <div className="flex gap-3">
              <button
                onClick={onAddToCart}
                disabled={isEnrolling}
                className="flex-1 flex items-center justify-center gap-2 border-2 border-primary text-primary hover:bg-primary/5 font-bold py-3 rounded-xl transition-colors disabled:opacity-50"
              >
                <ShoppingCart className="w-5 h-5" />
                Thêm vào giỏ hàng
              </button>
              <button
                onClick={onCheckout}
                disabled={isEnrolling}
                className="flex-1 bg-primary hover:bg-primary-hover text-white font-bold py-3 rounded-xl transition-colors disabled:opacity-50"
              >
                Thanh toán ngay
              </button>
            </div>
          )}

          {!isFree && (
            <p className="text-center text-sm text-slate-500 mt-4">
              💰 Đảm bảo hoàn tiền trong 30 ngày
            </p>
          )}
        </div>
      </div>
    </div>
  );
};
