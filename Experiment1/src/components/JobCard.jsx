import { Link } from 'react-router-dom';

function JobCard({ id, title, company, location, type, salary, tags }){
  return (
    <div className="card fade-in">
      <h3 className="mb-1">{title}</h3>
      <div className="job-meta">
        <span>Company: {company}</span>
        <span> Location:{location}</span>
      </div>
      <div className="job-meta mb-3">
        <span>Type:{type}</span>

        <span>Salary:{salary}</span>
      </div>
      <div className="job-tags mb-4">
        {tags.map((tag, index) => (
          <span key={index} className="tag">{tag}</span>
        ))}
      </div>
      <Link to={`/apply/${id}`} className="btn btn-outline" style={{ width: '100%' }}>View Details</Link>
    </div>
  );
};

export default JobCard;
