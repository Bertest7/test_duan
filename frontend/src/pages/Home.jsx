import React, { useState, useEffect } from 'react';
import api from '../api';
import ProductCard from '../components/product/ProductCard';

function Home() {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                const response = await api.get('/products/');
                // Handle both paginated ({results: [...]}) and non-paginated ([...]) responses
                const data = response.data.results || response.data;
                setProducts(Array.isArray(data) ? data : []);
            } catch (error) {
                console.error("Error fetching products:", error);
            } finally {
                setLoading(false);
            }
        };
        fetchProducts();
    }, []);

    if (loading) {
        return (
            <div className="flex justify-center items-center h-64">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
            </div>
        );
    }

    return (
        <div className="animate-fade-in-up">
            {/* Hero */}
            <div className="text-center py-16 bg-gradient-to-r from-indigo-50 to-purple-50 rounded-3xl mt-4 mb-12 shadow-sm border border-indigo-100">
                <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 tracking-tight mb-4">
                    Chào mừng đến <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-pink-500">E-Shop</span>
                </h1>
                <p className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto px-4">
                    Khám phá sản phẩm công nghệ tuyệt vời, giá tốt nhất dành cho bạn.
                </p>
            </div>

            {/* Products Header */}
            <div className="flex justify-between items-end mb-8">
                <h2 className="text-2xl md:text-3xl font-bold text-gray-800">Sản phẩm mới nhất</h2>
                <span className="text-indigo-600 font-medium hover:text-indigo-800 cursor-pointer text-sm">
                    Xem tất cả &rarr;
                </span>
            </div>

            {/* Product Grid */}
            {products.length === 0 ? (
                <div className="text-center py-12 bg-gray-50 rounded-2xl border border-dashed border-gray-300">
                    <p className="text-gray-500 text-lg">Chưa có sản phẩm nào.</p>
                </div>
            ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {products.map(product => (
                        <ProductCard key={product.id} product={product} />
                    ))}
                </div>
            )}
        </div>
    );
}

export default Home;
