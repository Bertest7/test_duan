import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { CartProvider } from './context/CartContext';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import AIChatWidget from './components/chat/AIChatWidget';
import Home from './pages/Home';
import Cart from './pages/Cart';
import Login from './pages/Login';

function App() {
    return (
        <CartProvider>
            <Router>
                <div className="min-h-screen flex flex-col">
                    <Navbar />

                    <main className="flex-grow pt-20 pb-8">
                        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                            <Routes>
                                <Route path="/" element={<Home />} />
                                <Route path="/cart" element={<Cart />} />
                                <Route path="/login" element={<Login />} />
                            </Routes>
                        </div>
                    </main>

                    <Footer />
                    <AIChatWidget />
                </div>
            </Router>
        </CartProvider>
    );
}

export default App;
