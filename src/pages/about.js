import Head from 'next/head'
import { motion } from 'framer-motion'
import Image from 'next/image'

export default function About() {
  return (
    <>
      <Head>
        <title>SEWIATH — About | Crochet Artisanal</title>
        <meta name="description" content="Découvrez l'histoire derrière SEWIATH. Chaque pièce est faite main avec patience, passion et amour du détail." />
      </Head>

      <main className="pt-32 pb-20 container-custom">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-5xl mx-auto"
        >
          {/* Titre About */}
          <h1 className="font-essonnes text-6xl md:text-7xl text-center mb-2">About</h1>
          <p className="font-parlare text-center text-coffee/60 text-lg mb-12">À propos</p>
          
          {/* Carte image + texte style hero */}
          <div className="bg-white rounded-3xl shadow-xl border border-warm-fog overflow-hidden flex flex-col md:flex-row">
            
            {/* Partie gauche : Image entière sans recadrage */}
            <div className="md:w-1/2 bg-warm-fog/20 flex items-center justify-center p-6">
              <div className="relative w-full">
                <Image
                  src="/images/sofiah-alake.jpg"
                  alt="Sofiah Alaké - Fondatrice SEWIATH"
                  width={500}
                  height={600}
                  className="object-contain w-full h-auto rounded-2xl"
                  unoptimized
                />
              </div>
            </div>

            {/* Partie droite : Texte uniquement */}
            <div className="md:w-1/2 p-8 md:p-10 flex flex-col justify-center">
              <div className="space-y-4 font-parlare text-coffee/80 leading-relaxed">
                <p>Bienvenue dans SEWIATH 🧶</p>
                <p>Ici, chaque création est faite à la main avec patience, douceur et beaucoup d'amour. Ce ne sont pas juste des objets en crochet : ce sont des pièces uniques, pensées pour apporter du réconfort, de la couleur et une vraie émotion.</p>
                <p>Chaque maille demande du temps, du soin et une attention particulière aux détails. C'est pour cela que certaines créations peuvent avoir un prix plus élevé qu'un produit fabriqué en série : vous achetez quelque chose d'authentique, réalisé entièrement à la main, avec passion et qualité.</p>
                <p>Que ce soit pour offrir, décorer ou simplement vous faire plaisir, j'espère que vous trouverez ici une création qui vous ressemble 💗</p>
                <p>Merci de soutenir l'artisanat et le travail fait main. Votre soutien permet à une petite boutique créative de continuer à vivre et grandir 🌸</p>
                <p className="pt-2 font-semibold">✨ N'hésitez pas , commandez maintenant.</p>
              </div>
            </div>
          </div>
        </motion.div>
      </main>
    </>
  )
}