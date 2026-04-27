import { Link, useNavigate } from 'react-router-dom';

function Login(){
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    navigate('/');
  };

  return (
    <div className="fade-in" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '60vh' }}>
      <div className="card" style={{ width: '100%', maxWidth: '400px' }}>
        <div className="text-center mb-4">
          <h2>Welcome Back</h2>
          <p className="text-muted mt-1">Sign in to your account</p>
        </div>
        
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Email Address</label>
            <input type="email" className="form-input" required />
          </div>
          <div className="form-group">
            <label className="form-label">Password</label>
            <input type="password" className="form-input" required />
          </div>
          
          <div className="d-flex justify-content-between align-items-center mb-4">
            <label style={{ fontSize: '0.875rem' }}>
              <input type="checkbox" style={{ marginRight: '0.5rem' }} />
              Remember me
            </label>
            <a href="#" style={{ fontSize: '0.875rem' }}>Forgot password?</a>
          </div>
          
          <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>Sign In</button>
        </form>
        
        <div className="text-center mt-4 pt-4" style={{ borderTop: '1px solid var(--border)' }}>
          <p style={{ fontSize: '0.875rem' }}>
            Don't have an account? <Link to="/register">Sign up</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
