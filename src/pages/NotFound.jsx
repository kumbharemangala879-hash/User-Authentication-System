import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Home, AlertTriangle } from 'lucide-react';

const NotFound = () => {
  return (
    <div className="min-h-screen flex items-center justify-center relative overflow-hidden">
      <div className="particles"></div>
      
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="glass-card p-12 text-center max-w-md relative z-10"
      >
        <div className="w-20 h-20 bg-red-500/20 rounded-full flex items-center justify-center mx-auto mb-6 border border-red-500/30">
          <AlertTriangle className="w-10 h-10 text-red-500" />
        </div>
        <h1 className="text-6xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-b from-white to-gray-500">
          404
        </h1>
        <h2 className="text-2xl font-semibold mb-4 text-white">Lost in the Vault</h2>
        <p className="text-gray-400 mb-8">
          The coordinates you entered do not exist in our security grid. Sector not found.
        </p>
        
        <Link to="/" className="btn-primary flex items-center justify-center gap-2">
          <Home className="w-5 h-5" />
          Return to Base
        </Link>
      </motion.div>
    </div>
  );
};

export default NotFound;
