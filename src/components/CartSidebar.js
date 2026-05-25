import { useCart } from '@/contexts/CartContext'
import { motion, AnimatePresence } from 'framer-motion'

export default function CartSidebar() {
  const { cart, isCartOpen, toggleCart, removeFromCart, updateQuantity, getCartTotal } = useCart()

  const handleWhatsAppOrder = () => {
    const date = new Date().toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' })
    
    let message = `✨ Nouvelle commande SEWIATH\n`
    message += `📅 ${date}\n`
    message += `------------------------------\n\n`
    
    cart.forEach((item, i) => {
      message += `${i + 1}. ${item.name}\n`
      message += `   Qté : ${item.quantity} x ${item.price.toLocaleString()} CFA\n`
      message += `   Sous-total : ${(item.quantity * item.price).toLocaleString()} CFA\n\n`
    })
    
    message += `------------------------------\n`
    message += `TOTAL : ${getCartTotal().toLocaleString()} CFA\n\n`
    message += `Merci pour votre confiance 🤍\n`
    message += `SEWIATH — Crochet artisanal fait main`

    window.open(`https://wa.me/241076481946?text=${encodeURIComponent(message)}`, '_blank')
  }

  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 z-50"
            onClick={toggleCart}
          />
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25 }}
            className="fixed top-0 right-0 w-full max-w-md h-full bg-white shadow-2xl z-50 flex flex-col"
          >
            <div className="p-5 border-b border-warm-fog flex justify-between items-center">
              <h3 className="font-essonnes text-2xl">Panier</h3>
              <button onClick={toggleCart} className="text-2xl hover:text-soldier-green transition">
                &times;
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-5">
              {cart.length === 0 ? (
                <p className="text-center text-coffee/60 py-10">Votre panier est vide</p>
              ) : (
                <div className="space-y-4">
                  {cart.map((item) => (
                    <div key={item.id} className="flex justify-between items-center border-b border-warm-fog pb-3">
                      <div className="flex-1">
                        <p className="font-semibold">{item.name}</p>
                        <p className="text-sm text-coffee/60">{item.price.toLocaleString()} CFA</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          className="w-7 h-7 rounded-full bg-warm-fog/30 hover:bg-warm-fog transition"
                        >
                          -
                        </button>
                        <span className="w-8 text-center">{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="w-7 h-7 rounded-full bg-warm-fog/30 hover:bg-warm-fog transition"
                        >
                          +
                        </button>
                        <button
                          onClick={() => removeFromCart(item.id)}
                          className="ml-2 text-red-400 hover:text-red-600 transition"
                        >
                          <i className="fas fa-trash-alt"></i>
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="p-5 border-t border-warm-fog">
              <div className="flex justify-between mb-4">
                <span className="font-semibold">Total</span>
                <span className="font-bold text-soldier-green text-xl">{getCartTotal().toLocaleString()} CFA</span>
              </div>
              <button
                onClick={handleWhatsAppOrder}
                disabled={cart.length === 0}
                className="w-full py-3 bg-green-500 text-white rounded-full font-semibold hover:bg-green-600 transition disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <i className="fab fa-whatsapp mr-2"></i>
                Commander sur WhatsApp
              </button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}