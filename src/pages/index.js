import { useState, useEffect, useRef } from 'react'
import Head from 'next/head'
import Image from 'next/image'
import Link from 'next/link'
import { motion, useInView } from 'framer-motion'
import { useCart } from '@/contexts/CartContext'
import { useTheme } from '@/contexts/ThemeContext'
import { products } from '@/data/products'
import SearchBar from '@/components/SearchBar'

const themeColors = {
  sage:  { primary: 'rgb(117,143,103)' },
  berry: { primary: 'rgb(185,125,120)' },
  mocha: { primary: 'rgb(92,64,51)'    },
}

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
    const data = ctx.getImageData(0, 0, canvas.width, canvas.height).data
    let r = 0, g = 0, b = 0, count = 0
    for (let i = 0; i < data.length; i += 4) { r += data[i]; g += data[i+1]; b += data[i+2]; count++ }
    callback(`rgb(${Math.floor(r/count)},${Math.floor(g/count)},${Math.floor(b/count)})`)
  }
  img.onerror = () => callback(null)
}

function FadeInSection({ children, className = '', delay = 0 }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

export default function Home() {
  const { addToCart } = useCart()
  const { setDominantColor: setGlobalColor } = useTheme()
  const [dominantColor, setDominantColor] = useState('rgb(117,143,103)')
  const [isLoading, setIsLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')

  const featuredProduct = products.find(p => p.id === 1)
  const theme = themeColors[featuredProduct?.colorTheme] ?? themeColors.sage
  const bestsellers = products.filter(p => p.bestseller && p.id !== 1)
  const collection  = products.filter(p => !p.bestseller)
  const filteredBestsellers = searchTerm
    ? bestsellers.filter(p => p.name.toLowerCase().includes(searchTerm.toLowerCase()))
    : bestsellers

  useEffect(() => {
    if (featuredProduct?.image) {
      getDominantColor(featuredProduct.image, (color) => {
        const final = color || theme.primary
        setDominantColor(final)
        setGlobalColor(final)
        setIsLoading(false)
      })
    } else {
      setDominantColor(theme.primary)
      setGlobalColor(theme.primary)
      setIsLoading(false)
    }
  }, [featuredProduct])

  const colorStr   = dominantColor
  const colorLight = dominantColor.replace('rgb(', 'rgba(').replace(')', ',0.15)')
  const colorMid   = dominantColor.replace('rgb(', 'rgba(').replace(')', ',0.35)')
  const colorGlow  = dominantColor.replace('rgb(', 'rgba(').replace(')', ',0.25)')
  const colorDark  = dominantColor.replace('rgb(', 'rgba(').replace(')', ',0.40)')

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white">
        <div className="w-12 h-12 border-4 border-t-transparent rounded-full animate-spin"
          style={{ borderColor: `${theme.primary} transparent transparent transparent` }} />
      </div>
    )
  }

  return (
    <>
      <Head>
        <title>SEWIATH — Crochet Artisanal</title>
        <meta name="description" content="Pièces uniques en crochet fait main, avec amour." />
      </Head>

      <main className="min-h-screen overflow-x-hidden" style={{ backgroundColor: '#fff' }}>
        <SearchBar searchTerm={searchTerm} setSearchTerm={setSearchTerm} />

        {/* ══════════════════════════════════════════════════
            SECTION 1 — HERO
        ══════════════════════════════════════════════════ */}
        <section
          id="bestseller"
          className="relative w-full min-h-screen flex items-center overflow-hidden"
          style={{
            background: `linear-gradient(135deg, #ffffff 0%, ${colorLight} 50%, ${colorMid} 100%)`,
          }}
        >
          {/* Nuages */}
          <div className="absolute top-[-80px] right-[-60px] w-[500px] h-[500px] rounded-full blur-[120px] opacity-40 pointer-events-none"
            style={{ backgroundColor: colorStr }} />
          <div className="absolute top-[30%] right-[5%] w-[350px] h-[350px] rounded-full blur-[100px] opacity-30 pointer-events-none"
            style={{ backgroundColor: colorStr }} />
          <div className="absolute bottom-[-60px] left-[-40px] w-[400px] h-[400px] rounded-full blur-[110px] opacity-25 pointer-events-none"
            style={{ backgroundColor: colorStr }} />
          <div className="absolute top-[20%] left-[10%] w-[200px] h-[200px] rounded-full blur-[80px] opacity-20 pointer-events-none"
            style={{ backgroundColor: colorStr }} />

          <div className="relative z-10 max-w-7xl mx-auto w-full px-6 pt-28 pb-10 lg:py-0">
            <div className="flex flex-col lg:flex-row items-center lg:items-stretch min-h-[90vh] lg:min-h-screen">

              {/* GAUCHE : texte */}
              <div className="lg:w-[48%] flex flex-col justify-center text-center lg:text-left pb-10 lg:pb-0 lg:pr-8">
                <motion.div
                  initial={{ opacity: 0, x: -30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                >
                  <div className="inline-flex items-center gap-2 mb-6 px-4 py-1.5 rounded-full text-sm font-parlare bg-white/60 backdrop-blur-sm"
                    style={{ color: colorStr, border: `1px solid ${colorLight}` }}>
                    <span className="w-2 h-2 rounded-full" style={{ backgroundColor: colorStr }} />
                    Best-seller de la semaine
                  </div>

                  <h1 className="font-essonnes text-6xl lg:text-8xl leading-none text-coffee mb-1">
                    CROCHET
                  </h1>
                  <h1 className="font-essonnes text-6xl lg:text-8xl leading-none mb-6"
                    style={{ color: colorStr }}>
                    FOLDER SHORT
                  </h1>

                  <p className="font-parlare text-coffee/60 text-base mb-8 max-w-xs mx-auto lg:mx-0">
                    Le Crochet Folder Short incarne la délicatesse artisanale. Fait main avec passion, chaque pièce est unique.
                  </p>

                  <div className="text-5xl lg:text-6xl font-bold mb-10" style={{ color: colorStr }}>
                    {featuredProduct.price.toLocaleString()} CFA
                  </div>

                  <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                    <motion.button
                      whileHover={{ scale: 1.03 }}
                      whileTap={{ scale: 0.97 }}
                      onClick={() => addToCart(featuredProduct)}
                      className="px-10 py-4 rounded-full font-parlare font-semibold text-white text-lg shadow-xl transition-all duration-300"
                      style={{ backgroundColor: colorStr, boxShadow: `0 8px 30px ${colorGlow}` }}
                    >
                      ADD TO CART
                    </motion.button>
                    <motion.button
                      whileHover={{ scale: 1.03 }}
                      whileTap={{ scale: 0.97 }}
                      onClick={() => window.location.href = '/shop'}
                      className="px-10 py-4 rounded-full font-parlare font-semibold text-lg transition-all duration-300 bg-white/60 backdrop-blur-sm text-coffee/70 hover:bg-white"
                    >
                      View Cart
                    </motion.button>
                  </div>
                </motion.div>
              </div>

              {/* DROITE : image */}
              <div className="lg:w-[52%] relative flex items-center justify-center min-h-[50vh] lg:min-h-screen">
                <motion.div
                  initial={{ opacity: 0, y: 40, scale: 0.9 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ duration: 0.8, delay: 0.25, type: 'spring', stiffness: 100, damping: 18 }}
                  className="relative w-full max-w-[520px]"
                  style={{ filter: `drop-shadow(0 40px 60px ${colorGlow}) drop-shadow(0 10px 20px rgba(0,0,0,0.08))` }}
                >
                  <Image
                    src={featuredProduct.image}
                    alt={featuredProduct.name}
                    width={560}
                    height={640}
                    className="w-full h-auto object-contain"
                    priority
                    style={{ transform: 'rotate(3deg) scale(1.04)' }}
                    unoptimized={featuredProduct.image?.includes('placehold')}
                  />
                </motion.div>

                {/* Labels flottants */}
                <motion.div
                  initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: 0.9 }}
                  className="absolute top-[30%] right-4 lg:right-0 flex items-center gap-2"
                >
                  <div className="w-2 h-2 rounded-full" style={{ backgroundColor: colorStr }} />
                  <div className="w-16 h-px" style={{ backgroundColor: colorStr }} />
                  <span className="font-parlare text-sm text-coffee/70 bg-white/50 backdrop-blur-sm px-2 py-0.5 rounded">Fait main</span>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: 1.0 }}
                  className="absolute bottom-[35%] right-4 lg:right-0 flex items-center gap-2"
                >
                  <div className="w-2 h-2 rounded-full" style={{ backgroundColor: colorStr }} />
                  <div className="w-16 h-px" style={{ backgroundColor: colorStr }} />
                  <span className="font-parlare text-sm text-coffee/70 bg-white/50 backdrop-blur-sm px-2 py-0.5 rounded">Pièce unique</span>
                </motion.div>
              </div>
            </div>
          </div>

          {/* Scroll indicator */}
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }}
            transition={{ delay: 1.2 }}
            className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-10"
          >
            <span className="font-parlare text-xs tracking-widest text-coffee/40">SCROLL</span>
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ repeat: Infinity, duration: 1.6, ease: 'easeInOut' }}
              className="w-0.5 h-8 rounded-full"
              style={{ backgroundColor: colorMid }}
            />
          </motion.div>
        </section>

        {/* ══════════════════════════════════════════════════
            SECTION 2 — AUTRES BESTSELLERS
        ══════════════════════════════════════════════════ */}
        <section id="more-bestsellers" className="bg-white py-24 px-4">
          <FadeInSection>
            <h2 className="font-essonnes text-4xl md:text-5xl text-center text-coffee mb-3">
              ✨ Autres douceurs faites main
            </h2>
            <p className="font-parlare text-center text-coffee/40 mb-14">Nos pièces coup de cœur</p>
          </FadeInSection>
          {filteredBestsellers.length === 0 ? (
            <p className="font-parlare text-center text-coffee/50">Aucun produit pour « {searchTerm} »</p>
          ) : (
            <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {filteredBestsellers.map((product, i) => (
                <FadeInSection key={product.id} delay={i * 0.08}>
                  <motion.div
                    whileHover={{ y: -8 }}
                    className="bg-white rounded-3xl overflow-hidden border transition-all duration-300 cursor-pointer group hover:shadow-2xl"
                    style={{ borderColor: colorLight }}
                    onClick={() => window.location.href = '/shop'}
                  >
                    <div className="h-60 flex items-center justify-center p-5 transition-all duration-500"
                      style={{ backgroundColor: colorLight }}>
                      <Image
                        src={product.image} alt={product.name}
                        width={200} height={200}
                        className="object-contain h-full w-auto group-hover:scale-105 transition-transform duration-500"
                        unoptimized={product.image?.includes('placehold')}
                      />
                    </div>
                    <div className="p-5">
                      <h3 className="font-essonnes text-lg text-coffee">{product.name}</h3>
                      <p className="font-bold mt-1 mb-4" style={{ color: colorStr }}>
                        {product.price.toLocaleString()} CFA
                      </p>
                      <button
                        onClick={e => { e.stopPropagation(); addToCart(product) }}
                        className="w-full py-2.5 rounded-full text-sm font-parlare font-semibold text-white transition-all duration-300 hover:opacity-90"
                        style={{ backgroundColor: colorStr }}
                      >
                        Ajouter au panier
                      </button>
                    </div>
                  </motion.div>
                </FadeInSection>
              ))}
            </div>
          )}
        </section>

        {/* ══════════════════════════════════════════════════
            SECTION 3 — COLLECTION
        ══════════════════════════════════════════════════ */}
        <section id="collection" className="py-24 px-4" style={{ backgroundColor: colorLight }}>
          <FadeInSection>
            <div className="max-w-7xl mx-auto">
              <div className="flex flex-col md:flex-row justify-between items-end mb-14">
                <div>
                  <p className="font-parlare text-sm tracking-widest mb-2" style={{ color: colorStr }}>— COLLECTION</p>
                  <h2 className="font-essonnes text-4xl md:text-5xl text-coffee">Toutes nos pièces</h2>
                </div>
                <Link href="/shop"
                  className="mt-6 md:mt-0 font-parlare text-sm underline underline-offset-4 transition hover:opacity-70"
                  style={{ color: colorStr }}>
                  Voir tout le shop →
                </Link>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
                {collection.slice(0, 8).map((product, i) => (
                  <FadeInSection key={product.id} delay={i * 0.06}>
                    <motion.div
                      whileHover={{ y: -6 }}
                      className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 cursor-pointer group"
                      onClick={() => window.location.href = '/shop'}
                    >
                      <div className="h-48 flex items-center justify-center p-4 bg-white/80">
                        <Image
                          src={product.image} alt={product.name}
                          width={160} height={160}
                          className="object-contain h-full w-auto group-hover:scale-105 transition-transform duration-500"
                          unoptimized={product.image?.includes('placehold')}
                        />
                      </div>
                      <div className="p-4">
                        <h3 className="font-essonnes text-base text-coffee truncate">{product.name}</h3>
                        <div className="flex items-center justify-between mt-2">
                          <p className="font-bold text-sm" style={{ color: colorStr }}>
                            {product.price.toLocaleString()} CFA
                          </p>
                          <button
                            onClick={e => { e.stopPropagation(); addToCart(product) }}
                            className="w-8 h-8 rounded-full flex items-center justify-center text-white text-lg transition hover:scale-110"
                            style={{ backgroundColor: colorStr }}
                          >+</button>
                        </div>
                      </div>
                    </motion.div>
                  </FadeInSection>
                ))}
              </div>
              <FadeInSection className="text-center mt-12">
                <Link href="/shop">
                  <motion.button
                    whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}
                    className="px-12 py-4 rounded-full font-parlare font-semibold text-white shadow-lg transition-all"
                    style={{ backgroundColor: colorStr, boxShadow: `0 8px 30px ${colorGlow}` }}
                  >
                    Voir toute la collection
                  </motion.button>
                </Link>
              </FadeInSection>
            </div>
          </FadeInSection>
        </section>

        {/* ══════════════════════════════════════════════════
            SECTION 4 — ABOUT
        ══════════════════════════════════════════════════ */}
        <section id="about" className="bg-white py-28 px-4">
          <div className="max-w-6xl mx-auto">
            <div className="flex flex-col lg:flex-row items-center gap-16">
              <FadeInSection className="lg:w-1/2">
                <div className="relative w-full aspect-[3/4] rounded-3xl overflow-hidden shadow-2xl"
                  style={{ backgroundColor: colorLight }}>
                  <Image
                    src="/images/about-photo.jpg"
                    alt="Sewiath — créatrice"
                    fill
                    className="object-cover"
                    style={{ objectPosition: '50% 20%' }}
                    unoptimized
                  />
                </div>
              </FadeInSection>

              <FadeInSection className="lg:w-1/2" delay={0.15}>
                <p className="font-parlare text-sm tracking-widest mb-4" style={{ color: colorStr }}>
                  — À PROPOS
                </p>
                <h2 className="font-essonnes text-4xl md:text-5xl text-coffee leading-tight mb-6">
                  L'art du crochet
                </h2>
                <p className="font-parlare text-coffee/60 leading-relaxed mb-6">
                  SEWIATH est née d'une passion sincère pour le crochet artisanal et d'un enseignement reçu à l'école primaire qui ne m'a pas quittée et surtout de mains chaleureuses qui aiment beaucoup les travaux manuels.
                </p>
                <p className="font-parlare text-coffee/60 leading-relaxed mb-10">
                  Notre engagement : créer des pièces uniques qui traversent le temps, fabriquées localement avec savoir-faire et amour mais surtout mettre en valeur vos goûts, vos couleurs et votre vision.
                </p>
                <Link href="/about">
                  <motion.button
                    whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}
                    className="px-10 py-4 rounded-full font-parlare font-semibold text-white transition-all"
                    style={{ backgroundColor: colorStr, boxShadow: `0 8px 30px ${colorGlow}` }}
                  >
                    En savoir plus
                  </motion.button>
                </Link>
              </FadeInSection>
            </div>
          </div>
        </section>

        {/* ══════════════════════════════════════════════════
            SECTION 5 — CONTACT
        ══════════════════════════════════════════════════ */}
       <section id="contact" className="py-28 pb-32 px-4"
  style={{
    background: `linear-gradient(135deg, ${colorDark} 0%, ${colorStr} 100%)`,
  }}
