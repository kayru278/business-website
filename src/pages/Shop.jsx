import { useState } from "react"
import ProductCard from "../components/ProductCard"
import teeImage from "../assets/tee.jpg"
import hoodieImage from "../assets/hoodie.jpg"
import cargoPantsImage from "../assets/cargo-pants.jpg"
import capImage from "../assets/cap.jpg"

function Shop() {
  const [category, setCategory] = useState("All")

  const products = [
    {
      name: "DGCO Essential Tee",
      category: "Top Wear",
      price: "₱1,499",
      image: teeImage
    },
    {
    name: "DGCO Classic Hoodie",
    category: "Top Wear",
    price: "₱2,499",
    image: hoodieImage
  },
    {
      name: "DGCO Cargo Pants",
      category: "Bottom Wear",
      price: "₱2,199",
      image: cargoPantsImage
    },
    {
      name: "DGCO Signature Cap",
      category: "Accessories",
      price: "₱999",
      image: capImage
    }
  ]

  return (
    <main className="container py-5">
      <h1 className="text-center mb-4">Shop DGCO</h1>

      <div className="text-center mb-4">
  <button
  className="btn btn-dark mx-1"
  onClick={() => setCategory("All")}
>
  All
</button>
  <button
  className="btn btn-outline-dark mx-1"
  onClick={() => setCategory("Top Wear")}
>
  Top Wear
</button>
  <button
  className="btn btn-outline-dark mx-1"
  onClick={() => setCategory("Bottom Wear")}
>
  Bottom Wear
</button>
  <button
  className="btn btn-outline-dark mx-1"
  onClick={() => setCategory("Accessories")}
>
  Accessories
</button>
</div>

      <div className="row g-4">
  {products
    .filter((product) => category === "All" || product.category === category)
    .map((product) => (
      <div className="col-md-3" key={product.name}>
        <ProductCard
          name={product.name}
          category={product.category}
          price={product.price}
          image={product.image}
        />
      </div>
    ))}
</div>
    </main>
  )
}

export default Shop