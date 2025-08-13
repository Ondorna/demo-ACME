
import React, { useState } from 'react';
import { Mail, Lock, Sparkles } from 'lucide-react';
import InputField from '../components/InputField.jsx';

const LoginView = ({ controller }) => {
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);

  const handleInputChange = (field) => (e) => {
    setFormData(prev => ({ ...prev, [field]: e.target.value }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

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
      await controller.loginUser(formData.email, formData.password);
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

  const handleSwitchToSignUp = () => {
    controller.navigateTo('signup');
  };

  const handleContinueAsGuest = () => {
    controller.navigateTo('skin-test');
  };

  const handleForgotPassword = () => {
    alert('Forgot password functionality would be implemented here');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 to-blue-50 flex items-center justify-center px-6">
      <div className="max-w-md w-full bg-white rounded-2xl shadow-xl p-8">
        <div className="text-center mb-8">
          <Sparkles className="text-pink-500 w-12 h-12 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-gray-800">Welcome Back</h2>
          <p className="text-gray-600">Sign in to your account</p>
        </div>

        {errors.general && (
          <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg">
            <p className="text-red-700 text-sm">{errors.general}</p>
          </div>
        )}

        <div>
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
            placeholder="Enter your password"
            icon={Lock}
            label="Password"
            value={formData.password}
            onChange={handleInputChange('password')}
            error={errors.password}
            required={true}
            disabled={isSubmitting}
          />

          <div className="flex items-center justify-between mb-6">
            <label className="flex items-center">
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                className="h-4 w-4 text-pink-600 focus:ring-pink-500 border-gray-300 rounded"
              />
              <span className="ml-2 text-sm text-gray-600">Remember me</span>
            </label>
            
            <button
              onClick={handleForgotPassword}
              className="text-sm text-pink-500 hover:text-pink-600 font-medium transition-colors"
            >
              Forgot password?
            </button>
          </div>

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
            {isSubmitting ? 'Signing In...' : 'Sign In'}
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
            Don't have an account?{' '}
            <button
              onClick={handleSwitchToSignUp}
              className="text-pink-500 hover:text-pink-600 font-medium transition-colors"
            >
              Sign up
            </button>
          </p>
        </div>

        <div className="mt-4 text-center">
          <button
            onClick={handleContinueAsGuest}
            className="text-gray-500 hover:text-gray-700 transition-colors font-medium"
          >
            Continue as Guest
          </button>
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

export default LoginView;
