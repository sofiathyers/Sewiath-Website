import { client, urlFor } from './sanityClient'

// Produits statiques en fallback
const staticProducts = [
  { id: 1, name: "Crochet folder Short", price: 8750, image: "/images/folder-short.jpg", colorTheme: "sage", bestseller: true },
  { id: 2, name: "Ruffle Dress", price: 22000, image: "/images/ruffle-dress.jpg", colorTheme: "berry", bestseller: true },
  { id: 3, name: "Granny Sweater", price: 18850, image: "/images/granny-sweater.jpg", colorTheme: "sage", bestseller: true },
  { id: 4, name: "Crochet Bonnet", price: 8550, image: "/images/bonnet.jpg", colorTheme: "mocha", bestseller: false },
  { id: 5, name: "Long Granny Skirt", price: 25000, image: "/images/granny-skirt.jpg", colorTheme: "berry", bestseller: true },
  { id: 6, name: "Poncho", price: 13550, image: "/images/poncho.jpg", colorTheme: "mocha", bestseller: false },
  { id: 7, name: "Crochet Set", price: 13550, image: "/images/set.jpg", colorTheme: "sage", bestseller: false },
  { id: 8, name: "Crochet Durag", price: 8350, image: "/images/durag.jpg", colorTheme: "berry", bestseller: false },
  { id: 9, name: "Granny Unisex Pant", price: 18850, image: "/images/granny-pant.jpg", colorTheme: "mocha", bestseller: true },
  { id: 10, name: "Crochet Capris", price: 15550, image: "/images/capris.jpg", colorTheme: "sage", bestseller: false },
  { id: 11, name: "Crochet Flip Over Short", price: 8750, image: "/images/flip-short.jpg", colorTheme: "mocha", bestseller: false },
  { id: 12, name: "Scrunchies", price: 1850, image: "/images/scrunchies.jpg", colorTheme: "berry", bestseller: false },
  { id: 13, name: "Flower Top", price: 4350, image: "/images/flower-top.jpg", colorTheme: "sage", bestseller: false },
]

export async function getProducts() {
  try {
    const sanityProducts = await client.fetch(`
      *[_type == "product"] | order(_createdAt desc) {
        _id,
        name,
        price,
        image,
        category,
        description,
        bestseller
      }
    `)

    if (!sanityProducts || sanityProducts.length === 0) {
      return staticProducts
    }

    return sanityProducts.map((p, index) => ({
      id: p._id,
      name: p.name,
      price: p.price,
      image: p.image ? urlFor(p.image).width(400).url() : '/images/placeholder.jpg',
      category: p.category,
      description: p.description,
      bestseller: p.bestseller || false,
    }))
  } catch (error) {
    console.error('Erreur Sanity, utilisation des produits statiques:', error)
    return staticProducts
  }
}