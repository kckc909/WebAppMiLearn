import React from 'react';
import { BookOpen, Clock, Star, TrendingUp, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { student_routes } from '../../pages/page_routes';

interface Course {
  id: number;
  title: string;
  slug: string;
  thumbnail: string;
  instructor: string;
  price: number;
  discount_price?: number;
  rating?: number;
  total_students?: number;
  total_duration?: number;
  level?: string;
  category?: string;
}

interface CourseRecommendationCardProps {
  courses: Course[];
  reason?: string;
}

export const CourseRecommendationCard: React.FC<CourseRecommendationCardProps> = ({
  courses,
  reason
}) => {
  const navigate = useNavigate();

  const formatDuration = (minutes?: number) => {
    if (!minutes) return 'N/A';
    const hours = Math.floor(minutes / 60);
    return `${hours}h ${minutes % 60}m`;
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('vi-VN', {
      style: 'currency',
      currency: 'VND'
    }).format(price);
  };

  return (
    <div className="bg-white rounded-lg border border-slate-200 p-4 space-y-3">
      {reason && (
        <div className="flex items-start gap-2 text-sm text-slate-600 bg-blue-50 p-3 rounded-lg">
          <TrendingUp className="w-4 h-4 text-blue-600 flex-shrink-0 mt-0.5" />
          <p>{reason}</p>
        </div>
      )}

      <div className="space-y-3">
        {courses.map((course) => (
          <div
            key={course.id}
            className="flex gap-3 p-3 bg-slate-50 rounded-lg hover:bg-slate-100 transition-colors cursor-pointer group"
            onClick={() => navigate('/' + student_routes.course_detail(course.slug))}
          >
            {/* Thumbnail */}
            <img
              src={course.thumbnail || '/course-placeholder.jpg'}
              alt={course.title}
              className="w-24 h-16 object-cover rounded flex-shrink-0"
              onError={(e) => {
                (e.target as HTMLImageElement).src = '/course-placeholder.jpg';
              }}
            />

            {/* Info */}
            <div className="flex-1 min-w-0">
              <h4 className="font-semibold text-sm text-slate-900 line-clamp-1 group-hover:text-primary transition-colors">
                {course.title}
              </h4>
              
              <p className="text-xs text-slate-600 mt-0.5">
                {course.instructor}
              </p>

              <div className="flex items-center gap-3 mt-2 text-xs text-slate-500">
                {course.rating && (
                  <div className="flex items-center gap-1">
                    <Star className="w-3 h-3 text-yellow-500 fill-yellow-500" />
                    <span>{course.rating.toFixed(1)}</span>
                  </div>
                )}

                {course.total_duration && (
                  <div className="flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    <span>{formatDuration(course.total_duration)}</span>
                  </div>
                )}

                {course.level && (
                  <span className="px-2 py-0.5 bg-slate-200 rounded text-xs">
                    {course.level}
                  </span>
                )}
              </div>
            </div>

            {/* Price & Action */}
            <div className="flex flex-col items-end justify-between flex-shrink-0">
              <div className="text-right">
                {course.discount_price ? (
                  <>
                    <p className="text-xs text-slate-400 line-through">
                      {formatPrice(course.price)}
                    </p>
                    <p className="text-sm font-bold text-primary">
                      {formatPrice(course.discount_price)}
                    </p>
                  </>
                ) : (
                  <p className="text-sm font-bold text-slate-900">
                    {formatPrice(course.price)}
                  </p>
                )}
              </div>

              <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-primary group-hover:translate-x-1 transition-all" />
            </div>
          </div>
        ))}
      </div>

      {courses.length > 3 && (
        <button
          onClick={() => navigate('/' + student_routes.home)}
          className="w-full py-2 text-sm text-primary hover:text-primary-hover font-medium transition-colors"
        >
          Xem thêm khóa học →
        </button>
      )}
    </div>
  );
};

export default CourseRecommendationCard;
