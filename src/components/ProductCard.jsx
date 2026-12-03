import { Link } from "react-router-dom";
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

     <Link to="/shop" className="btn btn-dark w-100">
  View Product   
  
</Link>
      </div>
    </div>
  )
}

export default ProductCard