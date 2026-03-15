import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useCart } from '../../context/CartContext';

function Navbar() {
    const [mobileOpen, setMobileOpen] = useState(false);
    const { totalItems } = useCart();
    const location = useLocation();

    const isActive = (path) => location.pathname === path;

    return (
        <header className="bg-white/80 backdrop-blur-md shadow-sm border-b border-gray-100 fixed w-full top-0 z-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-16">
                    {/* Logo */}
                    <Link to="/" className="text-2xl font-black tracking-tighter text-indigo-600 shrink-0">
                        E-Shop<span className="text-pink-500">.</span>
                    </Link>

                    {/* Desktop Nav */}
                    <nav className="hidden md:flex items-center space-x-8 text-sm font-medium">
                        <Link
                            to="/"
                            className={`transition-colors ${isActive('/') ? 'text-indigo-600' : 'text-gray-600 hover:text-indigo-600'}`}
                        >
                            Trang chủ
                        </Link>
                        <Link
                            to="/cart"
                            className={`relative transition-colors ${isActive('/cart') ? 'text-indigo-600' : 'text-gray-600 hover:text-indigo-600'}`}
                        >
                            Giỏ hàng
                            {totalItems > 0 && (
                                <span className="absolute -top-2 -right-5 bg-pink-500 text-white text-xs w-5 h-5 flex items-center justify-center rounded-full font-bold">
                                    {totalItems}
                                </span>
                            )}
                        </Link>
                        <Link
                            to="/login"
                            className="bg-indigo-600 text-white px-5 py-2 rounded-full hover:bg-indigo-700 transition-all shadow-md shadow-indigo-200 hover:shadow-lg hover:shadow-indigo-300"
                        >
                            Đăng nhập
                        </Link>
                    </nav>

                    {/* Mobile: Cart badge + Hamburger */}
                    <div className="flex items-center space-x-4 md:hidden">
                        <Link to="/cart" className="relative text-gray-600">
                            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                            </svg>
                            {totalItems > 0 && (
                                <span className="absolute -top-1 -right-1 bg-pink-500 text-white text-xs w-4 h-4 flex items-center justify-center rounded-full font-bold text-[10px]">
                                    {totalItems}
                                </span>
                            )}
                        </Link>
                        <button
                            onClick={() => setMobileOpen(!mobileOpen)}
                            className="text-gray-600 hover:text-gray-900 focus:outline-none"
                            aria-label="Toggle menu"
                        >
                            {mobileOpen ? (
                                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                </svg>
                            ) : (
                                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                                </svg>
                            )}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu */}
            {mobileOpen && (
                <div className="md:hidden border-t border-gray-100 bg-white animate-fade-in-up">
                    <div className="px-4 py-3 space-y-2">
                        <Link
                            to="/"
                            onClick={() => setMobileOpen(false)}
                            className="block px-3 py-2 rounded-lg text-gray-700 hover:bg-indigo-50 hover:text-indigo-600 font-medium"
                        >
                            Trang chủ
                        </Link>
                        <Link
                            to="/cart"
                            onClick={() => setMobileOpen(false)}
                            className="block px-3 py-2 rounded-lg text-gray-700 hover:bg-indigo-50 hover:text-indigo-600 font-medium"
                        >
                            Giỏ hàng {totalItems > 0 && `(${totalItems})`}
                        </Link>
                        <Link
                            to="/login"
                            onClick={() => setMobileOpen(false)}
                            className="block px-3 py-2 rounded-lg bg-indigo-600 text-white text-center font-medium hover:bg-indigo-700"
                        >
                            Đăng nhập
                        </Link>
                    </div>
                </div>
            )}
        </header>
    );
}

export default Navbar;
