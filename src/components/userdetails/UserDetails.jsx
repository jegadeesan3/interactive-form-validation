import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { deleteEntry, updateEntry, addNewEntry } from '../../redux/formSlice';
import './UserDetails.css';

const UserDetails = () => {
  const dispatch = useDispatch();
  const { submittedData, isSubmitted } = useSelector(state => state.form);
  const [editingId, setEditingId] = useState(null);
  const [editForm, setEditForm] = useState({});

  const handleEdit = (entry) => {
    setEditingId(entry.id);
    setEditForm(entry);
  };

  const handleUpdate = (id) => {
    dispatch(updateEntry({ id, updatedData: editForm }));
    setEditingId(null);
    setEditForm({});
  };

  const handleCancelEdit = () => {
    setEditingId(null);
    setEditForm({});
  };

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this entry?')) {
      dispatch(deleteEntry(id));
    }
  };

  const handleAddNew = () => {
    dispatch(addNewEntry());
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const maskPassword = (password) => {
    return '•'.repeat(password.length);
  };

  if (!isSubmitted && submittedData.length === 0) {
    return (
      <div className="details-container">
        <div className="empty-state animate-fadeIn">
          <div className="empty-icon">📝</div>
          <h3>No Submissions Yet</h3>
          <p>Fill out the form to see your details here!</p>
        </div>
      </div>
    );
  }

  return (
    <div className="details-container">
      <div className="details-header">
        <h2 className="details-title">User Submissions</h2>
        <button 
          onClick={handleAddNew}
          className="btn btn-primary add-new-btn animate-pulse"
        >
          + Add New Entry
        </button>
      </div>

      <div className="submissions-grid">
        {submittedData.map((entry, index) => (
          <div key={entry.id} className="submission-card animate-slideIn" style={{ animationDelay: `${index * 0.1}s` }}>
            {editingId === entry.id ? (
              <div className="edit-form">
                <h4>Edit User Details</h4>
                <div className="edit-fields">
                  {Object.entries(entry).map(([key, value]) => {
                    if (key === 'id' || key === 'submittedAt' || key === 'password' || key === 'confirmPassword') return null;
                    
                    return (
                      <div key={key} className="edit-field">
                        <label className="edit-label">
                          {key.charAt(0).toUpperCase() + key.slice(1).replace(/([A-Z])/g, ' $1')}:
                        </label>
                        <input
                          type="text"
                          value={editForm[key] || ''}
                          onChange={(e) => setEditForm(prev => ({ ...prev, [key]: e.target.value }))}
                          className="edit-input"
                        />
                      </div>
                    );
                  })}
                </div>
                <div className="edit-actions">
                  <button onClick={() => handleUpdate(entry.id)} className="btn btn-success">
                    Save
                  </button>
                  <button onClick={handleCancelEdit} className="btn btn-secondary">
                    Cancel
                  </button>
                </div>
              </div>
            ) : (
              <>
                <div className="card-header">
                  <h3 className="user-name">{entry.firstName} {entry.lastName}</h3>
                  <div className="card-actions">
                    <button 
                      onClick={() => handleEdit(entry)}
                      className="btn-action edit-btn"
                      title="Edit"
                    >
                      ✏️
                    </button>
                    <button 
                      onClick={() => handleDelete(entry.id)}
                      className="btn-action delete-btn"
                      title="Delete"
                    >
                      🗑️
                    </button>
                  </div>
                </div>

                <div className="card-content">
                  <div className="detail-row">
                    <span className="detail-label">Email:</span>
                    <span className="detail-value">{entry.email}</span>
                  </div>
                  <div className="detail-row">
                    <span className="detail-label">Phone:</span>
                    <span className="detail-value">{entry.phone}</span>
                  </div>
                  <div className="detail-row">
                    <span className="detail-label">Date of Birth:</span>
                    <span className="detail-value">{new Date(entry.dateOfBirth).toLocaleDateString()}</span>
                  </div>
                  <div className="detail-row">
                    <span className="detail-label">Address:</span>
                    <span className="detail-value">{entry.address}</span>
                  </div>
                  <div className="detail-row">
                    <span className="detail-label">City:</span>
                    <span className="detail-value">{entry.city}</span>
                  </div>
                  <div className="detail-row">
                    <span className="detail-label">ZIP Code:</span>
                    <span className="detail-value">{entry.zipCode}</span>
                  </div>
                  <div className="detail-row">
                    <span className="detail-label">Country:</span>
                    <span className="detail-value">{entry.country}</span>
                  </div>
                  <div className="detail-row">
                    <span className="detail-label">Occupation:</span>
                    <span className="detail-value">{entry.occupation || 'Not specified'}</span>
                  </div>
                  <div className="detail-row">
                    <span className="detail-label">Password:</span>
                    <span className="detail-value password-mask">{maskPassword(entry.password)}</span>
                  </div>
                </div>

                <div className="card-footer">
                  <span className="submission-time">
                    Submitted: {formatDate(entry.submittedAt)}
                  </span>
                </div>
              </>
            )}
          </div>
        ))}
      </div>

      {submittedData.length > 0 && (
        <div className="summary-card animate-fadeIn">
          <h4>Summary</h4>
          <p>Total Submissions: <strong>{submittedData.length}</strong></p>
          <p>Latest Submission: <strong>{submittedData[0] ? formatDate(submittedData[0].submittedAt) : 'N/A'}</strong></p>
        </div>
      )}
    </div>
  );
};

export default UserDetails;