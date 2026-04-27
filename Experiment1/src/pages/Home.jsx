import { Link } from 'react-router-dom';
import JobCard from '../components/JobCard';

const featuredJobs = [
  {
    id: '1',
    title: 'Senior Frontend Developer',
    company: 'TechCorp Solutions',
    location: 'Remote',
    type: 'Full-time',
    salary: '$120k - $150k',
    tags: ['React', 'TypeScript', 'CSS']
  },
  {
    id: '2',
    title: 'Product Designer',
    company: 'Creative Labs',
    location: 'New York, NY',
    type: 'Full-time',
    salary: '$90k - $120k',
    tags: ['Figma', 'UI/UX', 'Design Systems']
  },
  {
    id: '3',
    title: 'Backend Engineer',
    company: 'DataFlow Inc.',
    location: 'San Francisco, CA',
    type: 'Contract',
    salary: '$80/hr',
    tags: ['Node.js', 'PostgreSQL', 'AWS']
  }
];

const Home = () => {
  return (
    <div className="fade-in">
      <section className="hero">
        <h1>Find Your Next Dream Job</h1>
        <p>Discover thousands of job opportunities with top companies around the globe. Take the next step in your career today.</p>
        <Link to="/jobs" className="btn btn-primary">Browse All Jobs</Link>
      </section>

      <section>
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h2>Featured Opportunities</h2>
          <Link to="/jobs">View all</Link>
        </div>
        <div className="grid-container">
          {featuredJobs.map(job => (
            <JobCard key={job.id} {...job} />
          ))}
        </div>
      </section>
    </div>
  );
};

export default Home;
