import ProductCard from './ProductCard'

export default function ProductGrid({ products, title, onProductClick }) {
  if (products.length === 0) {
    return (
      <div className="container-custom py-12 text-center">
        <p className="font-parlare text-coffee/60">Aucun produit trouvé</p>
      </div>
    )
  }

  return (
    <section className="container-custom py-12">
      {title && (
        <h2 className="font-essonnes text-3xl md:text-4xl text-coffee mb-8">{title}</h2>
      )}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            onProductClick={onProductClick}
          />
        ))}
      </div>
    </section>
  )
}
