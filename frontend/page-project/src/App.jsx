
import './App.css';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

import "react-toastify/dist/ReactToastify.css";
import { ToastContainer } from "react-toastify";

import Register from './pages/auth/register';
import Login from './pages/auth/login';
import Home from './pages/home';
import VerifyEmail from "./pages/auth/verifyEmail";
import ForgotPassword from "./pages/auth/forgotPassword";
import ResetPassword from "./pages/auth/resetPassword";
import Products from "./pages/Products";
import Profile from "./pages/profile";
import AdminDashboard from "./pages/adminDashboard";
import PaymentSuccess from "./pages/PaymentSuccess";
import MyOrders from "./pages/MyOrders";
import Wishlist from "./pages/wishlist";
import Cart from "./pages/cart";
import FAQ from './pages/admin/user/FAQ';
import Policy from './pages/Policy';
import AddCoupon from "./pages/admin/admincoupon/addcoupon";
import UserCoupons from "./pages/admin/user/UserCoupons";
import NotFound from "./pages/NotFound";
import NetworkStatus from "./components/common/NetworkStatus";
import Checkout from "./pages/checkout";
import AdminCombos from "./pages/admin/admincombo/AdminCombos";
import Combos from "./pages/Combos";
import ProductDetails from "./pages/ProductDetails";


import ProtectedRoute from "./ProtectedRoute";

function App() {
    return (
        <BrowserRouter>
            <ToastContainer
                position="top-right"
                autoClose={3000}
            />

            <Routes>
                {/* Public Routes */}
                <Route path="/" element={<Home />} />
                <Route path="/home" element={<Home />} />
                <Route path="/register" element={<Register />} />
                <Route path="/login" element={<Login />} />
                <Route path="/verify-email" element={<VerifyEmail />} />
                <Route path="/forgot-password" element={<ForgotPassword />} />
                <Route path="/reset-password/:token" element={<ResetPassword />} />
                <Route path="/products" element={<Products />} />
                <Route path="/combos" element={<Combos />} />
                <Route path="/cart" element={<Cart />} />
                <Route path="/payment-success" element={<PaymentSuccess />} />
                <Route path="/coupons" element={<UserCoupons />} />
                <Route path="/faq" element={<FAQ />} />
                <Route path="/policies/:type" element={<Policy />} />
               <Route path="/product/:id" element={<ProductDetails />} />

                {/* Login Required */}
                <Route element={<ProtectedRoute />}>
                    <Route path="/profile" element={<Profile />} />
                    <Route path="/wishlist" element={<Wishlist />} />
                    <Route path="/checkout" element={<Checkout />} />
                    <Route path="/my-orders" element={<MyOrders />} />
                </Route>

                {/* Admin Only */}
           
{/* Admin Only */}
<Route element={<ProtectedRoute adminOnly={true} />}>
    <Route path="/admin-dashboard" element={<AdminDashboard />} />
    <Route path="/admin/add-coupon" element={<AddCoupon />} />
     <Route path="/admin/add-combo" element={<AdminCombos />} />
</Route>

            </Routes>

            <NetworkStatus />
        </BrowserRouter>
    );
}

export default App;
