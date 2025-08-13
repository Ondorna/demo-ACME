
import React, { useState } from 'react';
import { User, Mail, Lock, Calendar, Sparkles } from 'lucide-react';
import InputField from '../components/InputField.jsx';

const SignUpView = ({ controller }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    dateOfBirth: ''
  });
  
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleInputChange = (field) => (e) => {
    setFormData(prev => ({ ...prev, [field]: e.target.value }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    } else if (formData.name.trim().length < 2) {
      newErrors.name = 'Name must be at least 2 characters';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(formData.email)) {
        newErrors.email = 'Please enter a valid email address';
      }
    }

    if (!formData.password) {
      newErrors.password = 'Password is required';
    } else if (formData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters long';
    }

    if (!formData.dateOfBirth) {
      newErrors.dateOfBirth = 'Date of birth is required';
    } else {
      const birthDate = new Date(formData.dateOfBirth);
      const today = new Date();
      const age = today.getFullYear() - birthDate.getFullYear();
      if (age < 13) {
        newErrors.dateOfBirth = 'You must be at least 13 years old';
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);
    
    try {
      await controller.registerUser(formData);
      controller.navigateTo('skin-test');
    } catch (error) {
      setErrors({ general: error.message });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleBackToHome = () => {
    controller.navigateTo('landing');
  };

  const handleSwitchToLogin = () => {
    controller.navigateTo('login');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 to-blue-50 flex items-center justify-center px-6">
      <div className="max-w-md w-full bg-white rounded-2xl shadow-xl p-8">
        <div className="text-center mb-8">
          <Sparkles className="text-pink-500 w-12 h-12 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-gray-800">Create Account</h2>
          <p className="text-gray-600">Join us for personalized skincare</p>
        </div>

        {errors.general && (
          <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg">
            <p className="text-red-700 text-sm">{errors.general}</p>
          </div>
        )}

        <div>
          <InputField 
            type="text"
            placeholder="Enter your full name"
            icon={User}
            label="Full Name"
            value={formData.name}
            onChange={handleInputChange('name')}
            error={errors.name}
            required={true}
            disabled={isSubmitting}
          />
          
          <InputField 
            type="email"
            placeholder="Enter your email address"
            icon={Mail}
            label="Email Address"
            value={formData.email}
            onChange={handleInputChange('email')}
            error={errors.email}
            required={true}
            disabled={isSubmitting}
          />
          
          <InputField 
            type="password"
            placeholder="Create a secure password"
            icon={Lock}
            label="Password"
            value={formData.password}
            onChange={handleInputChange('password')}
            error={errors.password}
            required={true}
            disabled={isSubmitting}
          />
          
          <InputField 
            type="date"
            icon={Calendar}
            label="Date of Birth"
            value={formData.dateOfBirth}
            onChange={handleInputChange('dateOfBirth')}
            error={errors.dateOfBirth}
            required={true}
            disabled={isSubmitting}
          />

          <button 
            onClick={handleSubmit}
            disabled={isSubmitting}
            className={`
              w-full py-3 text-white rounded-lg font-semibold transition-all duration-300
              ${isSubmitting 
                ? 'bg-gray-400 cursor-not-allowed' 
                : 'bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700 hover:shadow-lg'
              }
            `}
          >
            {isSubmitting ? 'Creating Account...' : 'Create Account'}
          </button>
        </div>

        <div className="mt-6">
          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-gray-300"></div>
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-2 bg-white text-gray-500">Or continue with</span>
            </div>
          </div>
          
          <div className="mt-6 grid grid-cols-2 gap-3">
            <button className="w-full inline-flex justify-center py-2 px-4 border border-gray-300 rounded-md shadow-sm bg-white text-sm font-medium text-gray-500 hover:bg-gray-50 transition-colors">
              Google
            </button>
            <button className="w-full inline-flex justify-center py-2 px-4 border border-gray-300 rounded-md shadow-sm bg-white text-sm font-medium text-gray-500 hover:bg-gray-50 transition-colors">
              Facebook
            </button>
          </div>
        </div>

        <div className="mt-6 text-center">
          <p className="text-gray-600">
            Already have an account?{' '}
            <button
              onClick={handleSwitchToLogin}
              className="text-pink-500 hover:text-pink-600 font-medium transition-colors"
            >
              Sign in
            </button>
          </p>
        </div>

        <button
          onClick={handleBackToHome}
          className="w-full text-gray-500 hover:text-gray-700 transition-colors mt-4 font-medium"
        >
          ← Back to Home
        </button>
      </div>
    </div>
  );
};

export default SignUpView;
