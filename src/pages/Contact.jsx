function Contact() {
  return (
    <main className="container py-5">
      <h1 className="text-center mb-4">Contact DGCO</h1>

      <p className="text-center">
        Have a question? Feel free to get in touch with us.
      </p>

      <div className="row mt-5">
        <div className="col-md-6">
          <h3>Contact Information</h3>
          <p>Email: hello@dgco.example</p>
          <p>Location: Philippines</p>
          <p>Instagram: @dgco</p>
          <p>Facebook: DGCO</p>
        </div>

        <div className="col-md-6">
          <h3>Send Us a Message</h3>

          <form>
            <div className="mb-3">
              <label className="form-label">Name</label>
              <input
                type="text"
                className="form-control"
                placeholder="Enter your name"
              />
            </div>

            <div className="mb-3">
              <label className="form-label">Email</label>
              <input
                type="email"
                className="form-control"
                placeholder="Enter your email"
              />
            </div>

            <div className="mb-3">
              <label className="form-label">Message</label>
              <textarea
                className="form-control"
                rows="4"
                placeholder="Enter your message"
              ></textarea>
            </div>

            <button type="submit" className="btn btn-dark">
              Send Message
            </button>
          </form>
        </div>
      </div>
    </main>
  )
}

export default Contact