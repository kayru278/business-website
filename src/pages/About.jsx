function About() {
  return (
    <main className="container py-5">
      <h1 className="text-center mb-4">About DGCO</h1>

      <p className="text-center">
        DGCO is a streetwear clothing brand focused on everyday style,
        comfort, and modern fashion.
      </p>

      <div className="row mt-5">
        <div className="col-md-4">
          <h3>Quality</h3>
          <p>
            We focus on creating clothing that is comfortable and suitable
            for everyday wear.
          </p>
        </div>

        <div className="col-md-4">
          <h3>Style</h3>
          <p>
            Our designs are inspired by modern streetwear and simple,
            everyday fashion.
          </p>
        </div>

        <div className="col-md-4">
          <h3>Community</h3>
          <p>
            DGCO aims to connect with people who enjoy expressing
            themselves through clothing.
          </p>
        </div>
      </div>
    <section className="mt-5">
  <h2 className="text-center mb-4">Our Team</h2>

  <div className="row g-4">
    <div className="col-md-4 text-center">
      <h4>Alex Rivera</h4>
      <p className="text-muted">Founder</p>
    </div>

    <div className="col-md-4 text-center">
      <h4>Jamie Cruz</h4>
      <p className="text-muted">Creative Director</p>
    </div>

    <div className="col-md-4 text-center">
      <h4>Taylor Santos</h4>
      <p className="text-muted">Operations</p>
    </div>
  </div>
</section>
<section className="mt-5 bg-light p-5 text-center">
  <h2 className="fw-bold">Our Mission</h2>
  <p className="mb-0">
    Our mission is to provide stylish, comfortable, and accessible
    streetwear for everyday life while building a strong community
    around modern fashion.
  </p>
</section>
    </main>
  )
}

export default About