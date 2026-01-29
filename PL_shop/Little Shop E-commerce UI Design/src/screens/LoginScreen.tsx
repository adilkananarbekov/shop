import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Mail, Lock } from 'lucide-react';
import { useNavigate } from 'react-router';
import { Button } from '../components/design-system/Button';
import { Input } from '../components/design-system/Input';

export function LoginScreen() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [emailError, setEmailError] = useState('');
  const [passwordError, setPasswordError] = useState('');

  const validateEmail = (email: string) => {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
  };

  const handleLogin = () => {
    // Reset errors
    setEmailError('');
    setPasswordError('');

    // Validation
    let isValid = true;
    
    if (!email) {
      setEmailError('Email is required');
      isValid = false;
    } else if (!validateEmail(email)) {
      setEmailError('Please enter a valid email');
      isValid = false;
    }

    if (!password) {
      setPasswordError('Password is required');
      isValid = false;
    } else if (password.length < 6) {
      setPasswordError('Password must be at least 6 characters');
      isValid = false;
    }

    if (isValid) {
      // Navigate to catalog
      navigate('/catalog');
    }
  };

  return (
    <div className="h-screen w-full max-w-md mx-auto relative overflow-hidden flex items-center justify-center">
      {/* Background Gradient */}
      <div 
        className="absolute inset-0 z-0"
        style={{
          background: 'linear-gradient(135deg, rgba(102, 126, 234, 0.1) 0%, rgba(118, 75, 162, 0.15) 100%)',
        }}
      />

      {/* Blurred Product Hints - Background Decoration */}
      <div className="absolute inset-0 z-0 overflow-hidden opacity-20">
        <motion.div
          className="absolute top-20 -left-10 w-32 h-32 rounded-full bg-[var(--color-primary)] blur-3xl"
          animate={{
            scale: [1, 1.2, 1],
            x: [0, 20, 0],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
        <motion.div
          className="absolute bottom-32 -right-10 w-40 h-40 rounded-full"
          style={{
            background: 'linear-gradient(135deg, #667EEA 0%, #764BA2 100%)',
          }}
          animate={{
            scale: [1, 1.3, 1],
            x: [0, -20, 0],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="blur-3xl"
        />
      </div>

      {/* Login Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="z-10 w-full px-6"
      >
        <div 
          className="bg-[var(--color-surface)] rounded-3xl p-8"
          style={{
            boxShadow: 'var(--shadow-elevated)',
          }}
        >
          {/* Logo */}
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold mb-2 bg-gradient-to-r from-[var(--color-primary)] to-purple-600 bg-clip-text text-transparent">
              Little Shop
            </h1>
            <p className="text-[var(--color-text-secondary)]">Welcome back!</p>
          </div>

          {/* Form */}
          <div className="space-y-5">
            <Input
              type="email"
              label="Email"
              placeholder="your.email@example.com"
              value={email}
              onChange={setEmail}
              error={emailError}
              icon={<Mail size={20} />}
            />

            <Input
              type="password"
              label="Password"
              placeholder="Enter your password"
              value={password}
              onChange={setPassword}
              error={passwordError}
              icon={<Lock size={20} />}
            />

            <button
              onClick={() => {}}
              className="text-sm text-[var(--color-primary)] hover:text-[var(--color-primary-dark)] font-medium transition-colors"
            >
              Forgot Password?
            </button>

            <Button
              variant="primary"
              size="lg"
              fullWidth
              onClick={handleLogin}
            >
              Login
            </Button>

            {/* Sign Up Link */}
            <div className="text-center pt-4">
              <p className="text-sm text-[var(--color-text-secondary)]">
                Don't have an account?{' '}
                <button
                  onClick={() => {}}
                  className="text-[var(--color-primary)] hover:text-[var(--color-primary-dark)] font-semibold transition-colors"
                >
                  Sign Up
                </button>
              </p>
            </div>
          </div>
        </div>

        {/* Social Login Options (Optional) */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="mt-6 text-center"
        >
          <p className="text-xs text-[var(--color-text-tertiary)]">
            By continuing, you agree to our Terms & Privacy Policy
          </p>
        </motion.div>
      </motion.div>
    </div>
  );
}
