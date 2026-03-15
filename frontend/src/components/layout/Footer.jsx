import React from 'react';

function Footer() {
    return (
        <footer className="bg-gray-900 text-gray-400 mt-auto">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {/* Brand */}
                    <div>
                        <h3 className="text-2xl font-black tracking-tighter text-white mb-3">
                            E-Shop<span className="text-pink-500">.</span>
                        </h3>
                        <p className="text-sm leading-relaxed">
                            Cửa hàng công nghệ trực tuyến hàng đầu Việt Nam. Sản phẩm chính hãng, giá tốt nhất.
                        </p>
                    </div>

                    {/* Links */}
                    <div>
                        <h4 className="text-white font-semibold mb-3">Liên kết</h4>
                        <ul className="space-y-2 text-sm">
                            <li><a href="/" className="hover:text-white transition-colors">Trang chủ</a></li>
                            <li><a href="/cart" className="hover:text-white transition-colors">Giỏ hàng</a></li>
                            <li><a href="/login" className="hover:text-white transition-colors">Đăng nhập</a></li>
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <h4 className="text-white font-semibold mb-3">Liên hệ</h4>
                        <ul className="space-y-2 text-sm">
                            <li>📧 support@eshop.vn</li>
                            <li>📞 1900-1234</li>
                            <li>📍 TP. Hồ Chí Minh, Việt Nam</li>
                        </ul>
                    </div>
                </div>

                <div className="border-t border-gray-800 mt-8 pt-6 text-center text-sm">
                    <p>&copy; 2026 E-Shop. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
}

export default Footer;
