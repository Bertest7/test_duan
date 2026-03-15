import axios from 'axios';

const api = axios.create({
    baseURL: 'http://127.0.0.1:8000/api/',
});

// Request interceptor — gắn JWT token nếu có
api.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem('access');
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => Promise.reject(error)
);

// Response interceptor — xử lý token hết hạn
api.interceptors.response.use(
    (response) => response,
    async (error) => {
        const originalRequest = error.config;

        // Nếu 401 và chưa retry, thử refresh token
        if (error.response?.status === 401 && !originalRequest._retry) {
            originalRequest._retry = true;

            const refreshToken = localStorage.getItem('refresh');
            if (refreshToken) {
                try {
                    const res = await axios.post('http://127.0.0.1:8000/api/users/token/refresh/', {
                        refresh: refreshToken
                    });
                    localStorage.setItem('access', res.data.access);
                    originalRequest.headers.Authorization = `Bearer ${res.data.access}`;
                    return api(originalRequest);
                } catch (refreshError) {
                    // Refresh token cũng hết hạn → xóa hết, về anonymous
                    localStorage.removeItem('access');
                    localStorage.removeItem('refresh');
                }
            } else {
                // Không có refresh token → xóa access token lỗi
                localStorage.removeItem('access');
            }
        }

        return Promise.reject(error);
    }
);

export default api;
