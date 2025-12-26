import { motion } from 'framer-motion'

export default function Button({ children, variant = 'primary', size = 'md', className = '', ...props }) {
  const baseStyles =
    'font-medium rounded-lg transition-all inline-flex items-center justify-center gap-2 font-body'

  const variants = {
    primary:
      'bg-blue-600 text-white hover:bg-blue-700 shadow-md hover:shadow-lg',
    outline:
      'border border-[rgb(var(--border-color))] text-[rgb(var(--text-primary))] hover:border-blue-600 hover:text-blue-600',
  }

  const sizes = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-6 py-3 text-base',
    lg: 'px-8 py-4 text-lg',
  }

  const Component = props.href ? 'a' : 'button'

  return (
    <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
      <Component
        className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}
        {...props}
      >
        {children}
      </Component>
    </motion.div>
  )
}
