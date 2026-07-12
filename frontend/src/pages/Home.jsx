import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Droplet, ShieldAlert, Award, FileText, CheckCircle } from 'lucide-react';

const Home = () => {
  const { isAuthenticated, isCitizen, isOfficer } = useAuth();

  return (
    <div className="container" style={{ paddingBottom: '4rem' }}>
      <header className="hero-sec">
        <div style={{ display: 'inline-flex', padding: '0.75rem', borderRadius: '50%', background: 'var(--primary-light)', marginBottom: '1.5rem' }}>
          <Droplet size={48} color="#0284c7" fill="#0284c7" />
        </div>
        <h1 className="hero-title">
          Every Drop Counts. <br />
          <span className="gradient-text">AquaWatch SDG 6</span>
        </h1>
        <p className="hero-subtitle">
          AquaWatch is a digital water management interface aligned with UN Sustainable Development Goal 6 (Clean Water and Sanitation). Report sanitation and water supply issues directly to local authorities and follow up on their resolution.
        </p>
        
        <div className="hero-actions">
          {isAuthenticated ? (
            isCitizen ? (
              <>
                <Link to="/citizen-dashboard" className="btn btn-primary">
                  Go to Citizen Dashboard
                </Link>
                <Link to="/submit-complaint" className="btn btn-secondary">
                  Report Water Problem
                </Link>
              </>
            ) : (
              <Link to="/officer-dashboard" className="btn btn-primary">
                View Officer Portal
              </Link>
            )
          ) : (
            <>
              <Link to="/login" className="btn btn-primary">
                Get Started
              </Link>
              <Link to="/register" className="btn btn-secondary">
                Create Account
              </Link>
            </>
          )}
        </div>
      </header>

      <section style={{ margin: '3rem 0' }}>
        <h2 style={{ textAlign: 'center', fontFamily: 'var(--font-title)', marginBottom: '2.5rem', fontSize: '2rem' }}>
          How it Supports <span style={{ color: 'var(--accent)' }}>SDG 6 Indicator Goals</span>
        </h2>
        
        <div className="sdg-sec">
          <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            <div style={{ color: 'var(--accent)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <ShieldAlert size={20} />
              <h3 style={{ textTransform: 'none' }}>Report Instability & Pollutants</h3>
            </div>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>
              Citizens are empowered to file instant water stability, quality, or pipe leakage complaints. This matches SDG 6.3 parameters relating to ambient water quality monitoring.
            </p>
          </div>

          <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            <div style={{ color: 'var(--primary)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <CheckCircle size={20} />
              <h3 style={{ textTransform: 'none' }}>Governance & Quick Remediation</h3>
            </div>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>
              Officers log into a streamlined control board to assign, process, filter, write remarks and update reports, which enforces transparency and municipal accountability.
            </p>
          </div>
        </div>
      </section>

      <section className="card" style={{ background: 'rgba(99, 102, 241, 0.05)', textAlign: 'center', marginTop: '2rem' }}>
        <div style={{ display: 'flex', justifyContent: 'center', gap: '2rem', flexWrap: 'wrap' }}>
          <div style={{ flex: '1 1 200px' }}>
            <h4 style={{ fontSize: '2.5rem', color: 'var(--accent)', fontFamily: 'var(--font-title)' }}>100%</h4>
            <p style={{ color: 'var(--text-secondary)' }}>Accountable Governance</p>
          </div>
          <div style={{ flex: '1 1 200px' }}>
            <h4 style={{ fontSize: '2.5rem', color: 'var(--primary)', fontFamily: 'var(--font-title)' }}>Zero</h4>
            <p style={{ color: 'var(--text-secondary)' }}>Paper Waste Bureaucracy</p>
          </div>
          <div style={{ flex: '1 1 200px' }}>
            <h4 style={{ fontSize: '2.5rem', color: 'var(--status-resolved)', fontFamily: 'var(--font-title)' }}>Live</h4>
            <p style={{ color: 'var(--text-secondary)' }}>Status Tracking Timeline</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
