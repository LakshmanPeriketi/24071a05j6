import { Link } from 'react-router-dom';
import Footer from './Footer';

function  Navbar(){
  return (
    <div>
    <nav className="navbar">
      <Link to="/" className="navbar-brand">JobPortal</Link>
      <div className="navbar-nav">
        <Link to="/jobs" className="nav-link">Jobs</Link>
        <Link to="/contact" className="nav-link">Contact</Link>
        <Link to="/login" className="nav-link">Login</Link>
        <Link to="/register" className="btn btn-primary">Sign Up</Link>
      </div>
      
    </nav>
    
    </div>
  );
};

export default Navbar;
