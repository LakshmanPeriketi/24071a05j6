function Contact(){
  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Message sent successfully!');
  };

  return (
    <div className="fade-in">
      <div className="text-center mb-4">
        <h1>Contact Us</h1>
        <p className="text-muted mt-2">Have a question? We'd love to hear from you.</p>
      </div>

      <div style={{ display: 'flex', gap: '2rem', flexWrap: 'wrap' }}>
        <div className="card" style={{ flex: '1 1 300px' }}>
          <h3 className="mb-3">Get in Touch</h3>
          <p className="mb-4 text-muted">Fill out the form and our team will get back to you within 24 hours.</p>
          
          <div className="mb-3">
            <strong> Address:</strong>
            <p className="text-muted">123 Business Avenue, Suite 100<br/>San Francisco, CA 94107</p>
          </div>
          <div className="mb-3">
            <strong> Email:</strong>
            <p className="text-muted">support@jobportal.com</p>
          </div>
          <div className="mb-3">
            <strong> Phone:</strong>
            <p className="text-muted">+1 (555) 123-4567</p>
          </div>
        </div>

        <div className="card" style={{ flex: '2 1 400px' }}>
          <form onSubmit={handleSubmit}>
            <div className="d-flex gap-3">
              <div className="form-group" style={{ flex: 1 }}>
                <label className="form-label">Name</label>
                <input type="text" className="form-input" required />
              </div>
              <div className="form-group" style={{ flex: 1 }}>
                <label className="form-label">Email</label>
                <input type="email" className="form-input" required />
              </div>
            </div>
            <div className="form-group">
              <label className="form-label">Subject</label>
              <input type="text" className="form-input" required />
            </div>
            <div className="form-group">
              <label className="form-label">Message</label>
              <textarea className="form-input" rows="6" required></textarea>
            </div>
            <button type="submit" className="btn btn-primary">Send Message</button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Contact;
