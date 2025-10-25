import React, { useState, useEffect } from 'react';
import { submitNomination } from '../../../utils/api';
import { FormData, ValidationErrors } from '../../../types';
import { validateForm, showToast, getUserId } from '../../../utils/helpers';

const NominationForm: React.FC = () => {
  const [formData, setFormData] = useState<FormData>({
    cafe_name: '',
    address: '',
    facebook_link: '',
    reason: '',
    latitude: 0,
    longitude: 0,
    user_id: ''
  });
  const [charCount, setCharCount] = useState(0);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setFormData(prev => ({
      ...prev,
      user_id: getUserId()
    }));
  }, []);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));

    if (name === 'reason') {
      setCharCount(value.length);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    const errors = validateForm(formData);
    if (Object.keys(errors).length > 0) {
      showToast('Please fix the form errors', 'error');
      return;
    }
    
    setLoading(true);
    
    try {
      await submitNomination(formData);
      showToast('Nomination submitted successfully! Thank you for contributing to our community.', 'success');
      
      // Reset form
      setFormData({
        cafe_name: '',
        address: '',
        facebook_link: '',
        reason: '',
        latitude: 0,
        longitude: 0,
        user_id: getUserId()
      });
      setCharCount(0);
    } catch (error) {
      showToast('Error submitting nomination. Please try again.', 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-lg p-8">
      <form onSubmit={handleSubmit}>
        <div className="grid md:grid-cols-2 gap-6">
          <div className="form-group">
            <label htmlFor="cafe_name" className="form-label">Café Name *</label>
            <input
              type="text"
              id="cafe_name"
              name="cafe_name"
              className="form-input"
              placeholder="e.g., Brew & Beans Coffee"
              value={formData.cafe_name}
              onChange={handleInputChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="address" className="form-label">Address *</label>
            <input
              type="text"
              id="address"
              name="address"
              className="form-input"
              placeholder="Start typing the address..."
              value={formData.address}
              onChange={handleInputChange}
              required
            />
            <p className="text-sm text-cafe-brown mt-1">
              Use Google Places autocomplete for accurate location
            </p>
          </div>
        </div>

        <div className="form-group">
          <label htmlFor="facebook_link" className="form-label">Facebook Page (Optional)</label>
          <input
            type="url"
            id="facebook_link"
            name="facebook_link"
            className="form-input"
            placeholder="https://facebook.com/your-cafe-page"
            value={formData.facebook_link}
            onChange={handleInputChange}
          />
          <p className="text-sm text-cafe-brown mt-1">
            Must start with https://facebook.com/
          </p>
        </div>

        <div className="form-group">
          <label htmlFor="reason" className="form-label">Why do you love this café? *</label>
          <textarea
            id="reason"
            name="reason"
            className="form-input form-textarea"
            placeholder="Tell us what makes this café special... (max 250 characters)"
            maxLength={250}
            value={formData.reason}
            onChange={handleInputChange}
            required
          />
          <div className="flex justify-between text-sm text-cafe-brown mt-1">
            <span>Share what makes this café unique</span>
            <span>{charCount} / 250</span>
          </div>
        </div>

        <div className="form-group">
          <label htmlFor="photo" className="form-label">Café Photo (Optional)</label>
          <input
            type="file"
            id="photo"
            name="photo"
            accept="image/*"
            className="form-input"
          />
          <p className="text-sm text-cafe-brown mt-1">
            JPG, PNG, or GIF. Max 5MB.
          </p>
        </div>

        <div className="text-center">
          <button
            type="submit"
            className="btn-cafe px-8 py-3 text-lg"
            disabled={loading}
          >
            {loading ? <div className="spinner"></div> : 'Submit Nomination'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default NominationForm;
