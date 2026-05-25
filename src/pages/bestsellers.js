import { useState, useEffect } from 'react'
import Head from 'next/head'
import Image from 'next/image'
import { motion } from 'framer-motion'
import { useCart } from '@/contexts/CartContext'
import { products } from '@/data/products'
import SearchBar from '@/components/SearchBar'

// Fonction pour extraire la couleur dominante
const getDominantColor = (imageUrl, callback) => {
  const img = new window.Image()
  img.crossOrigin = 'Anonymous'
  img.src = imageUrl
  img.onload = () => {
    const canvas = document.createElement('canvas')
    canvas.width = img.width
    canvas.height = img.height
    const ctx = canvas.getContext('2d')
    ctx.drawImage(img, 0, 0)
    const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height).data
    
    let r = 0, g = 0, b = 0
    let count = 0
    for (let i = 0; i < imageData.length; i += 4) {
      r += imageData[i]
      g += imageData[i + 1]
      b += imageData[i + 2]
      count++
    }
    r = Math.floor(r / count)
    g = Math.floor(g / count)
    b = Math.floor(b / count)
    
    callback(`rgb(${r}, ${g}, ${b})`)
  }
}

export default function Bestsellers() {
  const { addToCart } = useCart()
  const [dominantColor, setDominantColor] = useState('#758F67')
  const [isLoading, setIsLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  
  const featuredProduct = products.find(p => p.id === 1)
  let otherBestsellers = products.filter(p => p.bestseller === true && p.id !== 1)
  
  // Filtrer les produits par recherche
  if (searchTerm !== '') {
    otherBestsellers = otherBestsellers.filter(p =>
      p.name.toLowerCase().includes(searchTerm.toLowerCase())
    )
  }

  useEffect(() => {
    if (featuredProduct?.image) {
      getDominantColor(featuredProduct.image, (color) => {
        setDominantColor(color)
        setIsLoading(false)
      })
    } else {
      setIsLoading(false)
    }
  }, [featuredProduct])

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-cream">
        <div className="w-12 h-12 border-4 border-soldier-green border-t-transparent rounded-full animate-spin"></div>
      </div>
    )
  }

  return (
    <>
      <Head>
        <title>SEWIATH — Bestsellers | Crochet Artisanal</title>
        <meta name="description" content="Découvrez nos produits les plus populaires, faits main au crochet avec passion." />
      </Head>

      <main className="min-h-screen bg-cream">
        
        {/* Barre de recherche (identique sur Shop et Bestsellers) */}
        <SearchBar searchTerm={searchTerm} setSearchTerm={setSearchTerm} />

        {/* Hero Section style Starbucks - intégrée à la page */}
        <section className="relative w-full min-h-[600px] flex items-center overflow-hidden px-4 pt-24 pb-16">
          
          {/* Partie gauche : blanche avec taches de couleur */}
          <div className="absolute left-0 top-0 w-full lg:w-1/2 h-full bg-white z-0">
            {/* Taches de couleur floues */}
            <div 
              className="absolute top-10 left-10 w-64 h-64 rounded-full blur-3xl opacity-30"
              style={{ backgroundColor: dominantColor }}
            />
            <div 
              className="absolute bottom-20 right-10 w-80 h-80 rounded-full blur-3xl opacity-20"
              style={{ backgroundColor: dominantColor }}
            />
            <div 
              className="absolute top-1/2 left-1/3 w-40 h-40 rounded-full blur-2xl opacity-25"
              style={{ backgroundColor: dominantColor }}
            />
          </div>

          {/* Partie droite : colorée (couleur dominante) */}
          <div 
            className="absolute right-0 top-0 w-full lg:w-1/2 h-full z-0"
            style={{ backgroundColor: dominantColor }}
          >
            {/* Cercles décoratifs plus clairs */}
            <div className="absolute top-20 right-20 w-72 h-72 rounded-full blur-3xl opacity-30 bg-white/30" />
            <div className="absolute bottom-10 left-10 w-96 h-96 rounded-full blur-3xl opacity-20 bg-white/20" />
          </div>

          {/* Contenu principal (au-dessus des fonds) */}
          <div className="relative z-10 max-w-7xl mx-auto w-full">
            <div className="flex flex-col lg:flex-row items-center">
              
              {/* Partie gauche : Texte et boutons */}
              <div className="lg:w-1/2 pr-0 lg:pr-16 text-center lg:text-left mb-10 lg:mb-0">
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5 }}
                >
                  <h1 className="font-essonnes text-5xl lg:text-7xl mb-3 text-coffee">
                    {featuredProduct.name}
                  </h1>
                  <p className="font-parlare text-coffee/50 text-lg mb-2">
                    Crochet main • Pièce unique
                  </p>
                  
                  <div className="text-5xl lg:text-6xl font-bold mt-6 mb-8" style={{ color: dominantColor }}>
                    {featuredProduct.price.toLocaleString()} CFA
                  </div>

                  <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => addToCart(featuredProduct)}
                      className="px-10 py-4 rounded-full font-parlare font-semibold text-white text-lg transition-all duration-300 shadow-xl hover:shadow-2xl"
                      style={{ backgroundColor: dominantColor }}
                    >
                      ADD TO CART
                    </motion.button>
                    
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => window.location.href = '/'}
                      className="px-10 py-4 rounded-full font-parlare font-semibold text-lg transition-all duration-300 bg-gray-100 text-gray-600 hover:bg-gray-200"
                    >
                      VIEW CART
                    </motion.button>
                  </div>
                </motion.div>
              </div>

              {/* Partie droite : Image du produit (dans la zone colorée) */}
              <div className="lg:w-1/2 flex justify-center items-center">
                <motion.div
                  initial={{ scale: 0.9, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 0.5, delay: 0.2 }}
                  className="relative w-full max-w-md"
                >
                  <Image
                    src={featuredProduct.image}
                    alt={featuredProduct.name}
                    width={500}
                    height={500}
                    className="w-full h-auto object-contain drop-shadow-2xl"
                    priority
                  />
                </motion.div>
              </div>
            </div>
          </div>
        </section>

        {/* Grille des autres bestsellers */}
        <section className="container-custom py-16">
          <h2 className="font-essonnes text-3xl md:text-4xl text-center mb-12">
            ✨ Autres douceurs faites main
          </h2>
          
          {otherBestsellers.length === 0 ? (
            <div className="text-center py-12">
              <p className="font-parlare text-coffee/60">Aucun produit trouvé pour "{searchTerm}"</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {otherBestsellers.map((product, index) => (
                <motion.div
                  key={product.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  whileHover={{ y: -8 }}
                  className="bg-white rounded-2xl overflow-hidden border border-warm-fog/30 shadow-sm hover:shadow-xl transition-all duration-300 cursor-pointer"
                  onClick={() => window.location.href = '/'}
                >
                  <div className="bg-warm-fog/20 h-64 flex items-center justify-center p-4">
                    <Image
                      src={product.image}
                      alt={product.name}
                      width={200}
                      height={200}
                      className="object-contain h-full w-auto"
                    />
                  </div>
                  <div className="p-5">
                    <h3 className="font-semibold text-lg">{product.name}</h3>
                    <p className="text-soldier-green font-bold mt-1">{product.price.toLocaleString()} CFA</p>
                    <button
                      onClick={(e) => {
                        e.stopPropagation()
                        addToCart(product)
                      }}
                      className="mt-4 w-full py-2 bg-warm-fog/50 rounded-full text-sm font-parlare hover:bg-warm-fog transition"
                    >
                      Ajouter au panier
                    </button>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </section>
      </main>
    </>
  )
}