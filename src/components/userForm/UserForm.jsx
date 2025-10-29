import React, { useState } from 'react';
import './UserForm.css';

const UserForm = () => {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
    dateOfBirth: '',
    address: '',
    city: '',
    zipCode: '',
    country: '',
    occupation: ''
  });

  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [showModal, setShowModal] = useState(false);

  const fields = [
    { name: 'firstName', label: 'First Name', type: 'text', required: true },
    { name: 'lastName', label: 'Last Name', type: 'text', required: true },
    { name: 'email', label: 'Email Address', type: 'email', required: true },
    { name: 'phone', label: 'Phone Number', type: 'tel', required: true },
    { name: 'password', label: 'Password', type: 'password', required: true },
    { name: 'confirmPassword', label: 'Confirm Password', type: 'password', required: true },
    { name: 'dateOfBirth', label: 'Date of Birth', type: 'date', required: true },
    { name: 'address', label: 'Street Address', type: 'text', required: true },
    { name: 'city', label: 'City', type: 'text', required: true },
    { name: 'zipCode', label: 'ZIP Code', type: 'text', required: true },
    { name: 'country', label: 'Country', type: 'text', required: true },
    { name: 'occupation', label: 'Occupation', type: 'text', required: false }
  ];

  const validateField = (name, value) => {
    const newErrors = { ...errors };
    
    switch (name) {
      case 'firstName':
      case 'lastName':
        if (!value.trim()) newErrors[name] = `${fields.find(f => f.name === name).label} is required`;
        else if (value.length < 2) newErrors[name] = 'Must be at least 2 characters';
        else delete newErrors[name];
        break;
      
      case 'email':
        if (!value) newErrors[name] = 'Email is required';
        else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) newErrors[name] = 'Invalid email format';
        else delete newErrors[name];
        break;
      
      case 'phone':
        if (!value) newErrors[name] = 'Phone number is required';
        else if (!/^\d{10,15}$/.test(value.replace(/\D/g, ''))) newErrors[name] = 'Invalid phone number (10-15 digits)';
        else delete newErrors[name];
        break;
      
      case 'password':
        if (!value) newErrors[name] = 'Password is required';
        else if (value.length < 8) newErrors[name] = 'Password must be at least 8 characters';
        else if (!/(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/.test(value)) newErrors[name] = 'Must include uppercase, lowercase and number';
        else delete newErrors[name];
        break;
      
      case 'confirmPassword':
        if (!value) newErrors[name] = 'Please confirm your password';
        else if (value !== formData.password) newErrors[name] = 'Passwords do not match';
        else delete newErrors[name];
        break;
      
      case 'dateOfBirth':
        if (!value) newErrors[name] = 'Date of birth is required';
        else {
          const birthDate = new Date(value);
          const today = new Date();
          const age = today.getFullYear() - birthDate.getFullYear();
          if (age < 18) newErrors[name] = 'Must be at least 18 years old';
          else delete newErrors[name];
        }
        break;

      case 'zipCode':
        if (!value) newErrors[name] = 'ZIP code is required';
        else if (!/^\d{5,6}(-\d{4})?$/.test(value)) newErrors[name] = 'Invalid ZIP code format';
        else delete newErrors[name];
        break;
      
      default:
        if (fields.find(f => f.name === name)?.required && !value) {
          newErrors[name] = `${fields.find(f => f.name === name).label} is required`;
        } else {
          delete newErrors[name];
        }
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    
    if (touched[name]) {
      validateField(name, value);
    }
  };

  const handleBlur = (e) => {
    const { name, value } = e.target;
    setTouched(prev => ({ ...prev, [name]: true }));
    validateField(name, value);
  };

  const validateAllFields = () => {
    const allTouched = {};
    let isValid = true;
    
    fields.forEach(field => {
      allTouched[field.name] = true;
      if (!validateField(field.name, formData[field.name])) {
        isValid = false;
      }
    });
    
    setTouched(allTouched);
    return isValid;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (validateAllFields()) {
      setShowModal(true);
    } else {
      alert('Please fix the errors before submitting.');
    }
  };

  const handleReset = () => {
    setFormData({
      firstName: '',
      lastName: '',
      email: '',
      phone: '',
      password: '',
      confirmPassword: '',
      dateOfBirth: '',
      address: '',
      city: '',
      zipCode: '',
      country: '',
      occupation: ''
    });
    setErrors({});
    setTouched({});
  };

  const closeModal = () => {
    setShowModal(false);
  };

  const maskPassword = (password) => {
    return '•'.repeat(password.length);
  };

  return (
    <div className="form-container">
      <div className="form-card">
        <h2 className="form-title">User Registration</h2>
        <form onSubmit={handleSubmit} className="animated-form">
          <div className="form-grid">
            {fields.map((field) => (
              <div key={field.name} className="form-group">
                <label htmlFor={field.name} className="form-label">
                  {field.label}
                  {field.required && <span className="required">*</span>}
                </label>
                <input
                  id={field.name}
                  name={field.name}
                  type={field.type}
                  value={formData[field.name]}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  className={`form-input ${errors[field.name] && touched[field.name] ? 'error' : ''} ${touched[field.name] && !errors[field.name] && formData[field.name] ? 'valid' : ''}`}
                  placeholder={`Enter your ${field.label.toLowerCase()}`}
                />
                {errors[field.name] && touched[field.name] && (
                  <div className="error-message animate-shake">
                    {errors[field.name]}
                  </div>
                )}
                {touched[field.name] && !errors[field.name] && formData[field.name] && (
                  <div className="success-message animate-bounce">
                    ✓ Valid
                  </div>
                )}
              </div>
            ))}
          </div>
          
          <div className="form-actions">
            <button 
              type="button" 
              onClick={handleReset}
              className="btn btn-secondary"
            >
              Clear Form
            </button>
            <button 
              type="submit"
              className="btn btn-primary"
            >
              Submit Registration
            </button>
          </div>
        </form>
      </div>

      {/* Modal for showing details */}
      {showModal && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3>Registration Successful! 🎉</h3>
              <button className="modal-close" onClick={closeModal}>×</button>
            </div>
            
            <div className="modal-body">
              <div className="user-details-grid">
                <div className="detail-section">
                  <h4>Personal Information</h4>
                  <div className="detail-row">
                    <span className="detail-label">Full Name:</span>
                    <span className="detail-value">{formData.firstName} {formData.lastName}</span>
                  </div>
                  <div className="detail-row">
                    <span className="detail-label">Email:</span>
                    <span className="detail-value">{formData.email}</span>
                  </div>
                  <div className="detail-row">
                    <span className="detail-label">Phone:</span>
                    <span className="detail-value">{formData.phone}</span>
                  </div>
                  <div className="detail-row">
                    <span className="detail-label">Date of Birth:</span>
                    <span className="detail-value">{new Date(formData.dateOfBirth).toLocaleDateString()}</span>
                  </div>
                  <div className="detail-row">
                    <span className="detail-label">Occupation:</span>
                    <span className="detail-value">{formData.occupation || 'Not specified'}</span>
                  </div>
                </div>

                <div className="detail-section">
                  <h4>Address Information</h4>
                  <div className="detail-row">
                    <span className="detail-label">Address:</span>
                    <span className="detail-value">{formData.address}</span>
                  </div>
                  <div className="detail-row">
                    <span className="detail-label">City:</span>
                    <span className="detail-value">{formData.city}</span>
                  </div>
                  <div className="detail-row">
                    <span className="detail-label">ZIP Code:</span>
                    <span className="detail-value">{formData.zipCode}</span>
                  </div>
                  <div className="detail-row">
                    <span className="detail-label">Country:</span>
                    <span className="detail-value">{formData.country}</span>
                  </div>
                </div>

                <div className="detail-section">
                  <h4>Security Information</h4>
                  <div className="detail-row">
                    <span className="detail-label">Password:</span>
                    <span className="detail-value password-mask">{maskPassword(formData.password)}</span>
                  </div>
                  <div className="detail-row">
                    <span className="detail-label">Account Status:</span>
                    <span className="detail-value status-verified">Verified ✓</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="modal-footer">
              <button onClick={closeModal} className="btn btn-primary">
                Close
              </button>
              <button 
                onClick={() => {
                  closeModal();
                  handleReset();
                }} 
                className="btn btn-secondary"
              >
                Create Another
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default UserForm;