import { useState } from 'react'
import Head from 'next/head'
import Image from 'next/image'
import { motion } from 'framer-motion'
import { useCart } from '@/contexts/CartContext'
import { products } from '@/data/products'
import SearchBar from '@/components/SearchBar'

export default function Shop() {
  const { addToCart } = useCart()
  const [searchTerm, setSearchTerm] = useState('')
  
  let filteredProducts = products
  if (searchTerm !== '') {
    filteredProducts = products.filter(p =>
      p.name.toLowerCase().includes(searchTerm.toLowerCase())
    )
  }

  const categories = [
    { name: 'Vêtements', icon: '👕' },
    { name: 'Accessoires', icon: '🧣' },
    { name: 'Ensembles', icon: '✨' },
  ]

  return (
    <>
      <Head>
        <title>SEWIATH — Collection | Crochet Artisanal</title>
        <meta name="description" content="Découvrez toutes nos créations uniques faites main au crochet." />
      </Head>

      <main className="min-h-screen bg-cream">
        
        <SearchBar searchTerm={searchTerm} setSearchTerm={setSearchTerm} />

        {/* Hero Section Collection */}
        <section className="relative py-20 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-warm-fog/20 to-transparent" />
          <div className="container-custom relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="text-center max-w-3xl mx-auto"
            >
              <h1 className="font-essonnes text-6xl md:text-7xl text-coffee mb-4">Collection</h1>
              <p className="font-parlare text-coffee/60 text-lg">
                Explorez notre gamme de créations uniques, chaque pièce est pensée et réalisée à la main avec une attention particulière aux détails.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Catégories */}
        <section className="container-custom py-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {categories.map((cat, index) => (
              <motion.div
                key={cat.name}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="bg-white rounded-3xl p-6 text-center shadow-sm hover:shadow-md transition-all duration-300 border border-warm-fog/30"
              >
                <div className="text-5xl mb-3">{cat.icon}</div>
                <h3 className="font-essonnes text-2xl text-coffee">{cat.name}</h3>
                <p className="font-parlare text-coffee/50">{cat.count} articles</p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Grille des produits */}
        <section className="container-custom py-12">
          <div className="flex justify-between items-center mb-8 flex-wrap gap-4">
            <h2 className="font-essonnes text-3xl md:text-4xl text-coffee">
              {searchTerm ? `Résultats pour "${searchTerm}"` : 'Nos créations disponible (sur commande)'}
            </h2>
            <p className="font-parlare text-coffee/50">
              {filteredProducts.length} article{filteredProducts.length > 1 ? 's' : ''}
            </p>
          </div>

          {filteredProducts.length === 0 ? (
            <div className="text-center py-20 bg-white/50 rounded-3xl">
              <p className="font-parlare text-coffee/60">Aucun produit trouvé pour "{searchTerm}"</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {filteredProducts.map((product, index) => (
                <motion.div
                  key={product.id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.05 }}
                  whileHover={{ y: -10 }}
                  className="group"
                >
                  {/* La carte entière est relative pour que l'overlay couvre tout */}
                  <div className="relative bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500 border border-warm-fog/30">

                    {/* Overlay gradient sur TOUTE la carte — sans flou */}
                    <div
                      className="absolute inset-0 z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none rounded-3xl"
                      style={{
                        background: 'linear-gradient(135deg, rgba(221,211,201,0.50) 0%, rgba(236,196,195,0.45) 50%, rgba(185,125,123,0.40) 100%)',
                      }}
                    />

                    {/* Zone image */}
                    <div className="overflow-hidden bg-gradient-to-br from-warm-fog/20 to-cream h-72 flex items-center justify-center p-6">
                      <motion.div
                        whileHover={{ scale: 1.08 }}
                        transition={{ duration: 0.4 }}
                        className="w-full h-full flex items-center justify-center"
                      >
                        <Image
                          src={product.image}
                          alt={product.name}
                          width={220}
                          height={220}
                          className="object-contain h-full w-auto drop-shadow-md"
                          unoptimized={product.image.includes('placehold')}
                        />
                      </motion.div>
                      {product.bestseller && (
                        <div className="absolute top-4 right-4 z-20 bg-soldier-green text-white text-xs px-3 py-1 rounded-full font-parlare">
                          ★ Bestseller
                        </div>
                      )}
                    </div>
                    
                    {/* Infos produit */}
                    <div className="p-5 text-center">
                      <h3 className="font-semibold text-lg text-coffee group-hover:text-soldier-green transition-colors duration-300">
                        {product.name}
                      </h3>
                      <p className="text-coffee/40 text-sm font-parlare mt-1">Crochet main</p>
                      <div className="flex items-center justify-center gap-2 mt-3">
                        <span className="text-2xl font-bold text-soldier-green">
                          {product.price.toLocaleString()}
                        </span>
                        <span className="text-sm text-coffee/50">CFA</span>
                      </div>
                      <button
                        onClick={() => addToCart(product)}
                        className="mt-5 w-full py-3 bg-coffee/5 text-coffee rounded-xl text-sm font-parlare font-semibold hover:bg-soldier-green hover:text-white transition-all duration-300"
                      >
                        Ajouter au panier
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </section>

        {/* Section inspiration */}
        <section className="relative py-20 mt-12 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-soldier-green/5 to-berry-good/5" />
          <div className="container-custom relative z-10">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5 }}
                viewport={{ once: true }}
              >
                <h2 className="font-essonnes text-4xl md:text-5xl text-coffee mb-4">
                  Fait main avec passion
                </h2>
                <p className="font-parlare text-coffee/60 leading-relaxed mb-6">
                  Chaque création SEWIATH est une pièce unique, tissée avec patience et amour. 
                  Derrière chaque maille, il y a du temps, du soin et une attention particulière aux détails.
                </p>
                <div className="flex gap-3">
                  <span className="px-4 py-2 bg-white rounded-full text-sm font-parlare text-coffee shadow-sm">🧶 Laine de qualité</span>
                  <span className="px-4 py-2 bg-white rounded-full text-sm font-parlare text-coffee shadow-sm">✨ Pièce unique</span>
                  <span className="px-4 py-2 bg-white rounded-full text-sm font-parlare text-coffee shadow-sm">💝 Fait main</span>
                </div>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5 }}
                viewport={{ once: true }}
                className="relative"
              >
                <div className="bg-white/50 backdrop-blur-sm rounded-3xl p-8 text-center border border-warm-fog/30">
                  <p className="font-essonnes text-6xl mb-3">🧶</p>
                  <p className="font-parlare text-coffee/70 italic">
                    "Le crochet, c'est l'art de transformer un fil en bonheur"
                  </p>
                  <p className="font-parlare text-coffee/50 text-sm mt-3">— SEWIATH</p>
                </div>
              </motion.div>
            </div>
          </div>
        </section>
      </main>
    </>
  )
}
