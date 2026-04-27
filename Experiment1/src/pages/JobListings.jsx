import JobCard from '../components/JobCard';

const allJobs = [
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
  },
  {
    id: '4',
    title: 'Marketing Manager',
    company: 'GrowthHackers',
    location: 'Austin, TX',
    type: 'Full-time',
    salary: '$85k - $110k',
    tags: ['SEO', 'Content', 'Analytics']
  },
  {
    id: '5',
    title: 'DevOps Specialist',
    company: 'CloudNet Systems',
    location: 'Remote',
    type: 'Full-time',
    salary: '$130k - $160k',
    tags: ['Kubernetes', 'Docker', 'CI/CD']
  },
  {
    id: '6',
    title: 'Data Analyst',
    company: 'FinTech Dynamics',
    location: 'Chicago, IL',
    type: 'Full-time',
    salary: '$75k - $95k',
    tags: ['Python', 'SQL', 'Tableau']
  }
];

function JobListings(){
  return (
    <div className="fade-in">
      <div className="mb-4">
        <h1>All Jobs</h1>
        <p className="text-muted mt-2">Showing {allJobs.length} available opportunities.</p>
      </div>
      
      <div className="card mb-4" style={{ display: 'flex', gap: '1rem', alignItems: 'center', padding: '1rem' }}>
        <input type="text" className="form-input" placeholder="Search by job title or keyword..." style={{ margin: 0, flex: 1 }} />
        <select className="form-input" style={{ margin: 0, width: '200px' }}>
          <option>All Types</option>
          <option>Full-time</option>
          <option>Part-time</option>
          <option>Contract</option>
        </select>
        <button className="btn btn-primary">Search</button>
      </div>

      <div className="grid-container">
        {allJobs.map(job => (
          <JobCard key={job.id} {...job} />
        ))}
      </div>
    </div>
  );
};

export default JobListings;
