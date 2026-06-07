import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Mail, Lock, User, ShieldCheck } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import Toast from '../components/Toast';

const Register = () => {
  const [formData, setFormData] = useState({ name: '', email: '', password: '', confirmPassword: '' });
  const [toast, setToast] = useState(null);
  const [loading, setLoading] = useState(false);
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const getPasswordStrength = () => {
    const p = formData.password;
    if (p.length === 0) return 0;
    let strength = 0;
    if (p.length >= 6) strength += 25;
    if (/[A-Z]/.test(p)) strength += 25;
    if (/[0-9]/.test(p)) strength += 25;
    if (/[^A-Za-z0-9]/.test(p)) strength += 25;
    return strength;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (formData.password !== formData.confirmPassword) {
      setToast({ message: "Passwords do not match", type: "error" });
      return;
    }
    setLoading(true);
    const res = await register({ name: formData.name, email: formData.email, password: formData.password });
    setLoading(false);
    if (res.success) {
      setToast({ message: "Registration successful! Please login.", type: "success" });
      setTimeout(() => navigate('/login'), 2000);
    } else {
      setToast({ message: res.message || "Registration failed", type: "error" });
    }
  };

  const strength = getPasswordStrength();

  return (
    <div className="min-h-screen pt-20 flex items-center justify-center relative overflow-hidden">
      <div className="particles"></div>
      
      {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}

      <div className="max-w-5xl w-full mx-auto px-4 z-10 flex flex-col md:flex-row items-center gap-12">
        {/* Left Side - Form */}
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          className="w-full max-w-md"
        >
          <div className="glass-card p-8 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-primary/20 rounded-full blur-[50px]"></div>
            
            <h2 className="text-3xl font-bold mb-2">Initialize Profile</h2>
            <p className="text-gray-400 mb-8">Join the vault and secure your identity.</p>
            
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="space-y-1">
                <label className="text-sm font-medium text-gray-300 ml-1">Full Name</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <User className="text-gray-500 w-5 h-5" />
                  </div>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className="input-field pl-10"
                    placeholder="John Doe"
                    required
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-sm font-medium text-gray-300 ml-1">Email Address</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Mail className="text-gray-500 w-5 h-5" />
                  </div>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="input-field pl-10"
                    placeholder="john@teamvault.com"
                    required
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-sm font-medium text-gray-300 ml-1">Password</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Lock className="text-gray-500 w-5 h-5" />
                  </div>
                  <input
                    type="password"
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    className="input-field pl-10"
                    placeholder="••••••••"
                    required
                  />
                </div>
                {/* Password Strength Indicator */}
                <div className="flex gap-1 mt-2 h-1.5 px-1">
                  {[1, 2, 3, 4].map((i) => (
                    <div 
                      key={i} 
                      className={`h-full flex-1 rounded-full transition-all duration-300 ${
                        strength >= i * 25 
                          ? (strength > 50 ? 'bg-primary shadow-[0_0_5px_#00E5FF]' : 'bg-warning shadow-[0_0_5px_#FACC15]') 
                          : 'bg-gray-700'
                      }`}
                    ></div>
                  ))}
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-sm font-medium text-gray-300 ml-1">Confirm Password</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <ShieldCheck className="text-gray-500 w-5 h-5" />
                  </div>
                  <input
                    type="password"
                    name="confirmPassword"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    className="input-field pl-10"
                    placeholder="••••••••"
                    required
                  />
                </div>
              </div>

              <button 
                type="submit" 
                disabled={loading}
                className="btn-primary mt-6 group flex justify-center items-center h-12"
              >
                {loading ? (
                  <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                ) : (
                  <span className="flex items-center gap-2">
                    Create Identity
                    <motion.div className="w-1 h-1 bg-white rounded-full ml-2" animate={{ scale: [1, 1.5, 1], opacity: [0.5, 1, 0.5] }} transition={{ repeat: Infinity, duration: 1.5 }} />
                  </span>
                )}
              </button>
            </form>

            <div className="mt-6 text-center text-gray-400 text-sm">
              Already have clearance? <Link to="/login" className="text-primary hover:text-white transition-colors font-medium">Authenticate here</Link>
            </div>
          </div>
        </motion.div>

        {/* Right Side - Crystal/Art */}
        <motion.div 
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="hidden md:flex flex-1 justify-center relative"
        >
          <div className="absolute inset-0 bg-gradient-to-tr from-primary/10 to-secondary/10 rounded-full blur-[100px]"></div>
          {/* A simple CSS 3D representation if ThreeVault is heavy, but let's use a nice glowing visual */}
          <div className="relative w-64 h-64 animate-spin-slow" style={{ animationDuration: '20s' }}>
            <div className="absolute inset-0 border border-primary/30 rounded-full"></div>
            <div className="absolute inset-4 border border-secondary/40 rounded-full" style={{ animation: 'spin 15s linear infinite reverse' }}></div>
            <div className="absolute inset-8 border border-accent/50 rounded-full" style={{ animation: 'spin 10s linear infinite' }}></div>
            <div className="absolute inset-0 flex items-center justify-center">
              <ShieldCheck className="w-24 h-24 text-primary opacity-80" />
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Register;
