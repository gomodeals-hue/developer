import { useState, useEffect, useRef } from "react";
import { useNavigate, Link } from "react-router-dom";
import { ArrowLeft, ArrowRight, Eye, EyeOff, Mail, ShieldCheck, User, Lock, RefreshCw, Shield } from "lucide-react";
import { useAdminAuth } from "../../../context/AdminAuthContext.jsx";
import { useToast } from "../../../hooks/use-toast";
import { getPortalUrl } from "../../../utils/subdomain";
import {
  adminLogin,
  adminRegister,
  sendAdminRegisterOTP,
  verifySuperAdminLogin,
  requestAdminPasswordReset,
  verifyAdminPasswordReset
} from "../../../services/authService";
import gmdLogo from "../../../assets/GMD_Logo.png";

const G = {
  primary: "var(--primary)",
  bg: "var(--bg)",
  text: "var(--text)",
  muted: "var(--muted)",
  border: "var(--border)",
  superPrimary: "var(--primary)"
};

export default function AdminAuthPage() {
  const navigate = useNavigate();
  const { loginAdmin } = useAdminAuth();
  const { toast } = useToast();

  const [isLogin, setIsLogin] = useState(true);
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showResetModal, setShowResetModal] = useState(false);
  const [resetStep, setResetStep] = useState(1);
  const [resetEmail, setResetEmail] = useState("");
  const [resetOtp, setResetOtp] = useState("");
  const [resetNewPassword, setResetNewPassword] = useState("");
  const [resetLoading, setResetLoading] = useState(false);
  const [show2FA, setShow2FA] = useState(false);
  const [loginOtp, setLoginOtp] = useState("");
  const [loginEmail, setLoginEmail] = useState("");
  // Registration OTP state
  const [registerStep, setRegisterStep] = useState(1); // 1 = form, 2 = OTP verify
  const [registerOtp, setRegisterOtp] = useState("");
  const [otpTimer, setOtpTimer] = useState(0);
  const timerRef = useRef(null);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    masterKey: "",
    type: "admin"
  });

  const isSuper = formData.type === 'super_admin';

  // Countdown timer for OTP
  const startOtpTimer = () => {
    setOtpTimer(600); // 10 minutes
    if (timerRef.current) clearInterval(timerRef.current);
    timerRef.current = setInterval(() => {
      setOtpTimer(prev => {
        if (prev <= 1) { clearInterval(timerRef.current); return 0; }
        return prev - 1;
      });
    }, 1000);
  };

  const formatTimer = (secs) => {
    const m = Math.floor(secs / 60).toString().padStart(2, '0');
    const s = (secs % 60).toString().padStart(2, '0');
    return `${m}:${s}`;
  };

  const dynamicCss = `@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap');
:root {
  --font-sans: 'Inter', sans-serif;
  --primary: #0284c7; /* Copper Sulphate Blue */
  --primary-hover: #0369a1;
  --accent: #e0f2fe;
  --bg: #02172e; /* Deep copper crystalline navy */
  --card-bg: rgba(6, 30, 60, 0.78); /* Copper blue glass */
  --text: #f0f9ff; /* Ice sky text */
  --muted: #93c5fd; /* Soft sky blue */
  --border: rgba(56, 189, 248, 0.28); /* Crystalline border */
}

/* Typography */
h1, h2, h3, h4, h5, h6 {
  font-family: var(--font-sans);
  font-weight: 700;
  color: var(--text);
  margin-bottom: 0.5rem;
}

p {
  font-family: var(--font-sans);
  font-size: 0.95rem;
  line-height: 1.6;
  color: var(--muted);
}

/* Hover effects and form elements */
.toggle-auth-btn {
  background: none;
  border: none;
  color: #38bdf8;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  cursor: pointer;
  margin-left: 0.5rem;
  transition: all 0.3s ease;
}
.toggle-auth-btn:hover {
  color: #ffffff;
  text-shadow: 0 0 10px rgba(56, 189, 248, 0.6);
  transform: translateY(-1px);
}
.hover-primary-text {
  transition: color 0.3s ease;
}
.hover-primary-text:hover {
  color: #38bdf8 !important;
}

/* Page container */
.admin-auth-container {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 2rem;
  background: var(--bg);
}

/* Stunning glowing micro orbs Copper Sulphate Blue backdrop */
.admin-bg {
  min-height: 100vh;
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  background: radial-gradient(circle at 50% 20%, #053b6d 0%, #032448 45%, #02172e 100%);
  position: relative;
  overflow: hidden;
  z-index: 1;
}

/* Ambient glowing orbs in copper sulphate crystalline colors */
.admin-bg::before, .admin-bg::after {
  content: "";
  position: absolute;
  border-radius: 50%;
  filter: blur(140px);
  pointer-events: none;
  z-index: -1;
  opacity: 0.35;
}
.admin-bg::before {
  width: 600px;
  height: 600px;
  background: radial-gradient(circle, rgba(0, 150, 240, 0.45) 0%, rgba(2, 132, 199, 0) 70%);
  top: -10%;
  left: -10%;
}
.admin-bg::after {
  width: 700px;
  height: 700px;
  background: radial-gradient(circle, rgba(14, 165, 233, 0.4) 0%, rgba(3, 105, 161, 0) 70%);
  bottom: -10%;
  right: -10%;
}

.admin-left-hero { display: none; }

/* Premium Copper Sulphate Blue Glassmorphic card */
.admin-right-form {
  width: 100%;
  max-width: 720px;
  background: rgba(6, 30, 60, 0.78);
  border: 1px solid rgba(56, 189, 248, 0.3);
  backdrop-filter: blur(24px);
  border-radius: 24px;
  padding: 3.5rem 3rem;
  box-shadow: 0 30px 70px -15px rgba(1, 15, 35, 0.9), 0 0 50px -10px rgba(2, 132, 199, 0.25);
  position: relative;
  z-index: 2;
  transition: transform 0.4s cubic-bezier(0.34, 1.56, 0.64, 1), box-shadow 0.4s ease, border-color 0.4s ease;
}

.admin-right-form:hover {
  transform: translateY(-4px);
  border-color: rgba(56, 189, 248, 0.55);
  box-shadow: 0 35px 80px -10px rgba(1, 15, 35, 0.95), 0 0 60px -5px rgba(2, 132, 199, 0.35);
}

/* Premium Settings-Pane Horizontal Layout */
.admin-form-container {
  display: flex;
  flex-direction: column;
}

.admin-form-row {
  display: flex;
  flex-direction: column;
  padding: 1.5rem 0;
  border-bottom: 1px solid rgba(56, 189, 248, 0.15);
  gap: 0.75rem;
}

@media (min-width: 640px) {
  .admin-form-row {
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
    gap: 2rem;
  }
}

.admin-row-label-container {
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
}

@media (min-width: 640px) {
  .admin-row-label-container {
    width: 35%;
  }
}

.admin-row-label {
  font-size: 0.7rem;
  font-weight: 800;
  color: #38bdf8; /* Luminous Copper Sulphate Sky */
  text-transform: uppercase;
  letter-spacing: 0.2em;
}

.admin-row-sublabel {
  font-size: 0.65rem;
  color: #93c5fd;
  font-weight: 400;
  letter-spacing: 0.02em;
  line-height: 1.4;
}

.admin-row-input-container {
  width: 100%;
}

@media (min-width: 640px) {
  .admin-row-input-container {
    width: 65%;
  }
}

.admin-role-btn-group {
  display: flex;
  gap: 1rem;
  width: 100%;
}

.admin-role-btn {
  flex: 1;
  padding: 0.85rem 1rem;
  font-size: 0.7rem;
  font-weight: 800;
  letter-spacing: 0.15em;
  text-transform: uppercase;
  border-radius: 12px;
  border: 1px solid rgba(56, 189, 248, 0.25);
  background: rgba(3, 22, 45, 0.6);
  color: #93c5fd;
  cursor: pointer;
  transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
}

.admin-role-btn:hover {
  border-color: #38bdf8;
  color: #ffffff;
  background: rgba(2, 132, 199, 0.15);
}

.admin-role-btn.active {
  background: linear-gradient(135deg, #0284c7 0%, #0077c8 100%);
  border-color: #38bdf8;
  color: #ffffff;
  box-shadow: 0 4px 20px rgba(2, 132, 199, 0.45);
}

.admin-input-box {
  position: relative;
  display: flex;
  align-items: center;
}

.admin-input-box input {
  width: 100%;
  padding: 0.85rem 2.75rem 0.85rem 2.75rem;
  border: 1px solid rgba(56, 189, 248, 0.22);
  border-radius: 12px;
  font-size: 0.9rem;
  background: rgba(2, 20, 42, 0.85);
  color: #f0f9ff;
  font-family: var(--font-sans);
  transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
}

.admin-input-box input:focus {
  outline: none;
  background: rgba(3, 27, 56, 0.95);
  border-color: #38bdf8;
  box-shadow: 0 0 0 4px rgba(2, 132, 199, 0.25);
}

.admin-input-box > svg {
  position: absolute;
  left: 1rem;
  top: 50%;
  transform: translateY(-50%);
  color: #60a5fa;
  pointer-events: none;
  transition: color 0.3s ease;
  width: 16px;
  height: 16px;
}

.admin-input-box:focus-within > svg {
  color: #38bdf8;
}

.admin-input-box .eye-toggle {
  position: absolute;
  right: 0.85rem;
  top: 50%;
  transform: translateY(-50%);
  background: none;
  border: none;
  color: #60a5fa;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0.25rem;
  transition: color 0.3s ease;
  z-index: 10;
}

.admin-input-box .eye-toggle:hover {
  color: #38bdf8;
}

/* Elegant Copper Sulphate Blue gradient button */
.admin-submit-btn {
  width: 100%;
  padding: 1.1rem;
  background: linear-gradient(135deg, #0284c7 0%, #0077c8 50%, #0369a1 100%);
  color: #ffffff;
  border: none;
  border-radius: 12px;
  font-size: 0.85rem;
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: 0.2em;
  cursor: pointer;
  transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
  margin-top: 2rem;
  box-shadow: 0 4px 25px rgba(0, 119, 200, 0.45);
}

.admin-submit-btn:hover {
  background: linear-gradient(135deg, #38bdf8 0%, #0284c7 50%, #0077c8 100%);
  transform: translateY(-2px);
  box-shadow: 0 8px 35px rgba(0, 119, 200, 0.65);
}

.admin-submit-btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
  transform: none;
  box-shadow: none;
}

/* Responsive adjustments */
@media (max-width: 640px) {
  .admin-auth-container {
    padding: 1.25rem;
  }
  .admin-right-form {
    padding: 2.5rem 1.5rem;
    box-shadow: 0 20px 45px rgba(1, 15, 35, 0.6);
    border-radius: 20px;
    background: rgba(4, 25, 52, 0.92);
  }
  .admin-submit-btn {
    padding: 1rem;
    font-size: 0.85rem;
  }
}`;



  const closeResetModal = () => {
    setShowResetModal(false);
    setResetStep(1);
    setResetEmail("");
    setResetOtp("");
    setResetNewPassword("");
  };

  const navigateToAdminDashboard = () => {
    // If in live production and not on admin subdomain, redirect to admin.gomodeals.com
    if (window.location.hostname.includes('gomodeals.com') && !window.location.hostname.startsWith('admin.')) {
      window.location.href = 'https://admin.gomodeals.com';
      return;
    }
    navigate("/admin");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    // Registration now handled by handleSendRegisterOTP / handleVerifyRegisterOTP
    // handleSubmit is login-only now
    const successMsg = "Welcome back, Admin.";

    try {
      const resData = await adminLogin(formData);

      if (resData.success) {
        if (resData.requires2FA) {
          toast({ title: "2FA Required", description: resData.message });
          setLoginEmail(resData.email || formData.email);
          setShow2FA(true);
        } else {
          loginAdmin(resData.data, resData.token);
          toast({ title: successMsg, description: `Accessing your ${formData.type === 'super_admin' ? 'Super Admin' : 'Admin'} dashboard.` });
          navigateToAdminDashboard();
        }
      } else {
        toast({ variant: "destructive", title: "Authentication Failed", description: resData.message || "Invalid credentials." });
      }
    } catch (err) {
      const isValidationError = !!err.response?.data?.message;
      toast({
        variant: "destructive",
        title: isValidationError ? "Authentication Failed" : "Network Error",
        description: err.response?.data?.message || "Could not connect to authentication server."
      });
    } finally {
      setLoading(false);
    }
  };

  // Step 1: Validate form and send registration OTP
  const handleSendRegisterOTP = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const resData = await sendAdminRegisterOTP(formData);
      if (resData.success) {
        toast({ title: "Verification Code Sent", description: `Check ${formData.email} for your 6-digit code.` });
        setRegisterStep(2);
        setRegisterOtp("");
        startOtpTimer();
      } else {
        toast({ variant: "destructive", title: "Failed", description: resData.message });
      }
    } catch (err) {
      toast({ variant: "destructive", title: "Error", description: err.response?.data?.message || "Could not send verification code." });
    } finally {
      setLoading(false);
    }
  };

  // Step 2: Verify OTP and create account
  const handleVerifyRegisterOTP = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const resData = await adminRegister({ ...formData, otp: registerOtp });
      if (resData.success) {
        toast({ title: "Account Initialized", description: "Your administrative identity is confirmed. You can now log in." });
        setIsLogin(true);
        setRegisterStep(1);
        setRegisterOtp("");
        setFormData({ name: "", email: "", password: "", masterKey: "", type: "admin" });
        if (timerRef.current) clearInterval(timerRef.current);
      } else {
        toast({ variant: "destructive", title: "Verification Failed", description: resData.message });
      }
    } catch (err) {
      toast({ variant: "destructive", title: "Error", description: err.response?.data?.message || "Registration failed." });
    } finally {
      setLoading(false);
    }
  };

  const handle2FASubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const resData = await verifySuperAdminLogin(loginEmail, formData.password, formData.type, loginOtp);

      if (resData.success) {
        loginAdmin(resData.data, resData.token);
        toast({ title: "Welcome Super Admin.", description: "Accessing elevated dashboard." });
        setShow2FA(false);
        navigateToAdminDashboard();
      } else {
        toast({ variant: "destructive", title: "2FA Failed", description: resData.message });
      }
    } catch (err) {
      const isValidationError = !!err.response?.data?.message;
      toast({ variant: "destructive", title: isValidationError ? "2FA Verification Failed" : "Network Error", description: err.response?.data?.message || "Could not connect to authentication server." });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="admin-bg admin-auth-container">
      <style>{dynamicCss}</style>

      <div className={`admin-right-form ${!isLogin ? 'register-mode' : ''}`}>
        <div className="animate-fade w-full">

          {show2FA ? (
            <>
              <div style={{ marginBottom: "3rem" }}>
                <Link to="/" style={{ display: "inline-block", marginBottom: "1.25rem" }} title="Return to GoMo Deals Storefront">
                  <img
                    src={gmdLogo}
                    alt="GoMo Deals"
                    style={{ height: "46px", width: "auto", objectFit: "contain", filter: "drop-shadow(0 2px 4px rgba(0,0,0,0.25))" }}
                  />
                </Link>
                <h2 style={{ fontSize: "2rem", fontFamily: "var(--font-sans)", fontWeight: 800, color: G.text, marginBottom: "1rem" }}>
                  Verification
                </h2>
                <p style={{ color: G.muted, fontSize: "0.9rem", lineHeight: 1.6, fontWeight: 300 }}>
                  A 6-digit security token has been dispatched. Enter the sequence to proceed.
                </p>
              </div>
              <form onSubmit={handle2FASubmit} className="space-y-6">
                <div className="admin-field-group">
                  <label style={{ fontSize: "0.65rem", fontWeight: 700, color: G.text, textTransform: "uppercase", letterSpacing: "0.2em", marginBottom: "1rem", display: "block" }}>Security Token</label>
                  <div className="admin-input-box">
                    <ShieldCheck size={16} />
                    <input type="text" placeholder="------" maxLength={6} required value={loginOtp} onChange={e => setLoginOtp(e.target.value.replace(/[^0-9]/g, ''))} style={{ letterSpacing: "0.5em", fontWeight: 400, fontSize: "1.5rem", textAlign: "center", paddingLeft: 0 }} />
                  </div>
                </div>
                <div style={{ display: "flex", gap: "15px", marginTop: "3rem" }}>
                  <button type="button" onClick={() => setShow2FA(false)} style={{ flex: 1, padding: "1.2rem", borderRadius: "12px", border: "1px solid " + G.border, background: "transparent", fontWeight: 700, cursor: "pointer", color: G.text, textTransform: "uppercase", fontSize: "0.75rem", letterSpacing: "0.1em" }}>Back</button>
                  <button type="submit" disabled={loading} className="admin-submit-btn" style={{ flex: 2, margin: 0, padding: "1.2rem", fontSize: "0.75rem", letterSpacing: "0.1em" }}>
                    {loading ? "Verifying..." : "Confirm"}
                  </button>
                </div>
              </form>
            </>
          ) : (
            <>
              <div style={{ marginBottom: "2.5rem" }}>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "1.25rem" }}>
                  <Link to="/" style={{ display: "inline-block" }} title="Return to GoMo Deals Storefront">
                    <img
                      src={gmdLogo}
                      alt="GoMo Deals"
                      style={{ height: "46px", width: "auto", objectFit: "contain", filter: "drop-shadow(0 2px 4px rgba(0,0,0,0.25))" }}
                    />
                  </Link>
                  <Link
                    to="/"
                    style={{ fontSize: "0.75rem", color: "#38bdf8", fontWeight: 700, textDecoration: "none", letterSpacing: "0.05em" }}
                  >
                    ← Storefront
                  </Link>
                </div>
                <div style={{ display: "inline-flex", alignItems: "center", gap: "8px", color: "#38bdf8", fontSize: "0.75rem", fontWeight: 800, textTransform: "uppercase", letterSpacing: "0.18em", marginBottom: "1.5rem" }}>
                  <Shield size={15} /> GoMo Enterprise Operations Portal
                </div>
                <h2 style={{ fontSize: "2.5rem", fontFamily: "var(--font-sans)", fontWeight: 800, color: G.text, marginBottom: "1rem" }}>
                  {isLogin ? "Authenticate" : (registerStep === 1 ? "Initialize" : "Verify Email")}
                </h2>
                <p style={{ color: G.muted, fontSize: "0.9rem", fontWeight: 300, letterSpacing: "0.05em" }}>
                  {isLogin ? "Provide your administrative credentials." : (registerStep === 1 ? "Setup a new administrative identity." : `Enter the 6-digit code sent to ${formData.email}`)}
                </p>
              </div>

              {/* ======= REGISTRATION OTP VERIFY STEP ======= */}
              {!isLogin && registerStep === 2 ? (
                <div>
                  {/* OTP digits box */}
                  <div className="admin-form-row" style={{ borderTop: "1px solid rgba(63,63,70,0.4)" }}>
                    <div className="admin-row-label-container">
                      <span className="admin-row-label">Verification Code</span>
                      <span className="admin-row-sublabel">6-digit code from your email</span>
                    </div>
                    <div className="admin-row-input-container">
                      <div className="admin-input-box">
                        <ShieldCheck size={16} />
                        <input
                          type="text"
                          placeholder="------"
                          maxLength={6}
                          required
                          value={registerOtp}
                          onChange={e => setRegisterOtp(e.target.value.replace(/[^0-9]/g, ''))}
                          style={{ letterSpacing: "0.5em", fontWeight: 700, fontSize: "1.4rem", textAlign: "center", paddingLeft: 0 }}
                          autoFocus
                        />
                      </div>
                      {/* Timer */}
                      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginTop: "0.75rem" }}>
                        <span style={{ fontSize: "0.65rem", color: otpTimer < 60 ? "#ef4444" : G.muted, fontWeight: 700, letterSpacing: "0.1em" }}>
                          {otpTimer > 0 ? `Expires in ${formatTimer(otpTimer)}` : "Code expired"}
                        </span>
                        <button
                          type="button"
                          onClick={async () => {
                            setLoading(true);
                            try {
                              const res = await sendAdminRegisterOTP(formData);
                              if (res.success) {
                                toast({ title: "New Code Sent", description: "Check your email for the new verification code." });
                                setRegisterOtp("");
                                startOtpTimer();
                              } else {
                                toast({ variant: "destructive", title: "Failed", description: res.message });
                              }
                            } catch (err) {
                              toast({ variant: "destructive", title: "Error", description: err.response?.data?.message || "Could not resend code." });
                            } finally { setLoading(false); }
                          }}
                          style={{ display: "flex", alignItems: "center", gap: "5px", background: "none", border: "none", color: G.muted, fontSize: "0.65rem", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.1em", cursor: "pointer" }}
                          className="hover-primary-text"
                        >
                          <RefreshCw size={11} /> Resend Code
                        </button>
                      </div>
                    </div>
                  </div>

                  <div style={{ display: "flex", gap: "12px", marginTop: "2.5rem" }}>
                    <button
                      type="button"
                      onClick={() => { setRegisterStep(1); setRegisterOtp(""); if (timerRef.current) clearInterval(timerRef.current); }}
                      style={{ flex: 1, padding: "1.1rem", borderRadius: "12px", border: "1px solid " + G.border, background: "transparent", fontWeight: 700, cursor: "pointer", color: G.text, textTransform: "uppercase", fontSize: "0.7rem", letterSpacing: "0.1em" }}
                    >
                      Back
                    </button>
                    <button
                      type="button"
                      disabled={loading || registerOtp.length !== 6}
                      onClick={handleVerifyRegisterOTP}
                      className="admin-submit-btn"
                      style={{ flex: 2, margin: 0, padding: "1.1rem", fontSize: "0.75rem" }}
                    >
                      {loading ? "Creating Account..." : "Complete Registration"}
                    </button>
                  </div>
                </div>
              ) : (
                /* ======= MAIN FORM (Login + Registration Step 1) ======= */
                <form onSubmit={isLogin ? handleSubmit : handleSendRegisterOTP} className="admin-form-container" style={{ borderTop: "1px solid rgba(63, 63, 70, 0.4)" }}>
                  {/* Access Role Row */}
                  <div className="admin-form-row">
                    <div className="admin-row-label-container">
                      <span className="admin-row-label">Access Role</span>
                      <span className="admin-row-sublabel">Select administration authorization tier</span>
                    </div>
                    <div className="admin-row-input-container">
                      <div className="admin-role-btn-group">
                        <button
                          type="button"
                          onClick={() => setFormData({ ...formData, type: 'admin' })}
                          className={`admin-role-btn ${formData.type === 'admin' ? 'active' : ''}`}
                        >
                          Admin
                        </button>
                        <button
                          type="button"
                          onClick={() => setFormData({ ...formData, type: 'super_admin' })}
                          className={`admin-role-btn ${formData.type === 'super_admin' ? 'active' : ''}`}
                        >
                          Super Admin
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Full Name Row (Registration mode only) */}
                  {!isLogin && (
                    <div className="admin-form-row">
                      <div className="admin-row-label-container">
                        <span className="admin-row-label">Full Name</span>
                        <span className="admin-row-sublabel">Your administrative staff identity</span>
                      </div>
                      <div className="admin-row-input-container">
                        <div className="admin-input-box">
                          <User size={16} />
                          <input type="text" placeholder="Your identity" required
                            value={formData.name} onChange={e => setFormData({ ...formData, name: e.target.value })} />
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Official Email Row */}
                  <div className="admin-form-row">
                    <div className="admin-row-label-container">
                      <span className="admin-row-label">Official Email</span>
                      <span className="admin-row-sublabel">Registered staff email address</span>
                    </div>
                    <div className="admin-row-input-container">
                      <div className="admin-input-box">
                        <Mail size={16} />
                        <input type="email" placeholder="admin@domain.com" required
                          value={formData.email} onChange={e => setFormData({ ...formData, email: e.target.value })} />
                      </div>
                    </div>
                  </div>

                  {/* Password Row */}
                  <div className="admin-form-row">
                    <div className="admin-row-label-container">
                      <span className="admin-row-label">Password</span>
                      <span className="admin-row-sublabel">Staff access security password</span>
                    </div>
                    <div className="admin-row-input-container">
                      <div className="admin-input-box">
                        <Lock size={16} />
                        <input
                          type={showPassword ? "text" : "password"}
                          placeholder="••••••••"
                          required
                          value={formData.password}
                          onChange={e => setFormData({ ...formData, password: e.target.value })}
                        />
                        <button
                          type="button"
                          className="eye-toggle"
                          onClick={(e) => {
                            e.preventDefault();
                            setShowPassword(!showPassword);
                          }}
                        >
                          {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Master Security Key Row (Registration mode only) */}
                  {!isLogin && (
                    <div className="admin-form-row">
                      <div className="admin-row-label-container">
                        <span className="admin-row-label">Master Security Key</span>
                        <span className="admin-row-sublabel">System override key required for registry</span>
                      </div>
                      <div className="admin-row-input-container">
                        <div className="admin-input-box">
                          <ShieldCheck size={16} />
                          <input type="password" placeholder="System override key" required
                            value={formData.masterKey} onChange={e => setFormData({ ...formData, masterKey: e.target.value })} />
                        </div>
                      </div>
                    </div>
                  )}

                  {isLogin && (
                    <div style={{ textAlign: "right", marginTop: "1rem" }}>
                      <Link
                        to="/admin/forgot-password"
                        style={{ background: "none", border: "none", color: G.muted, fontSize: "0.7rem", cursor: "pointer", fontWeight: 400, letterSpacing: "0.05em", textDecoration: "none" }}
                      >
                        Forgot Password?
                      </Link>
                    </div>
                  )}

                  <button type="submit" disabled={loading} className="admin-submit-btn">
                    {loading ? "Processing..." : (isLogin ? "Authenticate" : "Send Verification Code")}
                  </button>

                  {isLogin && (
                    <button
                      type="button"
                      onClick={() => {
                        setFormData({
                          ...formData,
                          email: "admin@gomodeals.com",
                          password: "Admin@123",
                          type: "admin"
                        });
                      }}
                      style={{
                        width: "100%",
                        padding: "10px",
                        marginTop: "12px",
                        background: "rgba(247, 110, 40, 0.15)",
                        border: "1px dashed #f76e28",
                        borderRadius: "10px",
                        color: "#f76e28",
                        fontSize: "0.75rem",
                        fontWeight: 800,
                        cursor: "pointer",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        gap: "6px"
                      }}
                    >
                      <span>Quick-Fill Admin Login (admin@gomodeals.com)</span>
                    </button>
                  )}
                </form>
              )}

              <div style={{ marginTop: "2.5rem", textAlign: "center", fontSize: "0.75rem", letterSpacing: "0.05em", padding: "1rem", borderRadius: "12px", background: "rgba(15, 23, 42, 0.4)", border: "1px solid rgba(56, 189, 248, 0.15)" }}>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "6px", color: "#38bdf8", fontWeight: 700, marginBottom: "0.25rem" }}>
                  <Shield size={14} />
                  <span>RESTRICTED ACCESS PORTAL</span>
                </div>
                <span style={{ color: G.muted, fontSize: "0.7rem", lineHeight: 1.5 }}>
                  This console is private and restricted to authorized operations personnel. Internal accounts are provisioned exclusively by Super Admin.
                </span>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
