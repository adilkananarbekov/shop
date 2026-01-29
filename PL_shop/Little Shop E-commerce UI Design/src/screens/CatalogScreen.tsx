import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Search, SlidersHorizontal, Bell, Sparkles } from 'lucide-react';
import { ProductCard } from '../components/design-system/ProductCard';
import { BottomNavigation } from '../components/BottomNavigation';
import { useTheme } from '../context/ThemeContext';

const PRODUCTS = [
  {
    id: '1',
    title: 'Premium Wireless Headphones',
    price: 299.99,
    image: 'https://images.unsplash.com/photo-1695634463848-4db4e47703a4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3aXJlbGVzcyUyMGhlYWRwaG9uZXMlMjB3aGl0ZXxlbnwxfHx8fDE3Njk1ODM2MDd8MA&ixlib=rb-4.1.0&q=80&w=1080',
  },
  {
    id: '2',
    title: 'Luxury Smart Watch',
    price: 449.00,
    image: 'https://images.unsplash.com/photo-1742631193849-acc045ea5890?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjB3YXRjaCUyMGVsZWdhbnR8ZW58MXx8fHwxNzY5NjIxNzczfDA&ixlib=rb-4.1.0&q=80&w=1080',
  },
  {
    id: '3',
    title: 'Minimalist Sneakers',
    price: 129.99,
    image: 'https://images.unsplash.com/photo-1631984564919-1f6b2313a71c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaW5pbWFsaXN0JTIwc25lYWtlcnMlMjBwcm9kdWN0fGVufDF8fHx8MTc2OTY3ODg3NXww&ixlib=rb-4.1.0&q=80&w=1080',
  },
  {
    id: '4',
    title: 'Modern Camera Kit',
    price: 899.00,
    image: 'https://images.unsplash.com/photo-1682459155693-5c4427c6abb1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBjYW1lcmElMjBwcm9kdWN0fGVufDF8fHx8MTc2OTY3ODg3Nnww&ixlib=rb-4.1.0&q=80&w=1080',
  },
  {
    id: '5',
    title: 'Smartphone Pro Max',
    price: 1199.00,
    image: 'https://images.unsplash.com/photo-1645680918048-ef0409ead1cd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzbWFydHBob25lJTIwbW9kZXJuJTIwbWluaW1hbHxlbnwxfHx8fDE3Njk2Nzg4NzZ8MA&ixlib=rb-4.1.0&q=80&w=1080',
  },
  {
    id: '6',
    title: 'Designer Backpack',
    price: 189.99,
    image: 'https://images.unsplash.com/photo-1512580770426-cbed71c40e94?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaW5pbWFsJTIwbW9kZXJuJTIwcHJvZHVjdHxlbnwxfHx8fDE3Njk2Nzg4NzR8MA&ixlib=rb-4.1.0&q=80&w=1080',
  },
];

export function CatalogScreen() {
  const [searchQuery, setSearchQuery] = useState('');
  const { isDark, toggleTheme } = useTheme();

  return (
    <div className="min-h-screen w-full max-w-md mx-auto bg-[var(--color-bg-primary)] pb-24">
      {/* Header */}
      <div className="sticky top-0 z-40 bg-[var(--color-bg-primary)] border-b border-[var(--color-border)]">
        <div className="px-5 pt-14 pb-4">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-2xl font-bold text-[var(--color-text-primary)]">Discover</h2>
              <p className="text-sm text-[var(--color-text-secondary)] mt-1">Find your perfect item</p>
            </div>
            <div className="flex items-center gap-3">
              <button
                onClick={toggleTheme}
                className="p-2 rounded-full bg-[var(--color-bg-secondary)] text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] transition-colors"
              >
                {isDark ? '☀️' : '🌙'}
              </button>
              <button className="p-2 rounded-full bg-[var(--color-bg-secondary)] text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] transition-colors relative">
                <Bell size={20} />
                <span className="absolute top-1 right-1 w-2 h-2 bg-[var(--color-error)] rounded-full"></span>
              </button>
            </div>
          </div>

          {/* Search Bar */}
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-[var(--color-text-tertiary)]" size={20} />
            <input
              type="text"
              placeholder="Search products..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-12 py-3.5 rounded-2xl bg-[var(--color-bg-secondary)] border-2 border-transparent text-[var(--color-text-primary)] placeholder:text-[var(--color-text-tertiary)] focus:outline-none focus:border-[var(--color-primary)] transition-all"
              style={{
                boxShadow: 'var(--shadow-neu-inset)',
              }}
            />
            <button className="absolute right-4 top-1/2 -translate-y-1/2 text-[var(--color-text-tertiary)] hover:text-[var(--color-text-primary)] transition-colors">
              <SlidersHorizontal size={20} />
            </button>
          </div>
        </div>
      </div>

      {/* Promo Banner */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mx-5 mt-6 p-6 rounded-3xl relative overflow-hidden"
        style={{
          background: 'linear-gradient(135deg, #00BFA5 0%, #00897B 100%)',
          boxShadow: 'var(--shadow-elevated)',
        }}
      >
        <div className="relative z-10">
          <div className="flex items-center gap-2 mb-2">
            <Sparkles size={20} className="text-white" />
            <span className="text-white text-sm font-semibold">SPECIAL OFFER</span>
          </div>
          <h3 className="text-white text-xl font-bold mb-1">Get 25% Off</h3>
          <p className="text-white/90 text-sm">On your first purchase</p>
        </div>
        <motion.div
          className="absolute -right-8 -bottom-8 w-32 h-32 rounded-full bg-white/10"
          animate={{
            scale: [1, 1.1, 1],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      </motion.div>

      {/* Products Grid */}
      <div className="px-5 mt-8">
        <div className="flex items-center justify-between mb-5">
          <h3 className="text-lg font-bold text-[var(--color-text-primary)]">Featured Products</h3>
          <button className="text-sm text-[var(--color-primary)] font-semibold">See all</button>
        </div>

        <div className="grid grid-cols-2 gap-4 pb-4">
          {PRODUCTS.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <ProductCard
                {...product}
                onFavorite={(id) => console.log('Favorite:', id)}
                onAddToCart={(id) => console.log('Add to cart:', id)}
              />
            </motion.div>
          ))}
        </div>
      </div>

      {/* Bottom Navigation */}
      <BottomNavigation />
    </div>
  );
}
