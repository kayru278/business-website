import { Link } from "react-router-dom";
import heroImage from "../assets/hero.jpg";
import teeImage from "../assets/tee.jpg";
import hoodieImage from "../assets/hoodie.jpg";
import cargoPantsImage from "../assets/cargo-pants.jpg";
import capImage from "../assets/cap.jpg";
import ProductCard from "../components/ProductCard";

const featuredProducts = [
  {
    name: "DGCO Essential Tee",
    price: "₱899",
    image: teeImage,
  },
  {
    name: "DGCO Classic Hoodie",
    price: "₱1,799",
    image: hoodieImage,
  },
  {
    name: "DGCO Cargo Pants",
    price: "₱1,499",
    image: cargoPantsImage,
  },
  {
    name: "DGCO Signature Cap",
    price: "₱699",
    image: capImage,
  },
];
function Home() {
  return (
    <main>
      <section className="hero-section">
        <div className="container">
          <div className="row align-items-center min-vh-100">

            <div className="col-md-6">
              <h1 className="display-2 fw-bold">DGCO</h1>

              <p className="lead">
                Streetwear for Everyday Style
              </p>

              <Link to="/shop" className="btn btn-dark">
    Shop Now
</Link>
            </div>

          <div className="col-md-6">
    <img
        src={heroImage}
        alt="DGCO Streetwear"
        className="img-fluid rounded"
    />
</div>

          </div>
        </div>
      </section>
      <section className="container py-5">
  <div className="text-center mb-4">
    <h2 className="fw-bold">Featured Products</h2>
    <p className="text-muted">
      Explore some of our latest streetwear pieces.
    </p>
  </div>

  <div className="row g-4">
    {featuredProducts.map((product) => (
      <div className="col-12 col-sm-6 col-lg-3" key={product.name}>
        <ProductCard
          name={product.name}
          price={product.price}
          image={product.image}
        />
      </div>
    ))}
  </div>
</section>
<section className="container py-5">
  <div className="row align-items-center">
    <div className="col-md-6">
      <h2 className="fw-bold">About DGCO</h2>
      <p className="text-muted">
        DGCO is a streetwear brand focused on creating simple, stylish,
        and comfortable pieces for everyday wear.
      </p>

      <Link to="/about" className="btn btn-outline-dark">
        Learn More
      </Link>
    </div>

    <div className="col-md-6 text-center">
      <h3 className="fw-bold">Style. Quality. Community.</h3>
      <p className="text-muted">
        We create clothing designed for people who want to express
        their everyday style with confidence.
      </p>
    </div>
  </div>
</section>

<section className="bg-dark text-white py-5">
  <div className="container text-center">
    <h2 className="fw-bold">Discover the DGCO Collection</h2>
    <p className="mb-4">
      Explore our latest streetwear pieces made for everyday style.
    </p>

    <Link to="/shop" className="btn btn-light">
      Shop the Collection
    </Link>
  </div>
</section>
<section className="container py-5">
  <div className="text-center">
    <h2 className="fw-bold">Get in Touch</h2>
    <p className="text-muted">
      Have questions or want to learn more about DGCO? We'd love to hear from you.
    </p>

    <Link to="/contact" className="btn btn-dark">
      Contact Us
    </Link>
  </div>
</section>
<footer className="bg-dark text-white py-4">
  <div className="container text-center">
    <p className="mb-1 fw-bold">DGCO</p>
    <p className="mb-0 text-white-50">
      © 2026 DGCO. All rights reserved.
    </p>
  </div>
</footer>

    </main>
  )
}

export default Home