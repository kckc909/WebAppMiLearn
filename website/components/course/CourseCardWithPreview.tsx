import React, { useState, useRef } from 'react';
import CourseCard from './CourseCard';
import CoursePreviewHover from './CoursePreviewHover';

interface CourseCardWithPreviewProps {
  course: any;
  enrollment?: any;
  currentUserId?: number;
}

const CourseCardWithPreview: React.FC<CourseCardWithPreviewProps> = ({ course, enrollment, currentUserId }) => {
  const [showPreview, setShowPreview] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const hoverTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const hideTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const cardRef = useRef<HTMLDivElement>(null);

  const handleMouseEnter = (e: React.MouseEvent) => {
    if (hideTimeoutRef.current) {
      clearTimeout(hideTimeoutRef.current);
      hideTimeoutRef.current = null;
    }

    hoverTimeoutRef.current = setTimeout(() => {
      const rect = cardRef.current?.getBoundingClientRect();
      if (rect) {
        setMousePosition({
          x: rect.right,
          y: rect.top,
        });
        setShowPreview(true);
      }
    }, 500);
  };

  const handleMouseLeave = () => {
    if (hoverTimeoutRef.current) {
      clearTimeout(hoverTimeoutRef.current);
      hoverTimeoutRef.current = null;
    }

    hideTimeoutRef.current = setTimeout(() => {
      setShowPreview(false);
    }, 300);
  };

  const handlePreviewMouseEnter = () => {
    if (hideTimeoutRef.current) {
      clearTimeout(hideTimeoutRef.current);
      hideTimeoutRef.current = null;
    }
  };

  const handlePreviewMouseLeave = () => {
    setShowPreview(false);
  };

  React.useEffect(() => {
    return () => {
      if (hoverTimeoutRef.current) {
        clearTimeout(hoverTimeoutRef.current);
      }
      if (hideTimeoutRef.current) {
        clearTimeout(hideTimeoutRef.current);
      }
    };
  }, []);

  return (
    <>
      <div
        ref={cardRef}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
      >
        <CourseCard
          course={course}
          enrollment={enrollment}
          currentUserId={currentUserId}
        />
      </div>

      {showPreview && (
        <CoursePreviewHover
          courseId={course.id}
          position={mousePosition}
          onMouseEnter={handlePreviewMouseEnter}  
          onMouseLeave={handlePreviewMouseLeave}
        />
      )}
    </>
  );
};

export default CourseCardWithPreview;
