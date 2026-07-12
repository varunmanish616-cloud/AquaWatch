import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { PlusCircle, Search, Calendar, MapPin, Eye, AlertCircle, MessageSquare } from 'lucide-react';

const CitizenDashboard = () => {
  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [selectedComplaint, setSelectedComplaint] = useState(null);

  const fetchComplaints = async () => {
    try {
      setLoading(true);
      const res = await axios.get('/api/complaints/my');
      setComplaints(res.data.data);
      setLoading(false);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to fetch complaints');
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchComplaints();
  }, []);

  const getStatusBadgeClass = (status) => {
    switch (status) {
      case 'Pending':
        return 'badge-pending';
      case 'In Progress':
        return 'badge-progress';
      case 'Resolved':
        return 'badge-resolved';
      default:
        return '';
    }
  };

  return (
    <div className="container" style={{ padding: '2rem 0' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <h1 style={{ fontSize: '2rem', fontFamily: 'var(--font-title)' }}>My Reports Hub</h1>
          <p style={{ color: 'var(--text-secondary)' }}>Track and submit clean water & sanitation complaints</p>
        </div>
        <Link to="/submit-complaint" className="btn btn-primary">
          <PlusCircle size={18} />
          <span>New Water Report</span>
        </Link>
      </div>

      {error && (
        <div className="alert alert-error" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <AlertCircle size={18} />
          <span>{error}</span>
        </div>
      )}

      {loading ? (
        <div style={{ textAlign: 'center', padding: '3rem 0' }}>
          <div style={{
            width: '40px',
            height: '40px',
            border: '3px solid #1e294b',
            borderTopColor: '#0284c7',
            borderRadius: '50%',
            animation: 'spin 1s linear infinite',
            margin: '0 auto 1.5rem'
          }}></div>
          <p style={{ color: 'var(--text-secondary)' }}>Loading your tickets...</p>
        </div>
      ) : complaints.length === 0 ? (
        <div className="card" style={{ textAlign: 'center', padding: '4rem 2rem' }}>
          <div style={{ display: 'inline-flex', padding: '1rem', borderRadius: '50%', background: 'var(--primary-light)', marginBottom: '1.5rem' }}>
            <Search size={32} color="var(--primary)" />
          </div>
          <h3 style={{ fontSize: '1.5rem', fontFamily: 'var(--font-title)', marginBottom: '0.5rem' }}>No Reports Filed Yet</h3>
          <p style={{ color: 'var(--text-secondary)', maxWidth: '450px', margin: '0 auto 1.5rem' }}>
            Excellent! There are no water issues recorded on your profile. If you see clean water leakage or contaminated water, submit a report.
          </p>
          <Link to="/submit-complaint" className="btn btn-primary">
            Submit a water problem now
          </Link>
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: selectedComplaint ? '1fr 1fr' : '1fr', gap: '2rem', alignItems: 'start' }}>
          {/* Complaints List Column */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {complaints.map((item) => (
              <div 
                key={item._id} 
                className={`card ${selectedComplaint?._id === item._id ? 'active-card' : ''}`}
                style={{ 
                  padding: '1.25rem', 
                  cursor: 'pointer',
                  border: selectedComplaint?._id === item._id ? '1px solid var(--primary)' : '1px solid var(--border-color)',
                  boxShadow: selectedComplaint?._id === item._id ? 'var(--shadow-glow)' : 'var(--shadow-md)'
                }}
                onClick={() => setSelectedComplaint(item)}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.5rem' }}>
                  <span className="badge badge-pending" style={{ textTransform: 'uppercase', fontSize: '0.7rem' }}>
                    {item.issueType}
                  </span>
                  <span className={`badge ${getStatusBadgeClass(item.status)}`}>
                    {item.status}
                  </span>
                </div>
                
                <h3 style={{ fontSize: '1.15rem', marginBottom: '0.5rem' }}>{item.title}</h3>
                
                <div style={{ display: 'flex', gap: '1rem', color: 'var(--text-muted)', fontSize: '0.8rem' }}>
                  <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                    <MapPin size={12} /> {item.location}
                  </span>
                  <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                    <Calendar size={12} /> {new Date(item.createdAt).toLocaleDateString()}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Selected Complaint Detail Column */}
          {selectedComplaint && (
            <div className="card" style={{ position: 'sticky', top: '100px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '1rem' }}>
                <h2 style={{ fontSize: '1.4rem', fontFamily: 'var(--font-title)' }}>Report Detail</h2>
                <button 
                  onClick={() => setSelectedComplaint(null)} 
                  className="btn btn-secondary btn-sm"
                >
                  Close
                </button>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '0.5rem' }}>
                    <span className="badge badge-progress" style={{ fontSize: '0.75rem' }}>{selectedComplaint.issueType}</span>
                    <span className={`badge ${getStatusBadgeClass(selectedComplaint.status)}`}>{selectedComplaint.status}</span>
                  </div>
                  <h3 style={{ fontSize: '1.35rem', color: 'var(--text-primary)' }}>{selectedComplaint.title}</h3>
                  <div style={{ display: 'flex', gap: '1.5rem', color: 'var(--text-muted)', fontSize: '0.85rem', marginTop: '0.5rem' }}>
                    <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                      <MapPin size={14} /> Location: {selectedComplaint.location}
                    </span>
                    <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                      <Calendar size={14} /> Filed: {new Date(selectedComplaint.createdAt).toLocaleString()}
                    </span>
                  </div>
                </div>

                <div>
                  <h4 style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '0.5rem' }}>Citizen Description</h4>
                  <p style={{ background: 'rgba(0,0,0,0.15)', padding: '1rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-color)', fontSize: '0.95rem' }}>
                    {selectedComplaint.description}
                  </p>
                </div>

                {selectedComplaint.image && (
                  <div>
                    <h4 style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '0.5rem' }}>Attached Evidence</h4>
                    <img 
                      src={selectedComplaint.image} 
                      alt="Complaint Evidence" 
                      style={{ width: '100%', maxHeight: '200px', objectFit: 'cover', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-color)' }}
                      onError={(e) => { e.target.style.display = 'none'; }}
                    />
                  </div>
                )}

                <div className="timeline">
                  <h4 style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '0.75rem', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                    <MessageSquare size={14} />
                    <span>Resolution Timeline</span>
                  </h4>
                  
                  <div className="timeline-item active">
                    <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                      {new Date(selectedComplaint.createdAt).toLocaleDateString()}
                    </span>
                    <div style={{ fontWeight: '600', fontSize: '0.9rem', color: 'var(--text-primary)' }}>Report Filed</div>
                    <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>The issue has been registered. Waiting for officer audit.</div>
                  </div>

                  {selectedComplaint.status !== 'Pending' && (
                    <div className="timeline-item active">
                      <div style={{ fontWeight: '600', fontSize: '0.9rem', color: 'var(--status-progress)' }}>In Auditing / Processing</div>
                      <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>An officer has acknowledged this report and started processing.</div>
                    </div>
                  )}

                  {selectedComplaint.remarks ? (
                    <div className="timeline-item active">
                      <div style={{ fontWeight: '600', fontSize: '0.9rem', color: 'var(--accent)' }}>Officer Remarks Added</div>
                      <div style={{ fontSize: '0.85rem', background: 'rgba(2, 132, 199, 0.05)', color: 'var(--text-primary)', padding: '0.6rem 0.8rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-focus)', marginTop: '0.25rem' }}>
                        "{selectedComplaint.remarks}"
                      </div>
                    </div>
                  ) : null}

                  {selectedComplaint.status === 'Resolved' && (
                    <div className="timeline-item active" style={{ color: 'var(--status-resolved)' }}>
                      <div style={{ fontWeight: '600', fontSize: '0.9rem' }}>Issue Resolved</div>
                      <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Municipal operations resolved this water issue. Thank you for citizen reporting!</div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      )}
      <style>{`
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
};

export default CitizenDashboard;
