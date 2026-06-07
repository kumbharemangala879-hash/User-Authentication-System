import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import { ShieldCheck, Activity, Key, Database, Server, Hexagon } from 'lucide-react';
import ThreeVault from '../components/ThreeVault';

const Profile = () => {
  const { user } = useAuth();
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    // Animate the "Team Unlock Meter"
    const timer = setTimeout(() => {
      setProgress(100);
    }, 500);
    return () => clearTimeout(timer);
  }, []);

  const teamCards = [
    { title: "Frontend Vision", icon: <Activity className="w-8 h-8 text-primary" />, desc: "React + Three.js" },
    { title: "Backend Shield", icon: <Server className="w-8 h-8 text-secondary" />, desc: "Node + Express" },
    { title: "Database Core", icon: <Database className="w-8 h-8 text-accent" />, desc: "MongoDB Cluster" },
    { title: "Security Layer", icon: <Key className="w-8 h-8 text-warning" />, desc: "JWT + bcrypt" },
  ];

  return (
    <div className="min-h-screen pt-24 pb-12 relative overflow-hidden">
      <div className="particles"></div>
      
      {/* Central glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/5 rounded-full blur-[100px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header Section */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12 text-center"
        >
          <h1 className="text-4xl font-bold mb-2">Team Command Center</h1>
          <p className="text-gray-400">Welcome back, <span className="text-white font-medium">{user?.name}</span>. Secure connection established.</p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Left Column: User & Security Info */}
          <div className="space-y-8 lg:col-span-1">
            {/* User Profile Card */}
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 }}
              className="glass-card p-6"
            >
              <div className="flex items-center gap-4 mb-6">
                <div className={`w-16 h-16 rounded-2xl ${user?.avatarColor || 'bg-primary'} flex items-center justify-center text-2xl font-bold text-white shadow-lg`}>
                  {user?.name?.charAt(0).toUpperCase()}
                </div>
                <div>
                  <h3 className="text-xl font-bold">{user?.name}</h3>
                  <p className="text-sm text-gray-400">{user?.role?.toUpperCase()}</p>
                </div>
              </div>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between border-b border-border pb-2">
                  <span className="text-gray-400">Email</span>
                  <span className="text-white font-medium">{user?.email}</span>
                </div>
                <div className="flex justify-between border-b border-border pb-2">
                  <span className="text-gray-400">Clearance Level</span>
                  <span className="text-primary font-medium flex items-center gap-1"><ShieldCheck size={14}/> Verified</span>
                </div>
                <div className="flex justify-between pb-2">
                  <span className="text-gray-400">Joined</span>
                  <span className="text-white font-medium">
                    {user?.createdAt ? new Date(user.createdAt).toLocaleDateString() : 'Recently'}
                  </span>
                </div>
              </div>
            </motion.div>

            {/* Security Status Card */}
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="glass-card p-6"
            >
              <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
                <Hexagon className="text-secondary w-5 h-5" />
                Security Status
              </h3>
              <div className="space-y-4">
                {[
                  { label: "JWT Verified", color: "text-green-400", bg: "bg-green-400/20" },
                  { label: "Password Hashed", color: "text-blue-400", bg: "bg-blue-400/20" },
                  { label: "Protected Route Active", color: "text-purple-400", bg: "bg-purple-400/20" }
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <div className={`w-8 h-8 rounded-lg ${item.bg} flex items-center justify-center`}>
                      <ShieldCheck className={`w-4 h-4 ${item.color}`} />
                    </div>
                    <span className="font-medium text-sm text-gray-300">{item.label}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Right Column: Central Vault & Showcase */}
          <div className="lg:col-span-2 space-y-8">
            
            {/* Unlock Meter */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="glass-card p-6"
            >
              <div className="flex justify-between text-sm mb-2 font-medium">
                <span className="text-primary">Team Unlock Progress</span>
                <span className="text-white">{progress}%</span>
              </div>
              <div className="w-full h-3 bg-black/50 rounded-full overflow-hidden border border-border">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: `${progress}%` }}
                  transition={{ duration: 2, ease: "easeOut" }}
                  className="h-full bg-gradient-to-r from-primary to-secondary relative"
                >
                  <div className="absolute inset-0 bg-white/20 w-full animate-pulse"></div>
                </motion.div>
              </div>
              <div className="flex justify-between text-xs text-gray-500 mt-2 mt-px pt-1">
                <span>Account Created</span>
                <span>JWT Verified</span>
                <span>Profile Loaded</span>
                <span className="text-primary">Vault Unlocked</span>
              </div>
            </motion.div>

            {/* Orbiting Cards & Central Core visualization */}
            <div className="relative h-[400px] glass-card overflow-hidden flex items-center justify-center p-8 group">
              <div className="absolute inset-0 bg-gradient-radial from-primary/10 to-transparent opacity-50"></div>
              
              {/* Central Core */}
              <div className="absolute z-0 w-full h-full flex items-center justify-center opacity-30 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none">
                 <ThreeVault isUnlocked={true} className="w-96 h-96" />
              </div>

              {/* Grid of cards */}
              <div className="grid grid-cols-2 gap-6 w-full max-w-2xl z-10 relative">
                {teamCards.map((card, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.4 + (i * 0.1) }}
                    whileHover={{ scale: 1.05, rotateY: 5, rotateX: -5 }}
                    className="p-5 rounded-xl bg-black/40 border border-white/10 backdrop-blur-md hover:border-primary/50 transition-all cursor-pointer group/card shadow-xl"
                  >
                    <div className="mb-4 p-3 bg-white/5 rounded-lg w-fit group-hover/card:bg-white/10 transition-colors">
                      {card.icon}
                    </div>
                    <h4 className="font-bold text-white mb-1">{card.title}</h4>
                    <p className="text-xs text-gray-400">{card.desc}</p>
                  </motion.div>
                ))}
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
