import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Heart, ShoppingCart } from 'lucide-react';

interface ProductCardProps {
  id: string;
  title: string;
  price: number;
  image: string;
  onFavorite?: (id: string) => void;
  onAddToCart?: (id: string) => void;
  isFavorite?: boolean;
}

export function ProductCard({
  id,
  title,
  price,
  image,
  onFavorite,
  onAddToCart,
  isFavorite = false,
}: ProductCardProps) {
  const [favorite, setFavorite] = useState(isFavorite);

  const handleFavorite = (e: React.MouseEvent) => {
    e.stopPropagation();
    setFavorite(!favorite);
    onFavorite?.(id);
  };

  const handleAddToCart = (e: React.MouseEvent) => {
    e.stopPropagation();
    onAddToCart?.(id);
  };

  return (
    <motion.div
      whileHover={{ y: -4 }}
      whileTap={{ scale: 0.98 }}
      className="relative bg-[var(--color-surface)] rounded-3xl overflow-hidden cursor-pointer"
      style={{
        boxShadow: 'var(--shadow-card)',
      }}
    >
      {/* Image Container */}
      <div className="relative aspect-square overflow-hidden bg-[var(--color-bg-secondary)]">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
        />
        
        {/* Favorite Button */}
        <motion.button
          whileTap={{ scale: 0.9 }}
          onClick={handleFavorite}
          className="absolute top-3 right-3 p-2 rounded-full bg-white/90 dark:bg-black/70 backdrop-blur-sm shadow-lg"
        >
          <Heart
            size={18}
            className={`transition-colors ${
              favorite ? 'fill-red-500 text-red-500' : 'text-gray-600 dark:text-gray-300'
            }`}
          />
        </motion.button>
      </div>

      {/* Product Info */}
      <div className="p-4">
        <h4 className="font-bold text-[var(--color-text-primary)] mb-2 line-clamp-2 min-h-[3rem]">
          {title}
        </h4>
        
        <div className="flex items-center justify-between">
          <span className="text-xl font-bold text-[var(--color-primary)]">
            ${price.toFixed(2)}
          </span>
          
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleAddToCart}
            className="p-2.5 rounded-full bg-[var(--color-primary)] text-white shadow-lg hover:bg-[var(--color-primary-dark)] transition-colors"
          >
            <ShoppingCart size={18} />
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
}
