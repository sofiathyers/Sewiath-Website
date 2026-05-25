import { useCart } from '@/contexts/CartContext'
import Image from 'next/image'
import { motion } from 'framer-motion'

export default function ProductCard({ product, onProductClick }) {
  const { addToCart } = useCart()

  return (
    <motion.div
      whileHover={{ y: -8 }}
      transition={{ duration: 0.2 }}
      className="bg-white rounded-2xl overflow-hidden border border-warm-fog/30 cursor-pointer card-hover group"
      onClick={() => onProductClick?.(product)}
    >
      {/* Zone image avec overlay gradient au hover */}
      <div className="relative bg-warm-fog/20 h-56 flex items-center justify-center p-4">
        <Image
          src={product.image}
          alt={product.name}
          width={200}
          height={200}
          className="object-contain h-full w-auto"
        />

        {/* Overlay gradient palette — apparaît au hover */}
        <div
          className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
          style={{
            background: 'linear-gradient(135deg, rgba(221,211,201,0.72) 0%, rgba(236,196,195,0.65) 50%, rgba(185,125,123,0.58) 100%)',
            backdropFilter: 'blur(2px)',
            WebkitBackdropFilter: 'blur(2px)',
          }}
        />
      </div>

      <div className="p-4">
        <h3 className="font-semibold text-lg">{product.name}</h3>
        <p className="text-soldier-green font-bold mt-1">{product.price.toLocaleString()} CFA</p>
        <button
          onClick={(e) => {
            e.stopPropagation()
            addToCart(product)
          }}
          className="mt-3 w-full py-2 bg-warm-fog/50 rounded-full text-sm font-parlare hover:bg-warm-fog transition"
        >
          Ajouter au panier
        </button>
      </div>
    </motion.div>
  )
}
