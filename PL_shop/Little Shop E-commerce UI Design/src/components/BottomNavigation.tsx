import React from 'react';
import { motion } from 'motion/react';
import { Home, User, ShoppingBag, Search } from 'lucide-react';
import { useNavigate, useLocation } from 'react-router';

interface NavItem {
  icon: React.ReactNode;
  label: string;
  path: string;
}

export function BottomNavigation() {
  const navigate = useNavigate();
  const location = useLocation();

  const navItems: NavItem[] = [
    { icon: <Home size={24} />, label: 'Home', path: '/catalog' },
    { icon: <Search size={24} />, label: 'Search', path: '/catalog' },
    { icon: <ShoppingBag size={24} />, label: 'Cart', path: '/catalog' },
    { icon: <User size={24} />, label: 'Profile', path: '/profile' },
  ];

  return (
    <div 
      className="fixed bottom-0 left-0 right-0 bg-[var(--color-surface)] border-t border-[var(--color-border)] safe-area-inset-bottom z-50"
      style={{
        boxShadow: '0 -4px 20px rgba(0, 0, 0, 0.08)',
      }}
    >
      <div className="max-w-md mx-auto px-4 py-2">
        <div className="flex items-center justify-around">
          {navItems.map((item) => {
            const isActive = location.pathname === item.path;
            
            return (
              <motion.button
                key={item.label}
                whileTap={{ scale: 0.9 }}
                onClick={() => navigate(item.path)}
                className="flex flex-col items-center gap-1 py-2 px-4 rounded-xl relative"
              >
                <div className={`transition-colors ${isActive ? 'text-[var(--color-primary)]' : 'text-[var(--color-text-tertiary)]'}`}>
                  {item.icon}
                </div>
                <span className={`text-xs font-medium transition-colors ${isActive ? 'text-[var(--color-primary)]' : 'text-[var(--color-text-tertiary)]'}`}>
                  {item.label}
                </span>
                
                {isActive && (
                  <motion.div
                    layoutId="activeNav"
                    className="absolute inset-0 bg-[var(--color-primary)] opacity-10 rounded-xl"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
              </motion.button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
