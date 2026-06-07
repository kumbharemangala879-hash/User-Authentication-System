import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ShieldCheck, Zap, Users } from 'lucide-react';
import ThreeVault from '../components/ThreeVault';
import FloatingCards from '../components/FloatingCards';

const Landing = () => {
  const [isHovering, setIsHovering] = useState(false);

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
      className="min-h-screen pt-20 relative overflow-hidden flex flex-col justify-center"
    >
      {/* Background Elements */}
      <div className="particles"></div>
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-secondary/10 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10 flex-1 flex flex-col justify-center">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 items-center min-h-[calc(100vh-6rem)] py-12 lg:py-0">
          
          {/* Left Column - Text Content */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex flex-col gap-6 text-center lg:text-left z-20 mt-10 lg:mt-0"
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 w-fit backdrop-blur-md mx-auto lg:mx-0 shadow-[0_0_15px_rgba(0,229,255,0.1)]">
              <ShieldCheck className="w-4 h-4 text-primary" />
              <span className="text-xs sm:text-sm font-medium text-gray-300">Enterprise Grade Security</span>
            </div>
            
            <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-extrabold leading-tight tracking-tight">
              Unlock Your <br className="hidden sm:block" />
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary via-blue-400 to-secondary animate-gradient">
                Team's Best Version
              </span>
            </h1>
            
            <p className="text-base sm:text-lg text-gray-400 max-w-xl mx-auto lg:mx-0 leading-relaxed">
              A secure authentication system with a futuristic team identity experience. Connect, collaborate, and protect your digital workspace like never before.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 mt-6 justify-center lg:justify-start">
              <Link 
                to="/register" 
                className="btn-primary flex items-center justify-center gap-2 group w-full sm:w-auto px-8"
                onMouseEnter={() => setIsHovering(true)}
                onMouseLeave={() => setIsHovering(false)}
              >
                <Zap className="w-5 h-5 group-hover:scale-110 group-hover:text-white transition-all duration-300" />
                <span className="font-semibold">Get Started</span>
              </Link>
              <Link to="/login" className="btn-secondary flex items-center justify-center gap-2 group w-full sm:w-auto px-8">
                <Users className="w-5 h-5 group-hover:text-primary transition-colors" />
                <span className="font-semibold">Team Login</span>
              </Link>
            </div>
            
            <div className="mt-8 flex items-center justify-center lg:justify-start gap-6 text-sm text-gray-400 font-medium">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-green-500 shadow-[0_0_8px_#22C55E]"></div>
                99.9% Uptime
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-primary shadow-[0_0_8px_#00E5FF]"></div>
                JWT Encrypted
              </div>
            </div>
          </motion.div>

          {/* Right Column - 3D and Floating Cards */}
          <div className="relative h-[400px] sm:h-[500px] lg:h-[700px] w-full flex items-center justify-center z-10">
            <FloatingCards />
            <motion.div 
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, delay: 0.4 }}
              className="w-full h-full relative pointer-events-auto"
            >
              <ThreeVault isUnlocked={false} className="h-full" isHovering={isHovering} />
            </motion.div>
          </div>
          
        </div>
      </div>
      
      {/* Bottom Grid Glow */}
      <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-primary/5 to-transparent pointer-events-none border-b border-primary/20"></div>
    </motion.div>
  );
};

export default Landing;
