import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { useCart } from '../../../contexts/CartContext';
import { useAuth } from '../../../contexts/AuthContext';
import { enrollmentsApi } from '../../../api/enrollments.api';

// Local types for checkout
interface CartItem {
  id: number;
  course_id: number;
  title: string;
  price: number;
  thumbnail?: string;
  instructor?: string;
}

interface PaymentMethod {
  id: string;
  name: string;
  type: 'card' | 'bank_transfer' | 'ewallet';
  icon: string;
}

import { QRPaymentDialog } from './components/QRPaymentDialog';
import { CartItemList } from './components/CartItemList';
import { BillingForm } from './components/BillingForm';
import { PaymentMethodSelector } from './components/PaymentMethodSelector';
import { OrderSummary } from './components/OrderSummary';

// Custom hooks for checkout
const useCheckoutForm = (userId?: number) => {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    country: ''
  });
  
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);
  
  useEffect(() => {
    const fetchUserProfile = async () => {
      if (!userId) return;
      
      setLoading(true);
      try {
        // Try to get user info from localStorage first
        const userStr = localStorage.getItem('User');
        if (userStr) {
          const user = JSON.parse(userStr);
          setFormData(prev => ({
            ...prev,
            fullName: user.full_name || prev.fullName,
            email: user.email || prev.email,
          }));
        }
        
        // Then fetch profile data from API
        const response = await fetch(`${import.meta.env.VITE_BACK_END_API_PATH || 'http://localhost:4000'}/api/user-profiles/user/${userId}`, {
          headers: {
            'Authorization': `Bearer ${localStorage.getItem('AccessToken')}`,
            'x-user-id': userId.toString()
          }
        });
        
        if (response.ok) {
          const profileData = await response.json();
          
          setFormData(prev => ({
            ...prev,
            phone: profileData.phone || prev.phone,
            address: profileData.address || prev.address,
            city: profileData.city || prev.city,
            country: profileData.country || prev.country || 'Vietnam'
          }));
        }
      } catch (error) {
        console.error('Failed to fetch user profile:', error);
      } finally {
        setLoading(false);
      }
    };
    
    fetchUserProfile();
  }, [userId]);
  
  const updateField = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    setErrors(prev => ({ ...prev, [field]: '' }));
  };
  
  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.fullName) newErrors.fullName = 'Vui lòng nhập họ tên';
    if (!formData.email) newErrors.email = 'Vui lòng nhập email';
    if (!formData.phone) newErrors.phone = 'Vui lòng nhập số điện thoại';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };
  
  return { 
    billingInfo: formData, 
    errors, 
    updateField, 
    validateForm,
    setFormData,
    loading
  };
};

const usePromoCode = () => {
  const [promoCode, setPromoCode] = useState('');
  const [discount, setDiscount] = useState(0);
  const [appliedPromo, setAppliedPromo] = useState('');
  
  const applyPromoCode = async (code: string) => {
    // Mock implementation
    setDiscount(0);
    return { success: false, message: 'Invalid promo code' };
  };
  
  const handleApplyPromo = async () => {
    const result = await applyPromoCode(promoCode);
    if (result.success) {
      setAppliedPromo(promoCode);
    }
    return result;
  };
  
  const handleRemovePromo = () => {
    setPromoCode('');
    setAppliedPromo('');
    setDiscount(0);
  };
  
  return { 
    promoCode, 
    setPromoCode, 
    discount, 
    appliedPromo,
    applyPromoCode,
    handleApplyPromo,
    handleRemovePromo
  };
};

const useCheckoutFlow = (userId?: number) => {
  const [isProcessing, setIsProcessing] = useState(false);
  const [showQRDialog, setShowQRDialog] = useState(false);
  
  const processPayment = async (paymentMethod: PaymentMethod, courses: CartItem[]) => {
    if (!userId) {
      throw new Error('User not authenticated');
    }
    
    setIsProcessing(true);
    try {
      // Create enrollments for each course
      const enrollmentPromises = courses.map(course => 
        enrollmentsApi.create({
          student_id: userId,
          course_id: course.course_id
        })
      );
      
      const results = await Promise.all(enrollmentPromises);
      
      // Check if all enrollments succeeded
      const allSuccess = results.every(r => r.success);
      
      if (allSuccess) {
        return { 
          success: true, 
          orderId: 'ORD-' + Date.now(),
          message: 'Đăng ký khóa học thành công!'
        };
      } else {
        const failedCourses = results
          .map((r, i) => !r.success ? courses[i].title : null)
          .filter(Boolean);
        
        return { 
          success: false, 
          message: `Không thể đăng ký: ${failedCourses.join(', ')}`
        };
      }
    } catch (error: any) {
      console.error('Payment processing error:', error);
      return { 
        success: false, 
        message: error.message || 'Có lỗi xảy ra khi xử lý thanh toán'
      };
    } finally {
      setIsProcessing(false);
    }
  };
  
  const handleCheckout = async (billingInfo: any, paymentMethod: PaymentMethod, courses: CartItem[]) => {
    const result = await processPayment(paymentMethod, courses);
    return result;
  };
  
  const handlePaymentSuccess = (orderId: string) => {
    console.log('Payment successful:', orderId);
  };
  
  return { 
    isProcessing, 
    showQRDialog,
    setShowQRDialog,
    processPayment,
    handleCheckout,
    handlePaymentSuccess
  };
};

