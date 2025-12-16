import { motion } from 'framer-motion';

const variants = {
  default: 'bg-white/5 backdrop-blur-xl border border-white/10',
  glass: 'glass-card',
  gradient: 'bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl border border-white/10',
  solid: 'bg-gray-800/90 border border-gray-700',
};

export default function Card({
  children,
  variant = 'default',
  className = '',
  hover = true,
  onClick,
  padding = 'p-6',
  animate = true,
  ...props
}) {
  const baseClasses = [
    'rounded-2xl overflow-hidden',
    variants[variant],
    padding,
    hover && 'hover:border-white/20 hover:shadow-xl hover:shadow-orange-500/5 transition-all duration-300',
    onClick && 'cursor-pointer',
    className,
  ].filter(Boolean).join(' ');

  if (animate) {
    return (
      <motion.div
        onClick={onClick}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        whileHover={hover ? { y: -5, scale: 1.01 } : {}}
        transition={{ type: 'spring', stiffness: 300, damping: 20 }}
        className={baseClasses}
        {...props}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <div onClick={onClick} className={baseClasses} {...props}>
      {children}
    </div>
  );
}

export function CardHeader({ children, className = '' }) {
  return (
    <div className={['border-b border-white/10 pb-4 mb-4', className].join(' ')}>
      {children}
    </div>
  );
}

export function CardTitle({ children, className = '' }) {
  return (
    <h3 className={['text-xl font-bold text-white', className].join(' ')}>
      {children}
    </h3>
  );
}

export function CardContent({ children, className = '' }) {
  return (
    <div className={['text-gray-300', className].join(' ')}>
      {children}
    </div>
  );
}
