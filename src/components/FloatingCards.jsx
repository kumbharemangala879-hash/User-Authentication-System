import React from 'react';
import { motion } from 'framer-motion';
import { Shield, Lock, Key, Users, Layers, Rocket } from 'lucide-react';

const icons = {
  Lock: <Lock className="text-primary w-6 h-6" />,
  Key: <Key className="text-secondary w-6 h-6" />,
  Users: <Users className="text-accent w-6 h-6" />,
  Rocket: <Rocket className="text-pink-400 w-6 h-6" />,
};

const Card = ({ title, desc, iconName, delay, initialPos }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50, x: initialPos.x }}
      animate={{ 
        opacity: 1, 
        y: [0, -15, 0],
        x: [initialPos.x, initialPos.x + 10, initialPos.x]
      }}
      transition={{ 
        opacity: { duration: 0.8, delay },
        y: { duration: 4, repeat: Infinity, ease: "easeInOut", delay: delay * 2 },
        x: { duration: 5, repeat: Infinity, ease: "easeInOut", delay: delay * 1.5 }
      }}
      whileHover={{ scale: 1.05, rotateX: 5, rotateY: -5 }}
      className="absolute glass-card p-4 flex items-center gap-4 backdrop-blur-md cursor-pointer group"
      style={{ 
        left: initialPos.left, 
        top: initialPos.top,
        border: '1px solid rgba(0, 229, 255, 0.15)',
        boxShadow: '0 8px 32px 0 rgba(0, 229, 255, 0.05)',
      }}
    >
      <div className="p-2.5 bg-white/5 rounded-xl border border-white/10 group-hover:bg-primary/10 group-hover:border-primary/30 transition-colors">
        {icons[iconName]}
      </div>
      <div>
        <h4 className="font-semibold text-sm text-gray-100 whitespace-nowrap group-hover:text-primary transition-colors">{title}</h4>
        <p className="text-xs text-gray-400 whitespace-nowrap">{desc}</p>
      </div>
    </motion.div>
  );
};

const FloatingCards = () => {
  const cards = [
    { title: "Secure Login", desc: "Protected access", iconName: "Lock", delay: 0.2, pos: { left: "10%", top: "15%", x: -20 } },
    { title: "JWT Protected", desc: "Token-based security", iconName: "Key", delay: 0.4, pos: { left: "65%", top: "10%", x: 20 } },
    { title: "Team Profile", desc: "Personalized dashboard", iconName: "Users", delay: 0.6, pos: { left: "5%", top: "75%", x: -10 } },
    { title: "Project Showcase", desc: "Unlock your best work", iconName: "Rocket", delay: 0.8, pos: { left: "60%", top: "85%", x: 30 } },
  ];

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-20 sm:pointer-events-auto">
      <div className="hidden sm:block">
        {cards.map((card, i) => (
          <Card 
            key={i} 
            title={card.title} 
            desc={card.desc}
            iconName={card.iconName} 
            delay={card.delay} 
            initialPos={card.pos} 
          />
        ))}
      </div>
    </div>
  );
};

export default FloatingCards;
