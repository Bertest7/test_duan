import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api';

function Login() {
    const [isLogin, setIsLogin] = useState(true);
    const [formData, setFormData] = useState({ username: '', email: '', password: '' });
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        try {
            if (isLogin) {
                const res = await api.post('/users/login/', {
                    username: formData.username,
                    password: formData.password
                });
                localStorage.setItem('access', res.data.access);
                localStorage.setItem('refresh', res.data.refresh);
                navigate('/');
            } else {
                await api.post('/users/register/', formData);
                setIsLogin(true);
                setError('Đăng ký thành công! Hãy đăng nhập.');
            }
        } catch (err) {
            if (err.response?.status === 401) {
                setError('Sai tên đăng nhập hoặc mật khẩu.');
            } else {
                setError(err.response?.data?.detail || 'Đã xảy ra lỗi. Vui lòng thử lại.');
            }
        } finally {
            setLoading(false);
        }
    };

    const handleLogout = () => {
        localStorage.removeItem('access');
        localStorage.removeItem('refresh');
        setError('Đã đăng xuất thành công.');
    };

    const isLoggedIn = !!localStorage.getItem('access');

    return (
        <div className="max-w-md mx-auto mt-12 bg-white p-8 rounded-3xl shadow-xl border border-gray-100 animate-fade-in-up">
            {isLoggedIn ? (
                /* Logged in state */
                <div className="text-center">
                    <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                        <svg className="w-8 h-8 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                    </div>
                    <h2 className="text-2xl font-extrabold text-gray-900 mb-2">Đã đăng nhập</h2>
                    <p className="text-gray-500 mb-6">Bạn đang đăng nhập vào hệ thống.</p>
                    <div className="space-y-3">
                        <a href="/" className="block w-full bg-indigo-600 text-white py-3 rounded-xl font-bold hover:bg-indigo-700 transition-all text-center">
                            Tiếp tục mua sắm
                        </a>
                        <button
                            onClick={handleLogout}
                            className="w-full bg-gray-100 text-gray-700 py-3 rounded-xl font-medium hover:bg-gray-200 transition-all"
                        >
                            Đăng xuất
                        </button>
                    </div>
                </div>
            ) : (
                /* Login/Register form */
                <>
                    <div className="text-center mb-8">
                        <h2 className="text-3xl font-extrabold text-gray-900 mb-2">
                            {isLogin ? 'Chào mừng trở lại' : 'Tạo tài khoản'}
                        </h2>
                        <p className="text-gray-500">
                            {isLogin ? 'Nhập thông tin để đăng nhập' : 'Đăng ký để bắt đầu mua sắm'}
                        </p>
                    </div>

                    {error && (
                        <div className={`p-4 rounded-xl mb-6 text-sm ${error.includes('thành công') ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-700'}`}>
                            {error}
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="space-y-5">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Tên đăng nhập</label>
                            <input
                                type="text"
                                name="username"
                                required
                                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all"
                                placeholder="Nhập tên đăng nhập"
                                value={formData.username}
                                onChange={handleChange}
                            />
                        </div>

                        {!isLogin && (
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                                <input
                                    type="email"
                                    name="email"
                                    required
                                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all"
                                    placeholder="email@example.com"
                                    value={formData.email}
                                    onChange={handleChange}
                                />
                            </div>
                        )}

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Mật khẩu</label>
                            <input
                                type="password"
                                name="password"
                                required
                                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all"
                                placeholder="••••••••"
                                value={formData.password}
                                onChange={handleChange}
                            />
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full bg-indigo-600 text-white py-3 rounded-xl font-bold hover:bg-indigo-700 transition-all focus:ring-4 focus:ring-indigo-200 disabled:bg-indigo-400 mt-2"
                        >
                            {loading ? 'Đang xử lý...' : (isLogin ? 'Đăng nhập' : 'Đăng ký')}
                        </button>
                    </form>

                    <div className="mt-8 text-center text-sm text-gray-600">
                        {isLogin ? 'Chưa có tài khoản? ' : 'Đã có tài khoản? '}
                        <button
                            onClick={() => { setIsLogin(!isLogin); setError(''); }}
                            className="text-indigo-600 font-bold hover:underline"
                        >
                            {isLogin ? 'Đăng ký ngay' : 'Đăng nhập'}
                        </button>
                    </div>
                </>
            )}
        </div>
    );
}

export default Login;
