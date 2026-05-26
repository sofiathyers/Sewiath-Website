import { createClient } from '@sanity/client'

const client = createClient({
  projectId: 'jtc0ylzf',
  dataset: 'production',
  apiVersion: '2024-01-01',
  token: 'skhFJSD6vD50YbnaMN2DeenvfLLE03YBqJ6AcEe41W8JbDCtQYOBGiSXxGnvNm5C6Zoi9jkPkHXSrtWj4psmnPvArPX8nUhGXhIwIev3qvOIOULmynWuZzf6kygknDSaqlVPwvFMhAXVUfc7Jo3hxDFc0dukyhCmm0TsVpTHtVwwvlIvzhbu',
  useCdn: false,
})

const products = [
  { name: "Crochet folder Short", price: 8750, category: "Vetements", bestseller: true },
  { name: "Ruffle Dress", price: 22000, category: "Vetements", bestseller: true },
  { name: "Granny Sweater", price: 18850, category: "Vetements", bestseller: true },
  { name: "Crochet Bonnet", price: 8550, category: "Accessoires", bestseller: false },
  { name: "Long Granny Skirt", price: 25000, category: "Vetements", bestseller: true },
  { name: "Poncho", price: 13550, category: "Vetements", bestseller: false },
  { name: "Crochet Set", price: 13550, category: "Ensembles", bestseller: false },
  { name: "Crochet Durag", price: 8350, category: "Accessoires", bestseller: false },
  { name: "Granny Unisex Pant", price: 18850, category: "Vetements", bestseller: true },
  { name: "Crochet Capris", price: 15550, category: "Vetements", bestseller: false },
  { name: "Crochet Flip Over Short", price: 8750, category: "Vetements", bestseller: false },
  { name: "Scrunchies", price: 1850, category: "Accessoires", bestseller: false },
  { name: "Flower Top", price: 4350, category: "Vetements", bestseller: false },
]

async function importProducts() {
  console.log('Importation des produits...')
  
  for (const product of products) {
    const slug = product.name.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '')
    
    await client.create({
      _type: 'product',
      name: product.name,
      slug: { _type: 'slug', current: slug },
      price: product.price,
      category: product.category,
      bestseller: product.bestseller,
    })
    
    console.log(`✓ ${product.name} ajouté`)
  }
  
  console.log('Tous les produits ont été importés !')
}

importProducts().catch(console.error)
