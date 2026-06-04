import ProductCard from './ProductCard.jsx'

export default function ProductCarousel({ products, title = 'Related products' }) {
  return (
    <section className="mt-10">
      <h2 className="text-2xl font-black">{title}</h2>
      <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  )
}
