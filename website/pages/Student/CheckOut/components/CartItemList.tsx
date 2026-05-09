import React from 'react';
import { Trash2 } from 'lucide-react';
import { getStorageUrl } from '../../../../utils/storageUrl';

interface CartItem {
    id: number;
    course_id: number;
    title: string;
    price: number;
    thumbnail?: string;
    instructor?: string;
}

interface CartItemListProps {
    items: CartItem[];
    onRemoveItem: (courseId: number) => void;
}

export const CartItemList: React.FC<CartItemListProps> = ({ items, onRemoveItem }) => {
    const formatCurrency = (amount: number) => {
        return new Intl.NumberFormat('vi-VN', {
            style: 'currency',
            currency: 'VND'
        }).format(amount);
    };

    return (
        <div className="space-y-4">
            {items.map((item) => (
                <div key={item.id} className="flex gap-4 pb-4 border-b border-slate-100 last:border-0 last:pb-0">
                    <img
                        src={getStorageUrl(item.thumbnail) || '/placeholder-course.svg'}
                        alt={item.title}
                        className="w-32 h-20 object-cover rounded-lg"
                        onError={(e) => {
                            (e.target as HTMLImageElement).src = '/placeholder-course.svg';
                        }}
                    />
                    <div className="flex-1">
                        <h3 className="font-semibold text-slate-900 line-clamp-2 mb-1">{item.title}</h3>
                        {item.instructor && (
                            <p className="text-sm text-slate-600 mb-2">
                                Giảng viên: {item.instructor}
                            </p>
                        )}
                        <div className="flex items-center gap-2">
                            {item.price === 0 ? (
                                <span className="text-lg font-bold text-green-600">Miễn phí</span>
                            ) : (
                                <span className="text-lg font-bold text-primary">{formatCurrency(item.price)}</span>
                            )}
                        </div>
                    </div>
                    <button
                        onClick={() => onRemoveItem(item.course_id)}
                        className="text-red-500 hover:text-red-700 p-2 h-fit"
                        title="Xóa khỏi giỏ hàng"
                    >
                        <Trash2 className="w-5 h-5" />
                    </button>
                </div>
            ))}
        </div>
    );
};
