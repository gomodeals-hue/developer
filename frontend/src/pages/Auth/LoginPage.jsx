import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Mail, Lock, ArrowRight, ArrowLeft, Eye, EyeOff, ShieldCheck, UserCheck } from 'lucide-react';
import { motion } from 'framer-motion';
import { useAuth } from '../../context/AuthContext';
import { useShop } from '../../context/ShopContext';
import * as authService from '../../services/authService';
import gmdLogo from '../../assets/GMD_Logo.png';

const LoginPage = () => {
    const { login } = useAuth();
    const { t } = useShop();
    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);
    const [requiresOtp, setRequiresOtp] = useState(false);
    const [otp, setOtp] = useState('');
    const [otpTimer, setOtpTimer] = useState(0);
    const [formData, setFormData] = useState({
        email: '',
        password: ''
    });
    const [errors, setErrors] = useState({});
    const navigate = useNavigate();
    const location = useLocation();

    const targetRedirect = location.state?.from || '/profile';

    const validate = () => {
        let newErrors = {};
        if (!formData.email) {
            newErrors.email = t('email_required') || 'Email is required';
        } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
            newErrors.email = t('email_invalid') || 'Please enter a valid email';
        }

        if (!formData.password) {
            newErrors.password = t('password_required') || 'Password is required';
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (requiresOtp) {
            if (!otp || otp.length !== 6) {
                setErrors({ submit: 'Please enter a valid 6-digit verification code' });
                return;
            }

            setLoading(true);
            setErrors({});
            try {
                const response = await authService.login(formData.email, formData.password, otp);
                const userData = response.data || response.user;
                login(userData);
                const isUserAdmin = userData?.role === 'admin' || userData?.role === 'super_admin';
                navigate(isUserAdmin ? '/admin' : targetRedirect, { replace: true });
            } catch (err) {
                console.error("LOGIN OTP VERIFY ERROR:", err);
                const errorMsg = err.response?.data?.message || err.data?.message || err.message || 'Failed to verify verification code';
                setErrors({ submit: errorMsg });
            } finally {
                setLoading(false);
            }
            return;
        }

        if (validate()) {
            setLoading(true);
            setErrors({});
            try {
                const response = await authService.login(formData.email, formData.password);
                if (response.requiresOtp) {
                    setRequiresOtp(true);
                    setOtpTimer(600);
                } else {
                    const userData = response.data || response.user;
                    login(userData);
                    const isUserAdmin = userData?.role === 'admin' || userData?.role === 'super_admin';
                    navigate(isUserAdmin ? '/admin' : targetRedirect, { replace: true });
                }
            } catch (err) {
                console.error("LOGIN ERROR:", err);
                const errorMsg = err.response?.data?.message || err.data?.message || err.message || t('login_failed_desc') || 'Invalid email or password';
                setErrors({
                    submit: errorMsg,
                    isBlocked: err.response?.status === 403 || err.status === 403
                });
            } finally {
                setLoading(false);
            }
        }
    };

    const handleFillDemo = (role) => {
        if (role === 'customer') {
            setFormData({
                email: 'customer@gomodeals.com',
                password: 'Customer@123'
            });
        } else if (role === 'admin') {
            setFormData({
                email: 'admin@gomodeals.com',
                password: 'Admin@123'
            });
        }
        setErrors({});
    };

    const formatTime = (seconds) => {
        const m = Math.floor(seconds / 60);
        const s = seconds % 60;
        return `${m}:${s < 10 ? '0' : ''}${s}`;
    };

    return (
        <div className="min-h-screen grid grid-cols-1 lg:grid-cols-2 bg-white">
            {/* LEFT PANEL: Clean Editorial Form */}
            <div className="flex flex-col justify-between p-5 sm:p-10 lg:p-14 bg-white">
                {/* Top Navigation Bar */}
                <div className="flex items-center justify-between">
                    <Link
                        to="/"
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-stone-500 hover:text-stone-950 transition-colors py-1.5"
                    >
                        <ArrowLeft size={14} />
                        <span>{t("back_to_home", "Back")}</span>
                    </Link>
                    <Link to="/" className="focus:outline-none">
                        <img src={gmdLogo} alt="GoMo Deals" className="h-9 sm:h-10 w-auto object-contain" />
                    </Link>
                    <div className="w-12" />
                </div>

                {/* Form Container */}
                <div className="max-w-md w-full mx-auto my-auto py-8 sm:py-10">
                    <motion.div
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.4 }}
                        className="mb-7"
                    >
                        <h1 className="font-serif text-3xl sm:text-4xl text-stone-950 font-normal tracking-tight mb-2">
                            {t("sign_in") || "Login"}
                        </h1>
                        <p className="text-xs sm:text-sm text-stone-500 font-medium">
                            {t("sign_in_desc") || "Access your orders, wishlist & exclusive member privileges"}
                        </p>
                    </motion.div>

                    {/* Quick 1-Click Helper for Staff / Evaluation */}
                    <div className="mb-6 p-3 bg-[#faf6f0] border border-stone-200/80 rounded-xl">
                        <div className="flex items-center justify-between mb-2">
                            <span className="text-[11px] font-bold text-stone-700">
                                Quick Fill Credentials
                            </span>
                            <span className="text-[10px] text-[#f76e28] font-bold uppercase tracking-wider">1-Click</span>
                        </div>
                        <div className="grid grid-cols-2 gap-2">
                            <button
                                type="button"
                                onClick={() => handleFillDemo('customer')}
                                className="flex items-center justify-center gap-1.5 py-2 px-2.5 bg-white border border-stone-200 hover:border-[#f76e28] rounded-lg text-stone-800 text-[11px] font-bold transition-all shadow-2xs hover:bg-orange-50/50 cursor-pointer"
                            >
                                <UserCheck size={13} className="text-[#f76e28]" />
                                <span>Member Account</span>
                            </button>
                            <button
                                type="button"
                                onClick={() => handleFillDemo('admin')}
                                className="flex items-center justify-center gap-1.5 py-2 px-2.5 bg-white border border-stone-200 hover:border-[#f76e28] rounded-lg text-stone-800 text-[11px] font-bold transition-all shadow-2xs hover:bg-orange-50/50 cursor-pointer"
                            >
                                <ShieldCheck size={13} className="text-stone-700" />
                                <span>Store Admin</span>
                            </button>
                        </div>
                    </div>

                    <motion.form
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.4, delay: 0.08 }}
                        onSubmit={handleSubmit}
                        className="space-y-4"
                    >
                        {errors.submit && (
                            <div className="p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-left">
                                <span className="text-[10px] font-bold uppercase tracking-wider text-rose-700 block mb-0.5">
                                    {t("security_alert") || "Authentication Notice"}
                                </span>
                                <p className="text-xs font-medium text-rose-900 leading-snug">
                                    {errors.submit}
                                </p>
                            </div>
                        )}

                        {!requiresOtp ? (
                            <>
                                <div>
                                    <label className="text-xs font-semibold text-stone-700 block mb-1.5">
                                        {t("email_address") || "Email"}
                                    </label>
                                    <div className="relative">
                                        <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 text-stone-400" size={16} />
                                        <input
                                            type="email"
                                            required
                                            value={formData.email}
                                            onChange={(e) => {
                                                setFormData({ ...formData, email: e.target.value });
                                                if (errors.email) setErrors({ ...errors, email: '' });
                                            }}
                                            placeholder="customer@gomodeals.com"
                                            className={`w-full h-12 pl-10 pr-4 rounded-xl bg-stone-50 border ${errors.email ? 'border-red-500' : 'border-stone-200'} focus:border-[#f76e28] focus:bg-white outline-none transition-all text-sm text-stone-900 placeholder:text-stone-400`}
                                        />
                                    </div>
                                    {errors.email && <p className="text-[11px] text-red-600 font-semibold mt-1">{errors.email}</p>}
                                </div>

                                <div>
                                    <div className="flex justify-between items-center mb-1.5">
                                        <label className="text-xs font-semibold text-stone-700">
                                            {t("password") || "Password"}
                                        </label>
                                        <Link to="/forgot-password" className="text-xs font-semibold text-[#f76e28] hover:text-[#de5713] transition-colors">
                                            {t("forgot_password") || "Forgot Password?"}
                                        </Link>
                                    </div>
                                    <div className="relative">
                                        <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 text-stone-400" size={16} />
                                        <input
                                            type={showPassword ? "text" : "password"}
                                            required
                                            value={formData.password}
                                            onChange={(e) => {
                                                setFormData({ ...formData, password: e.target.value });
                                                if (errors.password) setErrors({ ...errors, password: '' });
                                            }}
                                            placeholder="••••••••"
                                            className={`w-full h-12 pl-10 pr-11 rounded-xl bg-stone-50 border ${errors.password ? 'border-red-500' : 'border-stone-200'} focus:border-[#f76e28] focus:bg-white outline-none transition-all text-sm text-stone-900 placeholder:text-stone-400`}
                                        />
                                        <button
                                            type="button"
                                            onClick={() => setShowPassword(!showPassword)}
                                            className="absolute right-3.5 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-800 transition-colors cursor-pointer"
                                            aria-label={showPassword ? "Hide password" : "Show password"}
                                        >
                                            {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                                        </button>
                                    </div>
                                    {errors.password && <p className="text-[11px] text-red-600 font-semibold mt-1">{errors.password}</p>}
                                </div>
                            </>
                        ) : (
                            <div className="space-y-2">
                                <label className="text-xs font-semibold text-stone-700 block">Enter Verification Code</label>
                                <p className="text-xs text-stone-500 mb-2">A 6-digit code has been sent to {formData.email}</p>
                                <div className="relative">
                                    <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 text-stone-400" size={16} />
                                    <input
                                        type="text"
                                        required
                                        value={otp}
                                        onChange={(e) => {
                                            setOtp(e.target.value.replace(/\D/g, '').slice(0, 6));
                                            if (errors.submit) setErrors({});
                                        }}
                                        placeholder="000000"
                                        className={`w-full h-12 pl-10 pr-4 rounded-xl bg-stone-50 border ${errors.submit ? 'border-red-500' : 'border-stone-200'} focus:border-[#f76e28] focus:bg-white outline-none transition-all text-base tracking-[0.5em] text-center font-bold text-stone-900`}
                                    />
                                </div>
                                <div className="flex justify-between items-center pt-1">
                                    <span className="text-xs text-stone-500">
                                        {otpTimer > 0 ? `Expires in ${formatTime(otpTimer)}` : 'Expired'}
                                    </span>
                                    <button
                                        type="button"
                                        onClick={() => { setRequiresOtp(false); setOtp(''); }}
                                        className="text-xs text-[#f76e28] font-bold hover:underline cursor-pointer"
                                    >
                                        Change Email
                                    </button>
                                </div>
                            </div>
                        )}

                        <button
                            type="submit"
                            disabled={loading}
                            className={`w-full h-12 mt-2 rounded-xl bg-stone-950 hover:bg-[#f76e28] text-white text-sm font-bold transition-all duration-200 shadow-sm flex items-center justify-center gap-2 group cursor-pointer ${loading ? 'opacity-70 cursor-not-allowed' : ''}`}
                        >
                            <span>
                                {loading
                                    ? (requiresOtp ? 'Verifying...' : (t("signing_in") || 'Signing In...'))
                                    : (requiresOtp ? 'Verify Code' : (t("sign_in") || 'Login'))}
                            </span>
                            {!loading && <ArrowRight size={15} className="group-hover:translate-x-0.5 transition-transform" />}
                        </button>
                    </motion.form>

                    <div className="mt-7 text-center">
                        <p className="text-xs sm:text-sm text-stone-500 font-medium">
                            {t("no_account") || "Doesn't have an account?"}{' '}
                            <Link to="/register" className="text-stone-950 font-bold hover:text-[#f76e28] underline underline-offset-4 transition-colors">
                                {t("create_one") || "Sign Up"}
                            </Link>
                        </p>
                    </div>
                </div>

                {/* Bottom subtle copyright on mobile */}
                <div className="text-center lg:text-left text-[11px] text-stone-400 font-medium">
                    &copy; {new Date().getFullYear()} GoMo Deals. All rights reserved.
                </div>
            </div>

            {/* RIGHT PANEL: Full-Bleed Editorial Visual (Reference 2 Inspired) */}
            <div className="hidden lg:flex relative overflow-hidden bg-[#c2410c] text-white flex-col justify-between p-12">
                <img
                    src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=1200&auto=format&fit=crop&q=85"
                    alt="GoMo Deals Curated Fashion"
                    className="absolute inset-0 w-full h-full object-cover object-center mix-blend-multiply opacity-85"
                />
                <div className="absolute inset-0 bg-gradient-to-br from-[#f76e28]/60 via-[#b84209]/50 to-stone-950/75" />

                {/* Top Metadata */}
                <div className="relative z-10 flex items-center justify-between text-xs font-semibold tracking-wider uppercase text-white/90 border-b border-white/20 pb-4">
                    <span>GoMo Deals</span>
                    <span>Curated Commerce</span>
                </div>

                {/* Editorial Statement */}
                <div className="relative z-10 max-w-md my-auto">
                    <p className="text-2xl xl:text-3xl font-normal leading-snug tracking-tight text-white">
                        We bring verified artisan creations, modern fashion, and everyday essentials into one trusted marketplace.
                    </p>
                </div>

                {/* Bottom Metadata */}
                <div className="relative z-10 flex items-center justify-between text-xs font-medium text-white/80 border-t border-white/20 pt-4">
                    <span>Verified Sellers &amp; Express Delivery</span>
                    <span>Est. 2026</span>
                </div>
            </div>
        </div>
    );
};

export default LoginPage;
