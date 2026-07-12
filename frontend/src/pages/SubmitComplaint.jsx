import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { FileCode, Upload, ArrowLeft, AlertCircle, Check } from 'lucide-react';

const SubmitComplaint = () => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [issueType, setIssueType] = useState('Water Leakage');
  const [location, setLocation] = useState('');
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const navigate = useNavigate();

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        setError('Image file is too large (max 5MB)');
        return;
      }
      setImage(file);
      setPreview(URL.createObjectURL(file));
      setError('');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!title || !description || !issueType || !location) {
      setError('Please fill in all required text fields.');
      return;
    }

    setLoading(true);
    try {
      const formData = new FormData();
      formData.append('title', title);
      formData.append('description', description);
      formData.append('issueType', issueType);
      formData.append('location', location);
      if (image) {
        formData.append('image', image);
      }

      await axios.post('/api/complaints', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });

      setLoading(false);
      navigate('/citizen-dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to submit report. Please double check database connections.');
      setLoading(false);
    }
  };

  return (
    <div className="container" style={{ padding: '2rem 0' }}>
      <button 
        onClick={() => navigate('/citizen-dashboard')} 
        className="btn btn-secondary btn-sm"
        style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', marginBottom: '1.5rem' }}
      >
        <ArrowLeft size={14} /> Back to Dashboard
      </button>

      <div className="card" style={{ maxWidth: '650px', margin: '0 auto' }}>
        <div style={{ borderBottom: '1px solid var(--border-color)', paddingBottom: '1rem', marginBottom: '1.5rem' }}>
          <h1 style={{ fontSize: '1.75rem', fontFamily: 'var(--font-title)' }}>Report SDG 6 Sanitation/Water Problem</h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Fill in correct municipal details to fast-track matching officer operations.</p>
        </div>

        {error && (
          <div className="alert alert-error" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <AlertCircle size={18} />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label" htmlFor="complaint-title">
              Complaint Subject Title *
            </label>
            <input
              id="complaint-title"
              type="text"
              className="form-control"
              placeholder="e.g. Pipe burst on Street 14"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <div className="form-group">
              <label className="form-label" htmlFor="complaint-type">
                Issue Category Type *
              </label>
              <select
                id="complaint-type"
                className="form-control"
                value={issueType}
                onChange={(e) => setIssueType(e.target.value)}
                style={{ appearance: 'none', background: 'rgba(11, 15, 25, 0.6) url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' width=\'24\' height=\'24\' viewBox=\'0 0 24 24\' fill=\'none\' stroke=\'%2364748b\' stroke-width=\'2\' stroke-linecap=\'round\' stroke-linejoin=\'round\'%3E%3Cpolyline points=\'6 9 12 15 18 9\'%3E%3C/polyline%3E%3C/svg%3E") no-repeat right 12px center', backgroundSize: '16px' }}
                required
              >
                <option value="Water Leakage">Water Leakage</option>
                <option value="Contaminated Water">Contaminated Water</option>
                <option value="No Water Supply">No Water Supply</option>
                <option value="Drainage Overflow">Drainage Overflow</option>
                <option value="Other">Other</option>
              </select>
            </div>
            
            <div className="form-group">
              <label className="form-label" htmlFor="complaint-location">
                Accurate Reference Location *
              </label>
              <input
                id="complaint-location"
                type="text"
                className="form-control"
                placeholder="e.g. Block C, Sector V"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                required
              />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="complaint-description">
              Describe the Problem In Detail *
            </label>
            <textarea
              id="complaint-description"
              className="form-control"
              placeholder="Provide exact details so municipal workers can locate and diagnose the issue easily."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label">Attach Visual Evidence Image (Optional)</label>
            <div className="upload-zone" onClick={() => document.getElementById('image-uploader').click()}>
              <Upload size={32} color="var(--text-muted)" style={{ margin: '0 auto 0.75rem' }} />
              <p style={{ fontWeight: '500', color: 'var(--text-primary)' }}>Click to upload file</p>
              <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '0.25rem' }}>Supports JPG, JPEG, PNG, WEBP (Max 5MB)</p>
              <input 
                id="image-uploader"
                type="file" 
                accept="image/*" 
                onChange={handleImageChange} 
                style={{ display: 'none' }}
              />
            </div>
            
            {preview && (
              <div style={{ textAlign: 'center', position: 'relative', marginTop: '1rem' }}>
                <img src={preview} alt="Upload Preview" className="upload-preview" />
                <button 
                  type="button" 
                  onClick={() => { setImage(null); setPreview(''); }}
                  className="btn btn-secondary btn-sm"
                  style={{ position: 'absolute', top: '10px', right: '10px', background: 'rgba(15,23,42,0.8)' }}
                >
                  Remove
                </button>
              </div>
            )}
          </div>

          <div style={{ marginTop: '2rem', borderTop: '1px solid var(--border-color)', paddingTop: '1.5rem', display: 'flex', justifyContent: 'flex-end', gap: '1rem' }}>
            <button 
              type="button" 
              onClick={() => navigate('/citizen-dashboard')} 
              className="btn btn-secondary"
            >
              Cancel
            </button>
            <button 
              type="submit" 
              className="btn btn-primary"
              disabled={loading}
            >
              {loading ? 'Submitting Report...' : 'File SDG 6 Complaint'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default SubmitComplaint;
