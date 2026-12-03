function ProductCard({ name, category, price, image }) {
  return (
    <div className="card h-100 border-0 shadow-sm">
      <img
        src={image}
        className="card-img-top"
        alt={name}
      />

      <div className="card-body">
        <p className="text-muted small mb-1">{category}</p>

        <h5 className="card-title">{name}</h5>

        <p className="fw-bold">{price}</p>

        <button className="btn btn-dark">
          View Product
        </button>
      </div>
    </div>
  )
}

export default ProductCard