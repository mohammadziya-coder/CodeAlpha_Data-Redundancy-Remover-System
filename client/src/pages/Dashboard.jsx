import React, { useState, useEffect } from 'react';
import api from '../services/api';
import { FiUploadCloud, FiDownload, FiTrash2, FiSearch, FiCheckCircle, FiXCircle, FiActivity } from 'react-icons/fi';

const Dashboard = () => {
  const [stats, setStats] = useState({ totalRecords: 0, duplicatesRejected: 0, uniqueRecordsStored: 0 });
  const [records, setRecords] = useState([]);
  const [auditLogs, setAuditLogs] = useState([]);
  const [file, setFile] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [message, setMessage] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');

  const fetchDashboardData = async () => {
    try {
      const [statsRes, recordsRes, logsRes] = await Promise.all([
        api.get('/records/stats'),
        api.get('/records'),
        api.get('/records/audit-logs')
      ]);
      setStats(statsRes.data);
      setRecords(recordsRes.data.records);
      setAuditLogs(logsRes.data);
    } catch (error) {
      console.error('Error fetching dashboard data', error);
    }
  };

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const handleSearch = async (e) => {
    e.preventDefault();
    try {
      const res = await api.get(`/records?search=${searchQuery}`);
      setRecords(res.data.records);
    } catch (error) {
      console.error(error);
    }
  };

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
  };

  const handleUpload = async (e) => {
    e.preventDefault();
    if (!file) return;

    const formData = new FormData();
    formData.append('file', file);

    setUploading(true);
    setMessage(null);

    try {
      const res = await api.post('/records/upload', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      setMessage({ type: 'success', text: `Success: ${res.data.storedCount} records stored, ${res.data.duplicateCount} duplicates rejected.` });
      setFile(null);
      // Reset file input
      document.getElementById('fileUpload').value = '';
      fetchDashboardData();
    } catch (error) {
      setMessage({ type: 'error', text: error.response?.data?.message || 'Upload failed' });
    } finally {
      setUploading(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this record?')) {
      try {
        await api.delete(`/records/${id}`);
        fetchDashboardData();
      } catch (error) {
        console.error(error);
      }
    }
  };

  const handleExport = async () => {
    try {
      const response = await api.get('/records/export', { responseType: 'blob' });
      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', 'records_export.csv');
      document.body.appendChild(link);
      link.click();
      link.remove();
      fetchDashboardData(); // to update audit log
    } catch (error) {
      console.error('Export failed', error);
    }
  };

  return (
    <div className="container animate-fade-in">
      
      {/* Stats Section */}
      <div className="grid grid-cols-3" style={{ marginBottom: '2rem' }}>
        <div className="glass-panel" style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div style={{ padding: '1rem', background: 'rgba(99, 102, 241, 0.1)', borderRadius: '12px', color: 'var(--primary)' }}>
            <FiDatabase size={24} />
          </div>
          <div>
            <h3 style={{ fontSize: '2rem', margin: 0 }}>{stats.totalRecords}</h3>
            <p style={{ color: 'var(--text-muted)', margin: 0 }}>Total Unique Records</p>
          </div>
        </div>
        <div className="glass-panel" style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div style={{ padding: '1rem', background: 'rgba(239, 68, 68, 0.1)', borderRadius: '12px', color: 'var(--danger)' }}>
            <FiXCircle size={24} />
          </div>
          <div>
            <h3 style={{ fontSize: '2rem', margin: 0 }}>{stats.duplicatesRejected}</h3>
            <p style={{ color: 'var(--text-muted)', margin: 0 }}>Duplicates Rejected</p>
          </div>
        </div>
        <div className="glass-panel" style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div style={{ padding: '1rem', background: 'rgba(16, 185, 129, 0.1)', borderRadius: '12px', color: 'var(--success)' }}>
            <FiCheckCircle size={24} />
          </div>
          <div>
            <h3 style={{ fontSize: '2rem', margin: 0 }}>{stats.uniqueRecordsStored}</h3>
            <p style={{ color: 'var(--text-muted)', margin: 0 }}>Successfully Stored</p>
          </div>
        </div>
      </div>

      <div className="grid" style={{ gridTemplateColumns: '2fr 1fr', gap: '2rem' }}>
        
        {/* Main Content Area */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          
          {/* Upload Section */}
          <div className="glass-panel">
            <h3 style={{ marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <FiUploadCloud className="gradient-text" /> Upload Data (CSV/JSON)
            </h3>
            
            {message && (
              <div style={{ 
                padding: '1rem', 
                marginBottom: '1rem', 
                borderRadius: '8px',
                background: message.type === 'success' ? 'rgba(16, 185, 129, 0.1)' : 'rgba(239, 68, 68, 0.1)',
                color: message.type === 'success' ? 'var(--success)' : 'var(--danger)',
                border: `1px solid ${message.type === 'success' ? 'rgba(16, 185, 129, 0.2)' : 'rgba(239, 68, 68, 0.2)'}`
              }}>
                {message.text}
              </div>
            )}

            <form onSubmit={handleUpload} className="flex items-center" style={{ gap: '1rem' }}>
              <input 
                type="file" 
                id="fileUpload"
                accept=".csv, .json" 
                onChange={handleFileChange} 
                className="form-control"
              />
              <button type="submit" className="btn btn-primary" disabled={!file || uploading} style={{ whiteSpace: 'nowrap' }}>
                {uploading ? 'Processing...' : 'Process & Upload'}
              </button>
            </form>
          </div>

          {/* Records Table */}
          <div className="glass-panel">
            <div className="flex justify-between items-center" style={{ marginBottom: '1.5rem' }}>
              <h3>Unique Records</h3>
              <div className="flex items-center" style={{ gap: '1rem' }}>
                <form onSubmit={handleSearch} className="flex items-center" style={{ position: 'relative' }}>
                  <FiSearch style={{ position: 'absolute', left: '0.75rem', color: 'var(--text-muted)' }} />
                  <input 
                    type="text" 
                    className="form-control" 
                    placeholder="Search data..." 
                    style={{ paddingLeft: '2.5rem', width: '250px' }}
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                </form>
                <button onClick={handleExport} className="btn" style={{ background: 'rgba(255,255,255,0.05)' }}>
                  <FiDownload /> Export CSV
                </button>
              </div>
            </div>

            <div className="table-container">
              <table>
                <thead>
                  <tr>
                    <th>Data Summary</th>
                    <th>Date Added</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {records.length === 0 ? (
                    <tr>
                      <td colSpan="3" style={{ textAlign: 'center', color: 'var(--text-muted)' }}>No records found.</td>
                    </tr>
                  ) : records.map(record => (
                    <tr key={record._id}>
                      <td style={{ maxWidth: '300px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                        {JSON.stringify(record.data)}
                      </td>
                      <td>{new Date(record.createdAt).toLocaleDateString()}</td>
                      <td>
                        <button onClick={() => handleDelete(record._id)} className="btn btn-danger" style={{ padding: '0.4rem 0.8rem', fontSize: '0.8rem' }}>
                          <FiTrash2 />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Audit Log Sidebar */}
        <div className="glass-panel" style={{ alignSelf: 'start', height: '100%', maxHeight: '800px', overflowY: 'auto' }}>
          <h3 style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <FiActivity className="gradient-text" /> Audit Log
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {auditLogs.length === 0 ? (
              <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>No activity logged yet.</p>
            ) : auditLogs.map(log => (
              <div key={log._id} style={{ 
                padding: '1rem', 
                background: 'rgba(0,0,0,0.2)', 
                borderRadius: '8px',
                borderLeft: `4px solid ${log.eventType === 'DUPLICATE_REJECTED' ? 'var(--danger)' : log.eventType === 'UNIQUE_STORED' ? 'var(--success)' : 'var(--primary)'}`
              }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                  <span className={`badge ${log.eventType === 'DUPLICATE_REJECTED' ? 'badge-danger' : log.eventType === 'UNIQUE_STORED' ? 'badge-success' : ''}`}>
                    {log.eventType.replace('_', ' ')}
                  </span>
                  <small style={{ color: 'var(--text-muted)' }}>
                    {new Date(log.createdAt).toLocaleTimeString()}
                  </small>
                </div>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', margin: 0, wordBreak: 'break-all' }}>
                  {log.details.rejectedData ? JSON.stringify(log.details.rejectedData) : log.details.storedData ? JSON.stringify(log.details.storedData) : 'Action performed'}
                </p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};

// Simple icon for stats since it wasn't imported properly above
const FiDatabase = ({ size }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <ellipse cx="12" cy="5" rx="9" ry="3"></ellipse>
    <path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"></path>
    <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"></path>
  </svg>
);

export default Dashboard;
