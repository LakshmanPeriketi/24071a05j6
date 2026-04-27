import { useParams, Link } from 'react-router-dom';

function ApplyJob(){
  const { id } = useParams();

  const handleApply = (e) => {
    e.preventDefault();
    alert('Application submitted successfully!');
  };

  return (
    <div className="fade-in" style={{ maxWidth: '800px', margin: '0 auto' }}>
      <div className="mb-4">
        <Link to="/jobs">← Back to Jobs</Link>
      </div>
      
      <div className="card mb-4">
        <h1 className="mb-2">Software Engineer Role (ID: {id})</h1>
        <div className="job-meta mb-3">
          <span>TechCorp Solutions</span>
          <span> Remote</span>
          <span> Full-time</span>
        </div>
        
        <h3 className="mb-2">Job Description</h3>
        <p className="mb-3 text-muted">
          We are looking for an experienced Software Engineer to join our core development team. You will be responsible for designing and implementing high-performance, scalable web applications.
        </p>
        
        <h3 className="mb-2">Requirements</h3>
        <ul className="mb-4 text-muted" style={{ paddingLeft: '1.5rem' }}>
          <li>3+ years of experience in React and Node.js</li>
          <li>Strong understanding of web architecture</li>
          <li>Excellent problem-solving skills</li>
        </ul>
      </div>

      <div className="card">
        <h2 className="mb-4">Submit Your Application</h2>
        <form onSubmit={handleApply}>
          <div className="form-group">
            <label className="form-label">Full Name</label>
            <input type="text" className="form-input" required />
          </div>
          <div className="form-group">
            <label className="form-label">Email Address</label>
            <input type="email" className="form-input" required />
          </div>
          <div className="form-group">
            <label className="form-label">Resume Link or Portfolio</label>
            <input type="url" className="form-input" required />
          </div>
          <div className="form-group">
            <label className="form-label">Cover Letter</label>
            <textarea className="form-input" rows="5" required></textarea>
          </div>
          <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>Submit Application</button>
        </form>
      </div>
    </div>
  );
};

export default ApplyJob;
