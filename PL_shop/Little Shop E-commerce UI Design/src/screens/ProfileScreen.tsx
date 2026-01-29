import React from 'react';
import { motion } from 'motion/react';
import { 
  User, 
  ShoppingBag, 
  Heart, 
  Settings, 
  Bell, 
  CreditCard, 
  MapPin, 
  HelpCircle,
  ChevronRight,
  LogOut,
  Moon,
  Sun
} from 'lucide-react';
import { useNavigate } from 'react-router';
import { BottomNavigation } from '../components/BottomNavigation';
import { Button } from '../components/design-system/Button';
import { useTheme } from '../context/ThemeContext';

interface MenuItemProps {
  icon: React.ReactNode;
  label: string;
  onClick: () => void;
  badge?: string;
  danger?: boolean;
}

function MenuItem({ icon, label, onClick, badge, danger = false }: MenuItemProps) {
  return (
    <motion.button
      whileTap={{ scale: 0.98 }}
      onClick={onClick}
      className="w-full flex items-center justify-between p-4 rounded-2xl bg-[var(--color-bg-secondary)] hover:bg-[var(--color-bg-tertiary)] transition-colors"
    >
      <div className="flex items-center gap-4">
        <div className={`${danger ? 'text-[var(--color-error)]' : 'text-[var(--color-text-secondary)]'}`}>
          {icon}
        </div>
        <span className={`font-medium ${danger ? 'text-[var(--color-error)]' : 'text-[var(--color-text-primary)]'}`}>
          {label}
        </span>
      </div>
      <div className="flex items-center gap-2">
        {badge && (
          <span className="px-2 py-1 rounded-full bg-[var(--color-primary)] text-white text-xs font-semibold">
            {badge}
          </span>
        )}
        <ChevronRight size={20} className="text-[var(--color-text-tertiary)]" />
      </div>
    </motion.button>
  );
}

export function ProfileScreen() {
  const navigate = useNavigate();
  const { isDark, toggleTheme } = useTheme();

  const handleLogout = () => {
    navigate('/login');
  };

  return (
    <div className="min-h-screen w-full max-w-md mx-auto bg-[var(--color-bg-primary)] pb-24">
      {/* Header */}
      <div 
        className="relative pt-14 pb-24 px-5"
        style={{
          background: 'linear-gradient(135deg, #667EEA 0%, #764BA2 100%)',
        }}
      >
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col items-center"
        >
          {/* Avatar */}
          <div 
            className="w-24 h-24 rounded-full bg-white flex items-center justify-center mb-4 relative"
            style={{
              boxShadow: '0 8px 24px rgba(0, 0, 0, 0.15)',
            }}
          >
            <User size={40} className="text-[var(--color-primary)]" />
            <div className="absolute bottom-1 right-1 w-6 h-6 rounded-full bg-green-500 border-4 border-white"></div>
          </div>

          {/* User Info */}
          <h2 className="text-white text-2xl font-bold mb-1">Sarah Johnson</h2>
          <p className="text-white/80 text-sm mb-4">sarah.johnson@email.com</p>

          {/* Stats */}
          <div className="flex gap-6 mt-2">
            <div className="text-center">
              <div className="text-white text-xl font-bold">12</div>
              <div className="text-white/70 text-xs">Orders</div>
            </div>
            <div className="w-px bg-white/30"></div>
            <div className="text-center">
              <div className="text-white text-xl font-bold">8</div>
              <div className="text-white/70 text-xs">Wishlist</div>
            </div>
            <div className="w-px bg-white/30"></div>
            <div className="text-center">
              <div className="text-white text-xl font-bold">250</div>
              <div className="text-white/70 text-xs">Points</div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Menu Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="mx-5 -mt-16 relative z-10 bg-[var(--color-surface)] rounded-3xl p-5 space-y-3"
        style={{
          boxShadow: 'var(--shadow-elevated)',
        }}
      >
        <MenuItem
          icon={<ShoppingBag size={22} />}
          label="My Orders"
          onClick={() => {}}
          badge="3"
        />
        <MenuItem
          icon={<Heart size={22} />}
          label="Wishlist"
          onClick={() => {}}
          badge="8"
        />
        <MenuItem
          icon={<MapPin size={22} />}
          label="Shipping Address"
          onClick={() => {}}
        />
        <MenuItem
          icon={<CreditCard size={22} />}
          label="Payment Methods"
          onClick={() => {}}
        />
      </motion.div>

      {/* Settings Section */}
      <div className="mx-5 mt-6">
        <h3 className="text-sm font-semibold text-[var(--color-text-secondary)] mb-3 px-2">SETTINGS</h3>
        <div 
          className="bg-[var(--color-surface)] rounded-3xl p-5 space-y-3"
          style={{
            boxShadow: 'var(--shadow-card)',
          }}
        >
          <MenuItem
            icon={<Bell size={22} />}
            label="Notifications"
            onClick={() => {}}
          />
          <MenuItem
            icon={isDark ? <Sun size={22} /> : <Moon size={22} />}
            label={isDark ? 'Light Mode' : 'Dark Mode'}
            onClick={toggleTheme}
          />
          <MenuItem
            icon={<Settings size={22} />}
            label="Preferences"
            onClick={() => {}}
          />
          <MenuItem
            icon={<HelpCircle size={22} />}
            label="Help & Support"
            onClick={() => {}}
          />
        </div>
      </div>

      {/* Logout Button */}
      <div className="mx-5 mt-8">
        <Button
          variant="outline"
          size="lg"
          fullWidth
          onClick={handleLogout}
          icon={<LogOut size={20} />}
          className="!border-[var(--color-error)] !text-[var(--color-error)] hover:!bg-red-50 dark:hover:!bg-red-950/20"
        >
          Log Out
        </Button>
      </div>

      {/* App Version */}
      <div className="text-center mt-8 mb-4">
        <p className="text-xs text-[var(--color-text-tertiary)]">
          Little Shop v2.0.1
        </p>
      </div>

      {/* Bottom Navigation */}
      <BottomNavigation />
    </div>
  );
}
