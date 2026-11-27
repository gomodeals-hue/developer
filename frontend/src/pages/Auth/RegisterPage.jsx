import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, Lock, User, Phone, Calendar, ArrowRight, ArrowLeft, Eye, EyeOff } from 'lucide-react';
import { motion } from 'framer-motion';
import { useShop } from '../../context/ShopContext';
import { useAuth } from '../../context/AuthContext';
import * as authService from '../../services/authService';
import gmdLogo from '../../assets/GMD_Logo.png';

const RegisterPage = () => {
    const { t } = useShop();
    const { login } = useAuth();
    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);
    const [formData, setFormData] = useState({
        fullName: '',
        email: '',
        phone: '',
        dateOfBirth: '',
        gender: '',
        password: '',
        confirmPassword: ''
    });
    const [errors, setErrors] = useState({});
    const navigate = useNavigate();

    const validate = () => {
        let newErrors = {};
        if (!formData.fullName.trim()) {
            newErrors.fullName = t('full_name_required') || 'Full Name is required';
        }

        if (!formData.email) {
            newErrors.email = t('email_required') || 'Email address is required';
        } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
            newErrors.email = t('email_invalid') || 'Please enter a valid email address';
        }

        if (!formData.phone) {
            newErrors.phone = t('phone_required') || 'Phone number is required';
        } else if (!/^\+?[\d\s-]{10,}$/.test(formData.phone)) {
            newErrors.phone = t('phone_invalid') || 'Enter a valid phone number (min 10 digits)';
        }

        if (!formData.password) {
            newErrors.password = t('password_required') || 'Password is required';
        } else if (formData.password.length < 8) {
            newErrors.password = 'Password must contain at least 8 characters';
        }

        if (formData.password !== formData.confirmPassword) {
            newErrors.confirmPassword = t('passwords_dont_match') || 'Passwords do not match';
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (validate()) {
            setLoading(true);
            setErrors({});
            try {
                const response = await authService.customerRegister({
                    full_name: formData.fullName,
                    email: formData.email,
                    phone: formData.phone,
                    date_of_birth: formData.dateOfBirth,
                    gender: formData.gender,
                    password: formData.password
                });

                if (response.success) {
                    const userData = response.data || response.user;
                    login(userData);
                    navigate('/profile', { replace: true });
                }
            } catch (err) {
                console.error("REGISTER ERROR:", err);
                setErrors({
                    submit: err.response?.data?.message || 'Registration failed. Please check your information.'
                });
            } finally {
                setLoading(false);
            }
        }
    };

    return (
        <div className="min-h-screen grid grid-cols-1 lg:grid-cols-2 bg-white">
            {/* LEFT PANEL: Clean Editorial Registration Form */}
            <div className="flex flex-col justify-between p-5 sm:p-10 lg:p-12 bg-white">
                {/* Top Bar */}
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
                <div className="max-w-lg w-full mx-auto my-auto py-6 sm:py-8">
                    <motion.div
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.4 }}
                        className="mb-6"
                    >
                        <h1 className="font-serif text-3xl sm:text-4xl text-stone-950 font-normal tracking-tight mb-1.5">
                            Create Account
                        </h1>
                        <p className="text-xs sm:text-sm text-stone-500 font-medium">
                            Join GoMo Deals &amp; unlock exclusive member privileges
                        </p>
                    </motion.div>

                    {errors.submit && (
                        <div className="p-3.5 mb-5 rounded-xl bg-rose-50 border border-rose-200 text-rose-800">
                            <p className="text-xs font-medium text-rose-900 leading-snug">
                                {errors.submit}
                            </p>
                        </div>
                    )}

                    <motion.form
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.4, delay: 0.08 }}
                        onSubmit={handleSubmit}
                        className="space-y-4"
                    >
                        {/* Full Name */}
                        <div>
                            <label className="text-xs font-semibold text-stone-700 block mb-1.5">Full Name *</label>
                            <div className="relative">
                                <User className="absolute left-3.5 top-1/2 -translate-y-1/2 text-stone-400" size={16} />
                                <input
                                    type="text"
                                    required
                                    value={formData.fullName}
                                    onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                                    placeholder="Alexander Hamilton"
                                    className={`w-full h-11 pl-10 pr-4 rounded-xl bg-stone-50 border ${errors.fullName ? 'border-red-500' : 'border-stone-200'} focus:border-[#f76e28] focus:bg-white outline-none transition-all text-sm text-stone-900 placeholder:text-stone-400`}
                                />
                            </div>
                            {errors.fullName && <p className="text-[11px] text-red-600 font-semibold mt-1">{errors.fullName}</p>}
                        </div>

                        {/* Email & Phone */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                            <div>
                                <label className="text-xs font-semibold text-stone-700 block mb-1.5">Email Address *</label>
                                <div className="relative">
                                    <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 text-stone-400" size={16} />
                                    <input
                                        type="email"
                                        required
                                        value={formData.email}
                                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                        placeholder="alex@example.com"
                                        className={`w-full h-11 pl-10 pr-4 rounded-xl bg-stone-50 border ${errors.email ? 'border-red-500' : 'border-stone-200'} focus:border-[#f76e28] focus:bg-white outline-none transition-all text-sm text-stone-900 placeholder:text-stone-400`}
                                    />
                                </div>
                                {errors.email && <p className="text-[11px] text-red-600 font-semibold mt-1">{errors.email}</p>}
                            </div>

                            <div>
                                <label className="text-xs font-semibold text-stone-700 block mb-1.5">Phone Number *</label>
                                <div className="relative">
                                    <Phone className="absolute left-3.5 top-1/2 -translate-y-1/2 text-stone-400" size={16} />
                                    <input
                                        type="tel"
                                        required
                                        value={formData.phone}
                                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                                        placeholder="+91 98765 43210"
                                        className={`w-full h-11 pl-10 pr-4 rounded-xl bg-stone-50 border ${errors.phone ? 'border-red-500' : 'border-stone-200'} focus:border-[#f76e28] focus:bg-white outline-none transition-all text-sm text-stone-900 placeholder:text-stone-400`}
                                    />
                                </div>
                                {errors.phone && <p className="text-[11px] text-red-600 font-semibold mt-1">{errors.phone}</p>}
                            </div>
                        </div>

                        {/* DOB & Gender */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                            <div>
                                <label className="text-xs font-semibold text-stone-700 block mb-1.5">Date of Birth</label>
                                <div className="relative">
                                    <Calendar className="absolute left-3.5 top-1/2 -translate-y-1/2 text-stone-400" size={16} />
                                    <input
                                        type="date"
                                        value={formData.dateOfBirth}
                                        onChange={(e) => setFormData({ ...formData, dateOfBirth: e.target.value })}
                                        className="w-full h-11 pl-10 pr-4 rounded-xl bg-stone-50 border border-stone-200 focus:border-[#f76e28] focus:bg-white outline-none transition-all text-sm text-stone-900"
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="text-xs font-semibold text-stone-700 block mb-1.5">Gender</label>
                                <select
                                    value={formData.gender}
                                    onChange={(e) => setFormData({ ...formData, gender: e.target.value })}
                                    className="w-full h-11 px-3.5 rounded-xl bg-stone-50 border border-stone-200 focus:border-[#f76e28] focus:bg-white outline-none transition-all text-sm text-stone-900"
                                >
                                    <option value="">Select Gender</option>
                                    <option value="male">Male</option>
                                    <option value="female">Female</option>
                                    <option value="other">Prefer not to say</option>
                                </select>
                            </div>
                        </div>

                        {/* Password & Confirm */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                            <div>
                                <label className="text-xs font-semibold text-stone-700 block mb-1.5">Password *</label>
                                <div className="relative">
                                    <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 text-stone-400" size={16} />
                                    <input
                                        type={showPassword ? "text" : "password"}
                                        required
                                        value={formData.password}
                                        onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                                        placeholder="Min. 8 chars"
                                        className={`w-full h-11 pl-10 pr-10 rounded-xl bg-stone-50 border ${errors.password ? 'border-red-500' : 'border-stone-200'} focus:border-[#f76e28] focus:bg-white outline-none transition-all text-sm text-stone-900 placeholder:text-stone-400`}
                                    />
                                    <button
                                        type="button"
                                        onClick={() => setShowPassword(!showPassword)}
                                        className="absolute right-3 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-800 cursor-pointer"
                                        aria-label={showPassword ? "Hide password" : "Show password"}
                                    >
                                        {showPassword ? <EyeOff size={15} /> : <Eye size={15} />}
                                    </button>
                                </div>
                                {errors.password && <p className="text-[11px] text-red-600 font-semibold mt-1">{errors.password}</p>}
                            </div>

                            <div>
                                <label className="text-xs font-semibold text-stone-700 block mb-1.5">Confirm Password *</label>
                                <div className="relative">
                                    <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 text-stone-400" size={16} />
                                    <input
                                        type={showPassword ? "text" : "password"}
                                        required
                                        value={formData.confirmPassword}
                                        onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                                        placeholder="Repeat password"
                                        className={`w-full h-11 pl-10 pr-4 rounded-xl bg-stone-50 border ${errors.confirmPassword ? 'border-red-500' : 'border-stone-200'} focus:border-[#f76e28] focus:bg-white outline-none transition-all text-sm text-stone-900 placeholder:text-stone-400`}
                                    />
                                </div>
                                {errors.confirmPassword && <p className="text-[11px] text-red-600 font-semibold mt-1">{errors.confirmPassword}</p>}
                            </div>
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className={`w-full h-12 mt-2 rounded-xl bg-stone-950 hover:bg-[#f76e28] text-white text-sm font-bold transition-all duration-200 shadow-sm flex items-center justify-center gap-2 group cursor-pointer ${loading ? 'opacity-70 cursor-not-allowed' : ''}`}
                        >
                            <span>{loading ? 'Creating Account...' : 'Create Account'}</span>
                            {!loading && <ArrowRight size={15} className="group-hover:translate-x-0.5 transition-transform" />}
                        </button>
                    </motion.form>

                    <div className="mt-6 text-center">
                        <p className="text-xs sm:text-sm text-stone-500 font-medium">
                            Already have an account?{' '}
                            <Link to="/login" className="text-stone-950 font-bold hover:text-[#f76e28] underline underline-offset-4 transition-colors">
                                Sign In
                            </Link>
                        </p>
                    </div>
                </div>

                <div className="text-center lg:text-left text-[11px] text-stone-400 font-medium">
                    &copy; {new Date().getFullYear()} GoMo Deals. All rights reserved.
                </div>
            </div>

            {/* RIGHT PANEL: Full-Bleed Editorial Visual */}
            <div className="hidden lg:flex relative overflow-hidden bg-[#c2410c] text-white flex-col justify-between p-12">
                <img
                    src="https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=1200&auto=format&fit=crop&q=85"
                    alt="GoMo Deals Membership"
                    className="absolute inset-0 w-full h-full object-cover object-center mix-blend-multiply opacity-85"
                />
                <div className="absolute inset-0 bg-gradient-to-br from-[#f76e28]/60 via-[#b84209]/50 to-stone-950/75" />

                <div className="relative z-10 flex items-center justify-between text-xs font-semibold tracking-wider uppercase text-white/90 border-b border-white/20 pb-4">
                    <span>GoMo Deals</span>
                    <span>VIP Membership</span>
                </div>

                <div className="relative z-10 max-w-md my-auto">
                    <p className="text-2xl xl:text-3xl font-normal leading-snug tracking-tight text-white">
                        Unlock early access to flash drops, verified local artisans, and seamless doorstep delivery.
                    </p>
                </div>

                <div className="relative z-10 flex items-center justify-between text-xs font-medium text-white/80 border-t border-white/20 pt-4">
                    <span>100% Genuine Certified Catalog</span>
                    <span>Est. 2026</span>
                </div>
            </div>
        </div>
    );
};

export default RegisterPage;
