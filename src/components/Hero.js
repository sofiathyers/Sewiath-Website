import { motion } from 'framer-motion'
import { useCart } from '@/contexts/CartContext'
import Image from 'next/image'

export default function Hero({ product }) {
  const { addToCart } = useCart()

  const getThemeClass = () => {
    switch(product.colorTheme) {
      case 'sage': return 'border-soldier-green/20 shadow-soldier-green/20'
      case 'berry': return 'border-berry-good/20 shadow-berry-good/20'
      case 'mocha': return 'border-coffee/20 shadow-coffee/20'
      default: return 'border-soldier-green/20'
    }
  }

  return (
    <section className="pt-32 pb-12 container-custom">
      <motion.div
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className={`bg-white rounded-3xl shadow-xl border overflow-hidden flex flex-col md:flex-row ${getThemeClass()}`}
      >
        <div className="md:flex-1 bg-warm-fog/20 flex items-center justify-center p-8">
          <div className="relative w-full h-80 md:h-96">
            <Image
              src={product.image}
              alt={product.name}
              fill
              className="object-contain drop-shadow-xl"
            />
          </div>
        </div>
        <div className="md:flex-1 p-8 md:p-12 flex flex-col justify-center">
          <h2 className="font-essonnes text-4xl md:text-5xl mb-2">{product.name}</h2>
          <p className="text-coffee/70 mb-4 font-parlare">Pièce unique, crochet main</p>
          <div className="text-4xl font-bold text-soldier-green mb-6">{product.price.toLocaleString()} CFA</div>
          <button onClick={() => addToCart(product)} className="btn-primary self-start">
            ADD TO CART
          </button>
        </div>
      </motion.div>
    </section>
  )
}