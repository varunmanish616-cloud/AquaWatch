import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { 
  Building, 
  Clock, 
  CheckCircle, 
  Trash2, 
  Filter, 
  Search, 
  Calendar, 
  MapPin, 
  Eye, 
  AlertCircle, 
  MessageSquare,
  BarChart2,
  X
} from 'lucide-react';

const OfficerDashboard = () => {
  const [complaints, setComplaints] = useState([]);
  const [stats, setStats] = useState({ total: 0, pending: 0, inProgress: 0, resolved: 0 });
  const [statusFilter, setStatusFilter] = useState('All');
  const [locationSearch, setLocationSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  
  // Selected complaint for modal details
  const [selectedItem, setSelectedItem] = useState(null);
  
  // Modal editor inputs
  const [modalStatus, setModalStatus] = useState('');
  const [modalRemarks, setModalRemarks] = useState('');
  const [updateLoading, setUpdateLoading] = useState(false);
  const [deleteLoading, setDeleteLoading] = useState(false);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      // Fetch stats
      const statsRes = await axios.get('/api/complaints/stats');
      setStats(statsRes.data.data);

      // Fetch complaints based on filtering
      const complRes = await axios.get('/api/complaints', {
        params: {
          status: statusFilter,
          location: locationSearch
        }
      });
      setComplaints(complRes.data.data);
      setLoading(false);
    } catch (err) {
      setError(err.response?.data?.message || 'Error retrieving officer dashboard dashboard');
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboardData();
  }, [statusFilter, locationSearch]);

  const handleOpenModal = (item) => {
    setSelectedItem(item);
    setModalStatus(item.status);
    setModalRemarks(item.remarks || '');
    setError('');
  };

  const handleCloseModal = () => {
    setSelectedItem(null);
    setModalStatus('');
    setModalRemarks('');
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    setUpdateLoading(true);
    setError('');
    
    try {
      await axios.put(`/api/complaints/${selectedItem._id}`, {
        status: modalStatus,
        remarks: modalRemarks
      });
      
      // Flash notifications and reload
      handleCloseModal();
      await fetchDashboardData();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to update complaint');
    } finally {
      setUpdateLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you absolutely sure you want to delete this water report? This action is permanent.')) {
      return;
    }

    setDeleteLoading(true);
    setError('');

    try {
      await axios.delete(`/api/complaints/${id}`);
      handleCloseModal();
      await fetchDashboardData();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to delete complaint');
    } finally {
      setDeleteLoading(false);
    }
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case 'Pending':
        return <span className="badge badge-pending">Pending</span>;
      case 'In Progress':
        return <span className="badge badge-progress">In Progress</span>;
      case 'Resolved':
        return <span className="badge badge-resolved">Resolved</span>;
      default:
        return null;
    }
  };

  return (
    <div className="container" style={{ padding: '2rem 0' }}>
      <div style={{ marginBottom: '2.5rem' }}>
        <h1 style={{ fontSize: '2rem', fontFamily: 'var(--font-title)' }}>Officer Operations Room</h1>
        <p style={{ color: 'var(--text-secondary)' }}>Fulfill SDG 6 Clean water criteria by monitoring citizen submissions</p>
      </div>

      {error && (
        <div className="alert alert-error" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <AlertCircle size={18} />
          <span>{error}</span>
        </div>
      )}

      {/* Aggregate Stats Tiles */}
      <div className="stats-grid">
        <div className="stat-card" style={{ borderLeft: '4px solid var(--accent)' }}>
          <div className="stat-icon" style={{ background: 'rgba(34, 211, 238, 0.1)', color: 'var(--accent)' }}>
            <BarChart2 size={24} />
          </div>
          <div className="stat-info">
            <h3>Total Filed</h3>
            <p>{stats.total}</p>
          </div>
        </div>

        <div className="stat-card" style={{ borderLeft: '4px solid var(--status-pending)' }}>
          <div className="stat-icon" style={{ background: 'var(--status-pending-bg)', color: 'var(--status-pending)' }}>
            <Clock size={24} />
          </div>
          <div className="stat-info">
            <h3>Pending</h3>
            <p>{stats.pending}</p>
          </div>
        </div>

        <div className="stat-card" style={{ borderLeft: '4px solid var(--status-progress)' }}>
          <div className="stat-icon" style={{ background: 'var(--status-progress-bg)', color: 'var(--status-progress)' }}>
            <Building size={24} />
          </div>
          <div className="stat-info">
            <h3>In Progress</h3>
            <p>{stats.inProgress}</p>
          </div>
        </div>

        <div className="stat-card" style={{ borderLeft: '4px solid var(--status-resolved)' }}>
          <div className="stat-icon" style={{ background: 'var(--status-resolved-bg)', color: 'var(--status-resolved)' }}>
            <CheckCircle size={24} />
          </div>
          <div className="stat-info">
            <h3>Resolved</h3>
            <p>{stats.resolved}</p>
          </div>
        </div>
      </div>

      {/* Controls & Filter Bar */}
      <div className="filters-bar">
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flex: '1' }}>
          <Search size={18} color="var(--text-muted)" />
          <input
            type="text"
            className="form-control"
            placeholder="Filter location (e.g. Sector V)"
            value={locationSearch}
            onChange={(e) => setLocationSearch(e.target.value)}
            style={{ border: 'none', background: 'transparent', padding: '0.4rem 0.5rem' }}
          />
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <Filter size={16} color="var(--text-muted)" />
          <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Status:</span>
          <select
            className="form-control"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            style={{ width: '150px', padding: '0.4rem 0.8rem', fontSize: '0.85rem' }}
          >
            <option value="All">All Statuses</option>
            <option value="Pending">Pending</option>
            <option value="In Progress">In Progress</option>
            <option value="Resolved">Resolved</option>
          </select>
        </div>
      </div>

      {/* Complaints Table */}
      {loading ? (
        <div style={{ textAlign: 'center', padding: '4rem 0' }}>
          <div style={{
            width: '40px',
            height: '40px',
            border: '3px solid #1e294b',
            borderTopColor: '#0284c7',
            borderRadius: '50%',
            animation: 'spin 1s linear infinite',
            margin: '0 auto 1.5rem'
          }}></div>
          <p style={{ color: 'var(--text-secondary)' }}>Fetching reports ledger...</p>
        </div>
      ) : complaints.length === 0 ? (
        <div className="card" style={{ textAlign: 'center', padding: '3rem' }}>
          <p style={{ color: 'var(--text-secondary)' }}>No water reports match current filter query.</p>
        </div>
      ) : (
        <div className="table-responsive">
          <table className="table">
            <thead>
              <tr>
                <th>Date</th>
                <th>Subject Topic</th>
                <th>Category</th>
                <th>Location</th>
                <th>Submitted By</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {complaints.map((item) => (
                <tr key={item._id}>
                  <td>{new Date(item.createdAt).toLocaleDateString()}</td>
                  <td style={{ fontWeight: '600' }}>{item.title}</td>
                  <td>
                    <span className="badge badge-pending" style={{ fontSize: '0.7rem' }}>{item.issueType}</span>
                  </td>
                  <td>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.25rem' }}>
                      <MapPin size={12} color="var(--text-muted)" /> {item.location}
                    </span>
                  </td>
                  <td>
                    <div style={{ fontSize: '0.85rem' }}>{item.citizen?.name || 'Deleted User'}</div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{item.citizen?.email || '-'}</div>
                  </td>
                  <td>{getStatusBadge(item.status)}</td>
                  <td>
                    <button 
                      onClick={() => handleOpenModal(item)} 
                      className="btn btn-secondary btn-sm"
                      style={{ display: 'inline-flex', alignItems: 'center', gap: '0.25rem' }}
                    >
                      <Eye size={12} />
                      <span>Review</span>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Modal Review Window */}
      {selectedItem && (
        <div className="modal-overlay">
          <div className="modal-content" style={{ maxWidth: '600px' }}>
            <div className="modal-header">
              <h2 style={{ fontSize: '1.25rem' }}>Review water report</h2>
              <button onClick={handleCloseModal} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)' }}>
                <X size={20} />
              </button>
            </div>
            
            <form onSubmit={handleUpdate}>
              <div className="modal-body" style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                <div style={{ borderBottom: '1px solid var(--border-color)', paddingBottom: '1rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', gap: '0.5rem', marginBottom: '0.5rem' }}>
                    <span className="badge badge-progress" style={{ fontSize: '0.75rem' }}>{selectedItem.issueType}</span>
                    <span>{getStatusBadge(selectedItem.status)}</span>
                  </div>
                  <h3 style={{ fontSize: '1.3rem', marginBottom: '0.25rem' }}>{selectedItem.title}</h3>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>
                    Reporter: {selectedItem.citizen?.name} ({selectedItem.citizen?.email})
                  </p>
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.8rem', marginTop: '0.25rem' }}>
                    Fielded Location: {selectedItem.location} | Date: {new Date(selectedItem.createdAt).toLocaleString()}
                  </p>
                </div>

                <div>
                  <h4 style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', marginBottom: '0.25rem' }}>Problem Description</h4>
                  <p style={{ padding: '0.75rem', background: 'rgba(0,0,0,0.15)', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-sm)', fontSize: '0.9rem' }}>
                    {selectedItem.description}
                  </p>
                </div>

                {selectedItem.image && (
                  <div>
                    <h4 style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', marginBottom: '0.25rem' }}>Evidence Attachment</h4>
                    <img 
                      src={selectedItem.image} 
                      alt="Review Material" 
                      style={{ width: '100%', maxHeight: '200px', objectFit: 'cover', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-color)' }}
                      onError={(e) => { e.target.style.display = 'none'; }}
                    />
                  </div>
                )}

                <div style={{ borderTop: '1px solid var(--border-color)', paddingTop: '1rem', display: 'grid', gridTemplateColumns: '1fr', gap: '1rem' }}>
                  <div className="form-group" style={{ marginBottom: '0' }}>
                    <label className="form-label">Set Resolution Status</label>
                    <select
                      className="form-control"
                      value={modalStatus}
                      onChange={(e) => setModalStatus(e.target.value)}
                      required
                    >
                      <option value="Pending">Pending</option>
                      <option value="In Progress">In Progress</option>
                      <option value="Resolved">Resolved</option>
                    </select>
                  </div>

                  <div className="form-group" style={{ marginBottom: '0' }}>
                    <label className="form-label">Government Officer Remarks</label>
                    <textarea
                      className="form-control"
                      placeholder="e.g. Dispatch team sent / Pipes fixed."
                      value={modalRemarks}
                      onChange={(e) => setModalRemarks(e.target.value)}
                      style={{ minHeight: '80px' }}
                    />
                  </div>
                </div>
              </div>

              <div className="modal-footer" style={{ justifyContent: 'space-between' }}>
                <button 
                  type="button" 
                  onClick={() => handleDelete(selectedItem._id)} 
                  className="btn btn-danger btn-sm"
                  style={{ display: 'inline-flex', alignItems: 'center', gap: '0.25rem' }}
                  disabled={deleteLoading}
                >
                  <Trash2 size={14} />
                  <span>Delete report</span>
                </button>

                <div style={{ display: 'flex', gap: '0.5rem' }}>
                  <button type="button" onClick={handleCloseModal} className="btn btn-secondary btn-sm">
                    Cancel
                  </button>
                  <button type="submit" className="btn btn-primary btn-sm" disabled={updateLoading}>
                    {updateLoading ? 'Saving...' : 'Save Resolution'}
                  </button>
                </div>
              </div>
            </form>
          </div>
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

export default OfficerDashboard;
