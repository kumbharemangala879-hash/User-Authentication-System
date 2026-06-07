import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Mail, Lock, Eye, EyeOff, ShieldAlert } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import Toast from '../components/Toast';
import ThreeVault from '../components/ThreeVault';

const Login = () => {
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [showPassword, setShowPassword] = useState(false);
  const [toast, setToast] = useState(null);
  const [loading, setLoading] = useState(false);
  const [isUnlocked, setIsUnlocked] = useState(false);
  
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    const res = await login(formData);
    setLoading(false);
    
    if (res.success) {
      setIsUnlocked(true);
      setToast({ message: "Access Granted. Opening Vault...", type: "success" });
      setTimeout(() => {
        navigate('/profile');
      }, 2000); // Give time for the unlock animation to play
    } else {
      setToast({ message: res.message || "Invalid credentials", type: "error" });
    }
  };

  return (
    <div className="min-h-screen pt-20 flex items-center justify-center relative overflow-hidden">
      <div className="particles"></div>
      
      {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}

      <div className="max-w-6xl w-full mx-auto px-4 z-10 flex flex-col md:flex-row items-center gap-12">
        
        {/* Left Side - 3D Vault */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="hidden md:flex flex-1 justify-center relative h-[500px]"
        >
          <div className="absolute top-10 left-10 p-3 bg-red-500/10 border border-red-500/20 rounded-lg flex items-center gap-2 text-red-400 backdrop-blur-md">
            <ShieldAlert size={18} />
            <span className="text-xs font-semibold tracking-wider">RESTRICTED AREA</span>
          </div>
          <ThreeVault isUnlocked={isUnlocked} />
        </motion.div>

        {/* Right Side - Login Form */}
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="w-full max-w-md"
        >
          <div className="glass-card p-8 relative overflow-hidden">
            <div className={`absolute -inset-1 bg-gradient-to-r from-primary to-secondary opacity-20 blur-xl transition-all duration-1000 ${isUnlocked ? 'opacity-50 scale-110' : ''}`}></div>
            
            <div className="relative">
              <h2 className="text-3xl font-bold mb-2">System Access</h2>
              <p className="text-gray-400 mb-8">Enter your credentials to unlock the team vault.</p>
              
              <form onSubmit={handleSubmit} className="space-y-5">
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
                      disabled={isUnlocked}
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
                      type={showPassword ? "text" : "password"}
                      name="password"
                      value={formData.password}
                      onChange={handleChange}
                      className="input-field pl-10 pr-10"
                      placeholder="••••••••"
                      required
                      disabled={isUnlocked}
                    />
                    <button 
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-500 hover:text-white transition-colors"
                      disabled={isUnlocked}
                    >
                      {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                    </button>
                  </div>
                </div>

                <button 
                  type="submit" 
                  disabled={loading || isUnlocked}
                  className={`btn-primary mt-6 group flex justify-center items-center h-12 transition-all duration-500 ${isUnlocked ? 'bg-green-500 shadow-[0_0_20px_#22C55E]' : ''}`}
                >
                  {loading ? (
                    <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                  ) : isUnlocked ? (
                    <span className="font-bold tracking-widest text-white">UNLOCKED</span>
                  ) : (
                    <span className="flex items-center gap-2">
                      Authenticate
                    </span>
                  )}
                </button>
              </form>

              <div className="mt-6 text-center text-gray-400 text-sm">
                Need clearance? <Link to="/register" className="text-primary hover:text-white transition-colors font-medium">Request access</Link>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Login;
