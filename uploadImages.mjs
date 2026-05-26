import { createClient } from '@sanity/client'
import fs from 'fs'
import path from 'path'

const client = createClient({
  projectId: 'jtc0ylzf',
  dataset: 'production',
  apiVersion: '2024-01-01',
  token: 'skhFJSD6vD50YbnaMN2DeenvfLLE03YBqJ6AcEe41W8JbDCtQYOBGiSXxGnvNm5C6Zoi9jkPkHXSrtWj4psmnPvArPX8nUhGXhIwIev3qvOIOULmynWuZzf6kygknDSaqlVPwvFMhAXVUfc7Jo3hxDFc0dukyhCmm0TsVpTHtVwwvlIvzhbu',
  useCdn: false,
})

// Mapping nom produit → fichier image
const imageMap = {
  'Crochet folder Short': 'folder-short.jpg',
  'Ruffle Dress': 'ruffle-dress.jpg',
  'Granny Sweater': 'granny-sweater.jpg',
  'Crochet Bonnet': 'bonnet.jpg',
  'Long Granny Skirt': 'granny-skirt.jpg',
  'Poncho': 'poncho.jpg',
  'Crochet Set': 'set.jpg',
  'Crochet Durag': 'durag.jpg',
  'Granny Unisex Pant': 'granny-pant.jpg',
  'Crochet Capris': 'capris.jpg',
  'Crochet Flip Over Short': 'flip-short.jpg',
  'Scrunchies': 'scrunchies.jpg',
  'Flower Top': 'flower-top.jpg',
}

const imagesDir = './public/images'

async function uploadImages() {
  console.log('Récupération des produits...')
  
  const products = await client.fetch('*[_type == "product"]{_id, name}')
  console.log(`${products.length} produits trouvés`)

  for (const product of products) {
    const imageFile = imageMap[product.name]
    if (!imageFile) {
      console.log(`⚠️ Pas d'image mappée pour: ${product.name}`)
      continue
    }

    const imagePath = path.join(imagesDir, imageFile)
    if (!fs.existsSync(imagePath)) {
      console.log(`⚠️ Fichier introuvable: ${imagePath}`)
      continue
    }

    try {
      console.log(`📤 Upload image pour: ${product.name}`)
      
      const imageAsset = await client.assets.upload('image', fs.createReadStream(imagePath), {
        filename: imageFile,
      })

      await client
        .patch(product._id)
        .set({
          image: {
            _type: 'image',
            asset: {
              _type: 'reference',
              _ref: imageAsset._id,
            },
          },
        })
        .commit()

      console.log(`✓ Image uploadée pour: ${product.name}`)
    } catch (err) {
      console.error(`❌ Erreur pour ${product.name}:`, err.message)
    }
  }

  console.log('Terminé !')
}

uploadImages().catch(console.error)
