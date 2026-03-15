import React, { useState } from 'react';
import { useCart } from '../../context/CartContext';

function ProductCard({ product }) {
    const { addToCart } = useCart();
    const [imgError, setImgError] = useState(false);
    const [added, setAdded] = useState(false);

    const handleAdd = () => {
        addToCart({
            id: product.id,
            name: product.name,
            price: Number(product.price),
            image: product.image,
            category_name: product.category_name,
        });
        setAdded(true);
        setTimeout(() => setAdded(false), 1200);
    };

    const formatPrice = (price) => {
        return Number(price).toLocaleString('vi-VN') + '₫';
    };

    return (
        <div className="bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 overflow-hidden group flex flex-col">
            {/* Image */}
            <div className="h-52 bg-gray-100 relative overflow-hidden">
                {!imgError && product.image ? (
                    <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        onError={() => setImgError(true)}
                        loading="lazy"
                    />
                ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-indigo-50 to-purple-50 text-indigo-300">
                        <svg className="w-12 h-12 mb-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                        </svg>
                        <span className="text-xs font-medium">Không tải được ảnh</span>
                    </div>
                )}
                <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full shadow-sm">
                    <span className="text-sm font-bold text-gray-800">{formatPrice(product.price)}</span>
                </div>
            </div>

            {/* Info */}
            <div className="p-5 flex flex-col flex-grow">
                <p className="text-xs font-semibold text-indigo-600 mb-1 uppercase tracking-wider">
                    {product.category_name || 'General'}
                </p>
                <h3 className="text-base font-bold text-gray-900 mb-2 line-clamp-2" title={product.name}>
                    {product.name}
                </h3>
                <p className="text-gray-500 text-sm mb-4 line-clamp-2 flex-grow">
                    {product.description || 'Chưa có mô tả.'}
                </p>
                <button
                    onClick={handleAdd}
                    disabled={added}
                    className={`w-full py-2.5 rounded-xl font-medium transition-all flex justify-center items-center gap-2 ${
                        added
                            ? 'bg-green-500 text-white'
                            : 'bg-gray-900 text-white hover:bg-indigo-600'
                    }`}
                >
                    {added ? (
                        <>
                            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                            </svg>
                            Đã thêm!
                        </>
                    ) : (
                        <>
                            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                            </svg>
                            Thêm vào giỏ
                        </>
                    )}
                </button>
            </div>
        </div>
    );
}

export default ProductCard;