>
  <FadeInSection>
    <div className="max-w-2xl mx-auto text-center">
      <p className="font-parlare text-sm tracking-widest text-white/60 mb-4">— CONTACT</p>
      <h2 className="font-essonnes text-4xl md:text-5xl text-white mb-6">
        Une question ? Un projet ?
      </h2>
      <p className="font-parlare text-white/70 leading-relaxed mb-10">
        Vous souhaitez commander une pièce sur-mesure, en savoir plus sur nos créations ou simplement nous dire bonjour ? On vous répond avec plaisir.
      </p>
      <div className="flex flex-col sm:flex-row gap-4 justify-center">
        <Link href="/contact">
          <motion.button
            whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}
            className="px-10 py-4 rounded-full font-parlare font-semibold text-lg bg-white transition-all shadow-xl hover:shadow-2xl"
            style={{ color: colorStr }}
          >
            Nous contacter
          </motion.button>
        </Link>
        <a href="https://www.instagram.com/sewiathofficiel" target="_blank" rel="noopener noreferrer">
          <motion.button
            whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}
            className="px-10 py-4 rounded-full font-parlare font-semibold text-lg border-2 border-white/40 text-white transition-all hover:bg-white/10"
          >
            Instagram ↗
          </motion.button>
        </a>
      </div>
    </div>
  </FadeInSection>
</section>

      </main>
    </>
  )
}