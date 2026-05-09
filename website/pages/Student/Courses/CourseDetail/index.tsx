import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Clock, Users, Star, BookOpen, Loader2, X, Globe, CheckCircle2, Award, Edit2 } from 'lucide-react';
import { getStorageUrl } from '@/utils/storageUrl';
import { useAuth } from '../../../../contexts/AuthContext';
import { student_routes } from '../../../page_routes';
import toast from 'react-hot-toast';
import { CourseCard } from './components/CourseCard';
import { EnrollmentDialog } from './components/EnrollmentDialog';
import CertificateSection from './components/CertificateSection';
import { Course, DEFAULT_INSTRUCTOR } from '@/types/course-detail.types';
import { ErrorState } from '../../../../components/data_screen/DataStates';
import { useCart } from '../../../../contexts/CartContext';
import { CourseCurriculum } from '../../../../components/course/CourseCurriculum';

// Import hooks
import { useCourseWithSections } from '../../../../hooks/useCourse';
import { 
	useCourseReviews, 
	useSubmitReview,
	useUpdateReview,
	useCheckEnrollment,
	useHasCertificate,
	useCreateCertificate,
	useClaimCertificate,
	useEnroll
} from '../../../../hooks';

const CourseDetail: React.FC = () => {
	const { courseId } = useParams<{ courseId: string }>();
	const navigate = useNavigate();
	const [showEnrollmentDialog, setShowEnrollmentDialog] = useState(false);

	// Review form state
	const [showReviewForm, setShowReviewForm] = useState(false);
	const [reviewRating, setReviewRating] = useState(5);
	const [reviewComment, setReviewComment] = useState('');
	const [editingReview, setEditingReview] = useState<any>(null);

	// Get current user from AuthContext
	const { user } = useAuth();

	// Cart
	const { addItem, isInCart } = useCart();

	// Use hooks for data fetching
	const {
		data: courseData,
		sections: sectionsData,
		loading: courseLoading,
		error: courseError,
		refetch: refetchCourse
	} = useCourseWithSections(parseInt(courseId || '0'));

	// Reviews - using hook
	const { data: reviewsData = [], isLoading: reviewsLoading } = useCourseReviews(parseInt(courseId || '0'));

	// Enrollment status - using hook
	const { data: enrollmentData } = useCheckEnrollment(parseInt(courseId || '0'), user?.id);
	const isEnrolled = enrollmentData?.is_enrolled || false;
	const enrollmentStatus = enrollmentData;

	// Certificate check - using hook
	const { data: hasCertificate = false } = useHasCertificate(user?.id, parseInt(courseId || '0'));

	// Mutations
	const submitReviewMutation = useSubmitReview();
	const updateReviewMutation = useUpdateReview();
	const createCertificateMutation = useCreateCertificate();
	const enrollMutation = useEnroll();
	const claimCertificateMutation = useClaimCertificate();

	// Check user review - computed from reviewsData
	const userReview = reviewsData?.find((r: any) => r.student_id === user?.id);

	// Build course object from API data with safe defaults (no fake data)
	const courseAny = courseData as any;

	// Calculate total lessons and duration from sections (more accurate than DB value)
	const sectionsArray = Array.isArray(sectionsData) ? sectionsData : [];
	const calculatedTotalLessons = sectionsArray.reduce((total, section) => {
		const lessons = section.lessons || [];
		return total + lessons.length;
	}, 0);

	const calculatedTotalDuration = sectionsArray.reduce((total, section) => {
		const lessons = section.lessons || [];
		return total + lessons.reduce((sum: number, lesson: any) => sum + (lesson.duration || 0), 0);
	}, 0);

	const course: Course | null = courseData ? {
		// Core fields from API
		id: courseAny.id ?? 0,
		title: courseAny.title ?? 'Không có tiêu đề',
		short_description: courseAny.short_description || (courseAny.description?.substring(0, 150) + '...') || '',
		description: courseAny.description ?? '',
		// Backend uses thumbnail_url, frontend uses thumbnail
		thumbnail: getStorageUrl(courseAny.thumbnail || courseAny.thumbnail_url) || 'https://via.placeholder.com/800x450?text=No+Image',
		language: courseAny.language ?? 'vi',
		updated_at: courseAny.last_updated ?? courseAny.updated_at ?? '',

		// Numeric fields - use calculated values if available
		total_students: courseAny.total_students ?? 0,
		total_lessons: calculatedTotalLessons || courseAny.total_lessons || 0,
		total_duration: calculatedTotalDuration || courseAny.total_duration || 0,
		// Backend uses average_rating, frontend uses rating
		rating: courseAny.rating ?? courseAny.average_rating ?? 0,
		price: courseAny.price ?? 0,
		discount_price: courseAny.discount_price ?? courseAny.price ?? 0,
		level: courseAny.level ?? 0,

		sections: sectionsArray,
		reviews: Array.isArray(reviewsData) ? reviewsData : [],

		instructor: (() => {
			const inst = courseAny.instructor || courseAny.accounts || {};
			return {
				...DEFAULT_INSTRUCTOR,
				...inst,
				id: inst.id ?? DEFAULT_INSTRUCTOR.id,
				total_students: inst.total_students ?? 0,
				total_courses: inst.total_courses ?? 0,
				rating: inst.rating ?? 0,
				full_name: inst.full_name || DEFAULT_INSTRUCTOR.full_name,
				avatar_url: getStorageUrl(inst.avatar_url) || DEFAULT_INSTRUCTOR.avatar_url,
				title: inst.title || '',
				bio: inst.bio || ''
			};
		})(),

		// Arrays that could be empty
		what_you_will_learn: Array.isArray(courseAny.what_you_will_learn) ? courseAny.what_you_will_learn : [],
		requirements: Array.isArray(courseAny.requirements) ? courseAny.requirements : []
	} : null;

	// Check if current user is the instructor
	const instructorId = courseAny?.instructor_id || courseAny?.instructor?.id;
	const isOwnCourse = user && instructorId && user.id === instructorId;

	const loading = courseLoading || reviewsLoading;

	const formatDuration = (minutes: number) => {
		const hours = Math.floor(minutes / 60);
		const mins = minutes % 60;
		return hours > 0 ? `${hours}h ${mins}m` : `${mins}m`;
	};

	const getLevelLabel = (level: number) => {
		const labels = ['Tất cả', 'Cơ bản', 'Trung cấp', 'Nâng cao'];
		return labels[level] || 'Tất cả';
	};

	const handleEnroll = () => {
		setShowEnrollmentDialog(true);
	};

	const handleContinueLearning = () => {
		if (!course) return;

		// If instructor owns the course, allow viewing all lessons
		if (isOwnCourse) {
			// Find first lesson
			for (const section of course.sections || []) {
				const lessons = section.lessons || [];
				if (lessons.length > 0) {
					navigate('/' + student_routes.lesson(courseId!, String(lessons[0].id)));
					return;
				}
			}
			toast.error('Không tìm thấy bài học nào!');
			return;
		}

		// Find first preview lesson or first lesson
		let firstLessonId = null;

		for (const section of course.sections || []) {
			const lessons = section.lessons || [];

			// If enrolled, go to first lesson
			if (isEnrolled && lessons.length > 0) {
				firstLessonId = lessons[0].id;
				break;
			}

			// If not enrolled, find first preview lesson
			const previewLesson = lessons.find((l: any) => l.allow_preview);
			if (previewLesson) {
				firstLessonId = previewLesson.id;
				break;
			}
		}

		if (!firstLessonId) {
			toast.error('Không tìm thấy bài học để xem!');
			return;
		}

		// Navigate to lesson
		navigate('/' + student_routes.lesson(courseId!, String(firstLessonId)));
	};

	const handleCheckout = () => {
		setShowEnrollmentDialog(false);
		navigate('/checkout', { state: { courses: [course] } });
	};

	// Handle free course enrollment using mutation
	const handleFreeEnroll = async () => {
		if (!course || !user?.id) {
			toast.error('Vui lòng đăng nhập để đăng ký khóa học!');
			navigate('/auth');
			return;
		}

		enrollMutation.mutate(
			{
				course_id: course.id,
				student_id: user.id
			},
			{
				onSuccess: () => {
					toast.success('Đăng ký khóa học thành công! 🎉', {
						duration: 4000
					});
					setShowEnrollmentDialog(false);
				},
				onError: (error: any) => {
					toast.error(error.response?.data?.message || 'Không thể đăng ký khóa học');
				}
			}
		);
	};

	const handleAddToCart = async () => {
		if (!course) return;
		setShowEnrollmentDialog(false);

		// Check if already in cart
		if (isInCart(course.id)) {
			toast.error('Khóa học đã có trong giỏ hàng!', {
				icon: '⚠️',
				duration: 3000
			});
			return;
		}

		// Add to cart (only pass courseId - backend fetches course details)
		const added = await addItem(course.id);

		if (added) {
			toast.success('Đã thêm khóa học vào giỏ hàng!', {
				icon: '🛒',
				duration: 3000
			});
		}
	};

	// Handle claim certificate using mutation
	const handleClaimCertificate = async () => {
		if (!course || hasCertificate || !user?.id) {
			if (!user?.id) {
				toast.error('Vui lòng đăng nhập!');
			}
			return;
		}

		claimCertificateMutation.mutate(
			{
				student_id: user.id,
				course_id: course.id
			},
			{
				onSuccess: () => {
					toast.success('Chúc mừng! Bạn đã nhận được chứng chỉ! 🎉', {
						duration: 5000
					});
					// Redirect to certificates page
					navigate(`/${student_routes.certificates}`);
				},
				onError: (error: any) => {
					console.error('Claim certificate error:', error);
					const errorMessage = error.response?.data?.message || '';
					
					// Check if certificate already exists
					if (errorMessage.includes('already') || errorMessage.includes('exist')) {
						toast.success('Bạn đã có chứng chỉ cho khóa học này!');
					} else {
						toast.error(errorMessage || 'Không thể tạo chứng chỉ');
					}
				}
			}
		);
	};

	// Handle submit review using mutation
	const handleSubmitReview = async () => {
		if (!course || !user?.id || !reviewComment.trim()) {
			return;
		}

		// If editing existing review
		if (editingReview) {
			updateReviewMutation.mutate(
				{
					id: editingReview.id,
					course_id: course.id,
					rating: reviewRating,
					comment: reviewComment.trim()
				},
				{
					onSuccess: () => {
						toast.success('Đánh giá đã được cập nhật! ⭐', {
							duration: 3000
						});
						setShowReviewForm(false);
						setReviewComment('');
						setReviewRating(5);
						setEditingReview(null);
					},
					onError: (error: any) => {
						console.error('Update review error:', error);
						toast.error(error.response?.data?.message || 'Không thể cập nhật đánh giá');
					}
				}
			);
		} else {
			// Creating new review
			submitReviewMutation.mutate(
				{
					course_id: course.id,
					user_id: user.id,
					rating: reviewRating,
					comment: reviewComment.trim()
				},
				{
					onSuccess: () => {
						toast.success('Cảm ơn bạn đã đánh giá khóa học! ⭐', {
							duration: 3000
						});
						setShowReviewForm(false);
						setReviewComment('');
						setReviewRating(5);
					},
					onError: (error: any) => {
						console.error('Submit review error:', error);
						toast.error(error.response?.data?.message || 'Không thể gửi đánh giá');
					}
				}
			);
		}
	};

	// Handle edit review
	const handleEditReview = () => {
		if (userReview) {
			setEditingReview(userReview);
			setReviewRating(userReview.rating);
			setReviewComment(userReview.comment || '');
			setShowReviewForm(true);
		}
	};

	// Loading state
	if (loading) {
		return (
			<div className="min-h-screen bg-slate-50 flex items-center justify-center">
				<Loader2 className="w-10 h-10 animate-spin text-primary" />
			</div>
		);
	}

	// Error state
	if (courseError) {
		return (
			<div className="min-h-screen bg-slate-50 flex items-center justify-center px-4">
				<ErrorState error={courseError} onRetry={refetchCourse} />
			</div>
		);
	}

	// No course found
	if (!course) {
		return (
			<div className="min-h-screen bg-slate-50 flex items-center justify-center">
				<div className="text-center">
					<h1 className="text-2xl font-bold text-secondary">Không tìm thấy khóa học</h1>
					<p className="text-slate-600 mt-2">Khóa học này không tồn tại hoặc đã bị xóa.</p>
					<button
						onClick={() => navigate('/' + student_routes.courses)}
						className="mt-4 px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary-hover transition-colors"
					>
						Quay lại danh sách khóa học
					</button>
				</div>
			</div>
		);
	}

	return (
		<div className="min-h-screen bg-slate-50">
			{/* Main Container with 2 Columns - Persistent throughout page */}
			<div className="container mx-auto px-4">
				<div className="grid lg:grid-cols-3 gap-8 relative">
					{/* Left: All Content */}
					<div className="lg:col-span-2">
						{/* Hero Section */}
						<section className="bg-gradient-to-br from-slate-900 to-slate-800 text-white rounded-2xl p-8 my-8">
							<div className="mb-4">
								<span className="inline-block bg-primary/20 text-primary-light px-3 py-1 rounded-full text-sm font-semibold">
									{getLevelLabel(course.level)}
								</span>
							</div>
							<h1 className="text-4xl md:text-5xl font-bold mb-4">{course.title}</h1>
							<p className="text-xl text-slate-300 mb-6">{course.short_description}</p>

							{/* Meta Info */}
							<div className="flex flex-wrap items-center gap-6 mb-6">
								<div className="flex items-center gap-2">
									<Star className="w-5 h-5 text-yellow-400 fill-yellow-400" />
									<span className="font-bold">{course.rating ?? 0}</span>
									<span className="text-slate-400">({(course.total_students ?? 0).toLocaleString()} học viên)</span>
								</div>
								<div className="flex items-center gap-2">
									<Users className="w-5 h-5" />
									<span>{(course.total_students ?? 0).toLocaleString()} học viên</span>
								</div>
								<div className="flex items-center gap-2">
									<Clock className="w-5 h-5" />
									<span>{formatDuration(course.total_duration ?? 0)}</span>
								</div>
								<div className="flex items-center gap-2">
									<Globe className="w-5 h-5" />
									<span>Tiếng Việt</span>
								</div>
							</div>

							{/* Instructor */}
							<div className="flex items-center gap-4 mb-8">
								<img
									src={course.instructor.avatar_url}
									alt={course.instructor.full_name}
									className="w-12 h-12 rounded-full border-2 border-white/20"
								/>
								<div>
									<p className="text-sm text-slate-400">Giảng viên</p>
									<p className="font-semibold">{course.instructor.full_name}</p>
								</div>
							</div>

							{/* Mobile Card - Shows on small screens */}
							<div className="lg:hidden">
								<CourseCard
									course={course}
									isEnrolled={isEnrolled}
									enrollmentStatus={enrollmentStatus}
									isMobile={true}
									isOwnCourse={isOwnCourse}
									hasCertificate={hasCertificate}
									onEnroll={handleEnroll}
									onContinue={handleContinueLearning}
									onAddToCart={handleAddToCart}
									onClaimCertificate={handleClaimCertificate}
								/>
							</div>
						</section>

						{/* Main Content Sections */}
						<div className="space-y-8 pb-12">
							{/* Description */}
							{course.description && (
								<div className="bg-white rounded-2xl p-8 shadow-sm border border-slate-200">
									<h2 className="text-2xl font-bold text-secondary mb-6">Mô tả khóa học</h2>
									<div
										className="prose prose-slate max-w-none"
										dangerouslySetInnerHTML={{ __html: course.description }}
									/>
								</div>
							)}

							{/* What You'll Learn */}
							{course.what_you_will_learn && course.what_you_will_learn.length > 0 && (
								<div className="bg-white rounded-2xl p-8 shadow-sm border border-slate-200">
									<h2 className="text-2xl font-bold text-secondary mb-6">Bạn sẽ học được gì</h2>
									<div className="grid md:grid-cols-2 gap-4">
										{course.what_you_will_learn.map((item: string, index: number) => (
											<div key={index} className="flex items-start gap-3">
												<CheckCircle2 className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
												<span className="text-slate-700">{item}</span>
											</div>
										))}
									</div>
								</div>
							)}

							{/* Requirements */}
							{course.requirements && course.requirements.length > 0 && (
								<div className="bg-white rounded-2xl p-8 shadow-sm border border-slate-200">
									<h2 className="text-2xl font-bold text-secondary mb-6">Yêu cầu</h2>
									<ul className="space-y-3">
										{course.requirements.map((req: string, index: number) => (
											<li key={index} className="flex items-start gap-3">
												<div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></div>
												<span className="text-slate-700">{req}</span>
											</li>
										))}
									</ul>
								</div>
							)}

							{/* Course Content */}
							<div className="bg-white rounded-2xl p-8 shadow-sm border border-slate-200">
								<div className="flex items-center justify-between mb-6">
									<h2 className="text-2xl font-bold text-secondary">Nội dung khóa học</h2>
									<span className="text-sm text-slate-600">
										{course.sections?.length ?? 0} phần • {course.total_lessons ?? 0} bài học • {formatDuration(course.total_duration ?? 0)}
									</span>
								</div>

								<CourseCurriculum
									sections={course.sections || []}
									courseId={course.id}
									isEnrolled={isEnrolled || isOwnCourse}
								/>
							</div>

							{/* Reviews */}
							<div className="bg-white rounded-2xl p-8 shadow-sm border border-slate-200">
								<h2 className="text-2xl font-bold text-secondary mb-6">Đánh giá từ học viên</h2>

								<div className="flex items-center gap-8 mb-8 pb-8 border-b border-slate-200">
									<div className="text-center">
										<div className="text-5xl font-bold text-secondary mb-2">{course.rating ?? 0}</div>
										<div className="flex items-center gap-1 mb-2">
											{[1, 2, 3, 4, 5].map((star) => (
												<Star
													key={star}
													className={`w-5 h-5 ${star <= Math.round(course.rating ?? 0)
														? 'text-yellow-400 fill-yellow-400'
														: 'text-slate-300'
														}`}
												/>
											))}
										</div>
										<p className="text-sm text-slate-600">Đánh giá khóa học</p>
									</div>

									<div className="flex-1">
										{[5, 4, 3, 2, 1].map((rating) => {
											const totalReviews = course.reviews?.length || 0;
											const ratingCount = course.reviews?.filter((r: any) => r.rating === rating).length || 0;
											const percentage = totalReviews > 0 ? Math.round((ratingCount / totalReviews) * 100) : 0;

											return (
												<div key={rating} className="flex items-center gap-3 mb-2">
													<div className="flex items-center gap-1">
														{[...Array(rating)].map((_, i) => (
															<Star key={i} className="w-4 h-4 text-yellow-400 fill-yellow-400" />
														))}
													</div>
													<div className="flex-1 h-2 bg-slate-200 rounded-full overflow-hidden">
														<div
															className="h-full bg-yellow-400"
															style={{ width: `${percentage}%` }}
														></div>
													</div>
													<span className="text-sm text-slate-600 w-12 text-right">
														{percentage}%
													</span>
												</div>
											);
										})}
									</div>
								</div>

								{/* Review Form - Only show if enrolled and haven't reviewed yet */}
								{isEnrolled && !isOwnCourse && !userReview && (
									<div className="mb-8 p-6 bg-slate-50 rounded-xl border border-slate-200">
										{!showReviewForm ? (
											<button
												onClick={() => setShowReviewForm(true)}
												className="w-full py-3 px-4 bg-primary text-white font-semibold rounded-lg hover:bg-primary-hover transition-colors flex items-center justify-center gap-2"
											>
												<Star className="w-5 h-5" />
												Viết đánh giá của bạn
											</button>
										) : (
											<div className="space-y-4">
												<div className="flex items-center justify-between">
													<h3 className="text-lg font-semibold text-secondary">Đánh giá khóa học</h3>
													<button
														onClick={() => setShowReviewForm(false)}
														className="text-slate-400 hover:text-slate-600"
													>
														<X className="w-5 h-5" />
													</button>
												</div>

												{/* Rating Stars */}
												<div>
													<label className="block text-sm font-medium text-slate-700 mb-2">
														Đánh giá của bạn
													</label>
													<div className="flex items-center gap-2">
														{[1, 2, 3, 4, 5].map((star) => (
															<button
																key={star}
																type="button"
																onClick={() => setReviewRating(star)}
																className="transition-transform hover:scale-110"
															>
																<Star
																	className={`w-8 h-8 ${star <= reviewRating
																		? 'text-yellow-400 fill-yellow-400'
																		: 'text-slate-300'
																		}`}
																/>
															</button>
														))}
														<span className="ml-2 text-sm text-slate-600">
															({reviewRating} sao)
														</span>
													</div>
												</div>

												{/* Comment Textarea */}
												<div>
													<label className="block text-sm font-medium text-slate-700 mb-2">
														Nhận xét của bạn
													</label>
													<textarea
														value={reviewComment}
														onChange={(e) => setReviewComment(e.target.value)}
														placeholder="Chia sẻ trải nghiệm của bạn về khóa học này..."
														rows={4}
														className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary resize-none"
													/>
												</div>

												{/* Submit Button */}
												<div className="flex gap-3">
													<button
														onClick={() => {
															setShowReviewForm(false);
															setReviewComment('');
															setReviewRating(5);
															setEditingReview(null);
														}}
														className="flex-1 py-2.5 px-4 border border-slate-300 text-slate-700 font-semibold rounded-lg hover:bg-slate-50 transition-colors"
													>
														Hủy
													</button>
													<button
														onClick={handleSubmitReview}
														disabled={(submitReviewMutation.isPending || updateReviewMutation.isPending) || !reviewComment.trim()}
														className="flex-1 py-2.5 px-4 bg-primary text-white font-semibold rounded-lg hover:bg-primary-hover transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
													>
														{(submitReviewMutation.isPending || updateReviewMutation.isPending) ? (
															<>
																<Loader2 className="w-4 h-4 animate-spin" />
																{editingReview ? 'Đang cập nhật...' : 'Đang gửi...'}
															</>
														) : (
															editingReview ? 'Cập nhật đánh giá' : 'Gửi đánh giá'
														)}
													</button>
												</div>
											</div>
										)}
									</div>
								)}

								{/* User's existing review */}
								{userReview && (
									<div className="mb-8 p-6 bg-blue-50 rounded-xl border border-blue-200">
										<div className="flex items-center justify-between mb-3">
											<div className="flex items-center gap-2">
												<CheckCircle2 className="w-5 h-5 text-blue-600" />
												<span className="font-semibold text-blue-900">Đánh giá của bạn</span>
											</div>
											<button
												onClick={handleEditReview}
												className="text-sm text-blue-600 hover:text-blue-700 font-medium flex items-center gap-1"
											>
												<Edit2 className="w-4 h-4" />
												Chỉnh sửa
											</button>
										</div>
										<div className="flex items-center gap-2 mb-2">
											{[...Array(userReview.rating || 0)].map((_, i) => (
												<Star key={i} className="w-4 h-4 text-yellow-400 fill-yellow-400" />
											))}
										</div>
										<p className="text-slate-700">{userReview.comment}</p>
									</div>
								)}

								<div className="space-y-6">
									{course.reviews?.map((review: any) => {
										// Backend uses 'accounts' relation, frontend expects 'student'
										const reviewer = review.student || review.accounts || {};
										const reviewerName = reviewer.name || reviewer.full_name || 'Học viên ẩn danh';
										const reviewerAvatar = getStorageUrl(reviewer.avatar || reviewer.avatar_url) || 'https://api.dicebear.com/7.x/avataaars/svg?seed=default';

										return (
											<div key={review.id} className="flex gap-4">
												<img
													src={reviewerAvatar}
													alt={reviewerName}
													className="w-12 h-12 rounded-full"
												/>
												<div className="flex-1">
													<div className="flex items-center gap-3 mb-2">
														<span className="font-semibold text-secondary">{reviewerName}</span>
														<div className="flex items-center gap-1">
															{[...Array(review.rating || 0)].map((_, i) => (
																<Star key={i} className="w-4 h-4 text-yellow-400 fill-yellow-400" />
															))}
														</div>
														<span className="text-sm text-slate-500">
															{review.created_at ? new Date(review.created_at).toLocaleDateString('vi-VN') : ''}
														</span>
													</div>
													<p className="text-slate-700">{review.comment}</p>
												</div>
											</div>
										);
									})}
								</div>
							</div>

							{/* Certificate Preview */}
							<CertificateSection
								studentName={user?.full_name}
								courseTitle={course.title}
								isEnrolled={isEnrolled}
								hasCertificate={hasCertificate}
								enrollmentProgress={enrollmentStatus?.progress || 0}
								isClaimingCertificate={claimCertificateMutation.isPending}
								onClaimCertificate={handleClaimCertificate}
							/>
						</div>
					</div>

					{/* Right: Sticky Card - Desktop Only - Stays visible entire page */}
					<div className="hidden lg:block">
						<div className="sticky top-24">
							<CourseCard
								course={course}
								isEnrolled={isEnrolled}
								enrollmentStatus={enrollmentStatus}
								isMobile={false}
								isOwnCourse={isOwnCourse}
								hasCertificate={hasCertificate}
								onEnroll={handleEnroll}
								onContinue={handleContinueLearning}
								onAddToCart={handleAddToCart}
								onClaimCertificate={handleClaimCertificate}
							/>
						</div>
					</div>
				</div>
			</div>

			{/* Enrollment Dialog */}
			<EnrollmentDialog
				course={course}
				isOpen={showEnrollmentDialog}
				onClose={() => setShowEnrollmentDialog(false)}
				onCheckout={handleCheckout}
				onAddToCart={handleAddToCart}
				onFreeEnroll={handleFreeEnroll}
				isEnrolling={enrollMutation.isPending}
			/>
		</div>
	);
};

export default CourseDetail;