const StudentCheckout: React.FC = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const { items: cartContextItems, removeItem: removeFromCart, clearCart } = useCart();
    const { user } = useAuth();

    // Initialize cart items from location state or cart context
    const [cartItems, setCartItems] = useState<CartItem[]>(() => {
        if (location.state?.courses && location.state.courses.length > 0) {
            return location.state.courses.map((c: any) => ({
                id: c.id,
                course_id: c.id,
                title: c.title,
                thumbnail: c.thumbnail,
                instructor: c.instructor?.full_name || c.instructor || null,
                price: c.discount_price || c.price || 0,
            }));
        }
        return cartContextItems.map(c => ({
            id: c.id,
            course_id: c.course_id,
            title: c.title,
            thumbnail: c.thumbnail,
            instructor: c.instructor,
            price: c.discount_price || c.price || 0,
        }));
    });
    
    const [paymentMethod, setPaymentMethod] = useState<PaymentMethod | string>('bank');
    const [agreeTerms, setAgreeTerms] = useState(false);

    const isFromCart = !location.state?.courses || location.state.courses.length === 0;

    // CRITICAL: Call ALL hooks at the top, before any conditional returns
    // This ensures hooks are called in the same order every render
    const { billingInfo, errors, updateField, validateForm, loading: profileLoading } = useCheckoutForm(user?.id);
    const { promoCode, setPromoCode, appliedPromo, handleApplyPromo, handleRemovePromo } = usePromoCode();
    const { showQRDialog, setShowQRDialog, isProcessing, handleCheckout, handlePaymentSuccess } = useCheckoutFlow(user?.id);

    const subtotal = cartItems.reduce((sum, item) => sum + (item.price || 0), 0);
    const discount = 0;
    const total = subtotal - discount;

    // Redirect if not logged in
    useEffect(() => {
        if (!user) {
            navigate('/auth');
        }
    }, [user, navigate]);

    const handleRemoveItem = (courseId: number) => {
        setCartItems(items => items.filter(item => item.course_id !== courseId));
        if (isFromCart) {
            removeFromCart(courseId);
        }
        toast.success('Đã xóa khóa học khỏi giỏ hàng');
    };

    const onCheckout = async () => {
        if (!validateForm()) {
            toast.error('Vui lòng điền đầy đủ thông tin');
            return;
        }

        if (!agreeTerms) {
            toast.error('Vui lòng đồng ý với điều khoản sử dụng');
            return;
        }

        const result = await handleCheckout(billingInfo, paymentMethod as any, cartItems);
        
        if (result.success) {
            if (isFromCart) {
                await clearCart();
            }
            toast.success(result.message || 'Thanh toán thành công!');
            navigate('/courses/my');
        } else {
            toast.error(result.message || 'Thanh toán thất bại');
        }
    };

    // Show loading if not authenticated
    if (!user) {
        return (
            <div className="max-w-7xl mx-auto py-12 px-4">
                <div className="flex items-center justify-center">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
                    <span className="ml-3 text-slate-600">Đang chuyển hướng...</span>
                </div>
            </div>
        );
    }

    if (cartItems.length === 0) {
        return (
            <div className="max-w-7xl mx-auto py-12 px-4">
                <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-12 text-center">
                    <div className="text-6xl mb-4">🛒</div>
                    <h2 className="text-2xl font-bold text-secondary mb-2">Giỏ hàng trống</h2>
                    <p className="text-slate-600 mb-6">Bạn chưa có khóa học nào trong giỏ hàng</p>
                    <button
                        onClick={() => navigate('/courses')}
                        className="px-6 py-3 bg-primary text-white rounded-lg hover:bg-primary-hover transition-colors font-semibold"
                    >
                        Khám phá khóa học
                    </button>
                </div>
            </div>
        );
    }

    if (profileLoading) {
        return (
            <div className="max-w-7xl mx-auto py-12 px-4">
                <div className="flex items-center justify-center">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
                    <span className="ml-3 text-slate-600">Đang tải thông tin...</span>
                </div>
            </div>
        );
    }

    return (
        <div className="max-w-7xl mx-auto px-4 py-8">
            <div className="mb-6">
                <h1 className="text-3xl font-bold text-secondary">Thanh toán</h1>
                <p className="text-slate-600 mt-1">Hoàn tất đơn hàng của bạn</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Left Column - Cart & Payment */}
                <div className="lg:col-span-2 space-y-6">
                    {/* Cart Items */}
                    <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
                        <h2 className="text-xl font-bold text-secondary mb-4">
                            Khóa học ({cartItems.length})
                        </h2>
                        <CartItemList items={cartItems} onRemoveItem={handleRemoveItem} />
                    </div>

                    {/* Billing Information */}
                    <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
                        <h2 className="text-xl font-bold text-secondary mb-4">Thông tin thanh toán</h2>
                        <BillingForm
                            billingInfo={billingInfo}
                            errors={errors}
                            onChange={updateField}
                        />
                    </div>

                    {/* Payment Method */}
                    <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
                        <PaymentMethodSelector
                            selectedMethod={paymentMethod}
                            onSelect={setPaymentMethod}
                        />
                    </div>
                </div>

                {/* Right Column - Order Summary */}
                <div>
                    <OrderSummary
                        subtotal={subtotal}
                        discount={discount}
                        total={total}
                        itemCount={cartItems.length}
                        promoCode={promoCode}
                        appliedPromo={appliedPromo}
                        onPromoCodeChange={setPromoCode}
                        onApplyPromo={handleApplyPromo}
                        onRemovePromo={handleRemovePromo}
                        agreeTerms={agreeTerms}
                        onAgreeTermsChange={setAgreeTerms}
                        onCheckout={onCheckout}
                        isProcessing={isProcessing}
                    />
                </div>
            </div>

            {/* QR Payment Dialog */}
            <QRPaymentDialog
                isOpen={showQRDialog}
                onClose={() => setShowQRDialog(false)}
                onSuccess={handlePaymentSuccess}
                amount={total}
            />
        </div>
    );
};

export default StudentCheckout;
