import { Link } from '@fluentui/react-components';
import { useNavigate } from 'react-router-dom';
import { bulkDeleteJobs } from '../data/mockData';

export const JobListPage: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div style={{ backgroundColor: '#fff' }}>
      {/* Table Header */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '40px 1fr 150px 100px 80px 150px',
          padding: '12px 16px',
          borderBottom: '1px solid #e0e0e0',
          backgroundColor: '#fff',
          fontSize: '14px',
          fontWeight: 600,
          color: '#242424',
        }}
      >
        <div></div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
          System Job Name
          <span style={{ color: '#0078d4' }}></span>
        </div>
        <div>Status Reason</div>
        <div style={{ textAlign: 'right' }}>Deleted</div>
        <div style={{ textAlign: 'right' }}>Failures</div>
        <div>Owner (System Job)</div>
      </div>

      {/* Table Rows */}
      {bulkDeleteJobs.map((job) => (
        <div
          key={job.id}
          style={{
            display: 'grid',
            gridTemplateColumns: '40px 1fr 150px 100px 80px 150px',
            padding: '12px 16px',
            borderBottom: '1px solid #e0e0e0',
            backgroundColor: '#fff',
            fontSize: '14px',
            color: '#242424',
            cursor: 'pointer',
          }}
          onClick={() => navigate('/job/' + job.id)}
          onMouseEnter={(e) => {
            e.currentTarget.style.backgroundColor = '#f5f5f5';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.backgroundColor = '#fff';
          }}
        >
          {/* Radio Button */}
          <div style={{ display: 'flex', alignItems: 'center' }}>
            <div
              style={{
                width: '16px',
                height: '16px',
                borderRadius: '50%',
                border: '1px solid #8a8a8a',
                backgroundColor: '#fff',
              }}
            />
          </div>

          {/* Job Name */}
          <div>
            <Link
              onClick={(e) => {
                e.stopPropagation();
                navigate('/job/' + job.id);
              }}
              style={{ color: '#0078d4', textDecoration: 'none' }}
            >
              {job.name}
            </Link>
          </div>

          {/* Status Reason */}
          <div style={{ color: job.statusReason === 'Succeeded' ? '#242424' : '#d13438' }}>
            {job.statusReason}
          </div>

          {/* Deleted */}
          <div style={{ 
            textAlign: 'right',
            fontWeight: job.deleted > 0 ? 600 : 400,
          }}>
            {job.deleted}
          </div>

          {/* Failures */}
          <div style={{ 
            textAlign: 'right',
            fontWeight: job.failures > 0 ? 600 : 400,
            color: job.failures > 0 ? '#d13438' : '#242424',
          }}>
            {job.failures}
          </div>

          {/* Owner */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <div
              style={{
                width: '24px',
                height: '24px',
                borderRadius: '50%',
                backgroundColor: '#107c10',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'white',
                fontSize: '11px',
                fontWeight: 600,
              }}
            >
              S
            </div>
            <span>{job.owner}</span>
          </div>
        </div>
      ))}
    </div>
  );
};
