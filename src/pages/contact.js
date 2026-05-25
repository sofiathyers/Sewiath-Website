import Head from 'next/head'
import { motion } from 'framer-motion'
import { useState } from 'react'

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' })

  const handleSubmit = (e) => {
    e.preventDefault()
    window.location.href = `mailto:adissasofia445@gmail.com?subject=Message de ${formData.name}&body=${formData.message}%0A%0ARépondre à : ${formData.email}`
  }

  return (
    <>
      <Head>
        <title>SEWIATH — Contact</title>
        <meta name="description" content="Contactez SEWIATH pour toute question sur nos créations en crochet." />
      </Head>

      <main className="pt-32 pb-20 container-custom">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-5xl mx-auto"
        >
          <h1 className="font-essonnes text-5xl text-center mb-12">Contact</h1>
          
          <div className="grid md:grid-cols-2 gap-8 bg-white rounded-3xl p-8 shadow-sm border border-warm-fog">
            <div>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-coffee mb-1 font-parlare">Votre nom</label>
                  <input
                    type="text"
                    required
                    className="w-full p-3 border border-warm-fog rounded-xl focus:outline-none focus:border-soldier-green"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  />
                </div>
                <div>
                  <label className="block text-coffee mb-1 font-parlare">Email</label>
                  <input
                    type="email"
                    required
                    className="w-full p-3 border border-warm-fog rounded-xl focus:outline-none focus:border-soldier-green"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  />
                </div>
                <div>
                  <label className="block text-coffee mb-1 font-parlare">Message</label>
                  <textarea
                    rows="5"
                    required
                    className="w-full p-3 border border-warm-fog rounded-xl focus:outline-none focus:border-soldier-green"
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  ></textarea>
                </div>
                <button type="submit" className="btn-primary w-full">
                  Envoyer
                </button>
              </form>
            </div>

            <div className="space-y-6">
              <div>
                <h3 className="font-essonnes text-xl mb-2">📍 Adresse</h3>
                <p className="text-coffee/70">Baraka<br />Libreville, Gabon</p>
              </div>
              <div>
                <h3 className="font-essonnes text-xl mb-2">📧 Email</h3>
                <a 
                  href="mailto:adissasofia445@gmail.com" 
                  className="text-coffee/70 hover:text-soldier-green transition underline"
                >
                  adissasofia445@gmail.com
                </a>
              </div>
              <div>
                <h3 className="font-essonnes text-xl mb-2">📱 Réseaux</h3>
                <div className="flex gap-4">
                  <a href="https://www.instagram.com/sewiathofficiel" target="_blank" rel="noopener noreferrer" className="text-2xl text-coffee hover:text-soldier-green transition">
                    <i className="fab fa-instagram"></i>
                  </a>
                  <a href="https://www.tiktok.com/@sewiathofficiel" target="_blank" rel="noopener noreferrer" className="text-2xl text-coffee hover:text-soldier-green transition">
                    <i className="fab fa-tiktok"></i>
                  </a>
                  <a href="https://wa.me/241076481946" target="_blank" rel="noopener noreferrer" className="text-2xl text-coffee hover:text-soldier-green transition">
                    <i className="fab fa-whatsapp"></i>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </main>
    </>
  )
}