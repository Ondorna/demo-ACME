import React, { useState, useEffect } from 'react';
import { User, Mail, Lock, Calendar, ArrowRight, Shield, Heart, Sparkles, Eye, EyeOff, Menu, X, Clock, CheckCircle } from 'lucide-react';

class UserModel {
  constructor() {
    this.users = [];
    this.currentUser = null;
  }

  createUser(userData) {
    if (this.users.find(user => user.email === userData.email)) {
      throw new Error('Email already exists');
    }

    const user = {
      id: Date.now(),
      name: userData.name,
      email: userData.email,
      password: userData.password,
      dateOfBirth: userData.dateOfBirth,
      createdAt: new Date(),
      skinHistory: [],
      preferences: {}
    };

    this.users.push(user);
    return user;
  }

  login(email, password) {
    const user = this.users.find(u => u.email === email && u.password === password);
    if (user) {
      this.currentUser = user;
      return user;
    }
    return null;
  }

  logout() {
    this.currentUser = null;
  }

  getCurrentUser() {
    return this.currentUser;
  }

  isLoggedIn() {
    return this.currentUser !== null;
  }
}

class NavigationModel {
  constructor() {
    this.currentView = 'landing';
    this.history = ['landing'];
    this.params = {};
  }

  setView(view, params = {}) {
    if (this.currentView !== view) {
      this.history.push(this.currentView);
    }
    this.currentView = view;
    this.params = params;
  }

  goBack() {
    if (this.history.length > 1) {
      this.currentView = this.history.pop();
      this.params = {};
      return true;
    }
    return false;
  }

  getCurrentView() {
    return this.currentView;
  }

  canGoBack() {
    return this.history.length > 1;
  }
}

// ===== CONTROLLER =====
class AppController {
  constructor() {
    this.userModel = new UserModel();
    this.navigationModel = new NavigationModel();
    this.subscribers = [];
    this.loading = false;
    this.error = null;
  }

  subscribe(callback) {
    this.subscribers.push(callback);
  }

  notify() {
    this.subscribers.forEach(callback => {
      try {
        callback(this.getState());
      } catch (error) {
        console.error('Error in subscriber callback:', error);
      }
    });
  }

  getState() {
    return {
      currentView: this.navigationModel.getCurrentView(),
      currentUser: this.userModel.getCurrentUser(),
      loading: this.loading,
      error: this.error,
      canGoBack: this.navigationModel.canGoBack()
    };
  }

  navigateTo(view, params = {}) {
    this.navigationModel.setView(view, params);
    this.notify();
  }

  goBack() {
    const success = this.navigationModel.goBack();
    if (success) {
      this.notify();
    }
    return success;
  }

  getCurrentView() {
    return this.navigationModel.getCurrentView();
  }

  async registerUser(userData) {
    try {
      this.loading = true;
      this.error = null;

      if (!userData.name || !userData.email || !userData.password) {
        throw new Error('Please fill in all required fields');
      }

      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(userData.email)) {
        throw new Error('Please enter a valid email address');
      }

      if (userData.password.length < 6) {
        throw new Error('Password must be at least 6 characters long');
      }

      const user = this.userModel.createUser(userData);
      this.loading = false;
      this.notify();
      return user;
    } catch (error) {
      this.error = error.message;
      this.loading = false;
      this.notify();
      throw error;
    }
  }

  async loginUser(email, password) {
    try {
      this.loading = true;
      this.error = null;

      if (!email || !password) {
        throw new Error('Please enter both email and password');
      }

      const user = this.userModel.login(email, password);
      if (!user) {
        throw new Error('Invalid email or password');
      }

      this.loading = false;
      this.notify();
      return user;
    } catch (error) {
      this.error = error.message;
      this.loading = false;
      this.notify();
      throw error;
    }
  }

  logoutUser() {
    this.userModel.logout();
    this.navigateTo('landing');
  }

  getCurrentUser() {
    return this.userModel.getCurrentUser();
  }
}

// ===== COMPONENTS =====
const TypingText = ({ text, speed = 30, onComplete }) => {
  const [displayText, setDisplayText] = useState('');

  useEffect(() => {
    let i = 0;
    const timer = setInterval(() => {
      if (i < text.length) {
        setDisplayText(prev => prev + text.charAt(i));
        i++;
      } else {
        clearInterval(timer);
        onComplete && onComplete();
      }
    }, speed);

    return () => clearInterval(timer);
  }, [text, speed, onComplete]);

  return (
    <div className="bg-white rounded-2xl shadow-lg p-8 mb-8 max-w-3xl mx-auto">
      <div className="min-h-[120px] text-lg text-gray-700 leading-relaxed text-left">
        {displayText}
        <span className="ml-1 animate-pulse">|</span>
      </div>
    </div>
  );
};

const Header = ({ onLogin, onSignUp, user, onLogout }) => {
  const [showMobileMenu, setShowMobileMenu] = useState(false);

  return (
    <header className="p-6 flex justify-between items-center bg-white/80 backdrop-blur-sm border-b border-gray-100 relative">
      <div className="flex items-center space-x-2">
        <Sparkles className="text-pink-500 w-8 h-8" />
        <h1 className="text-2xl font-bold bg-gradient-to-r from-pink-500 to-blue-500 bg-clip-text text-transparent">
          SkinCare Pro
        </h1>
      </div>

      <div className="hidden md:flex items-center space-x-4">
        {user ? (
          <>
            <span className="text-gray-700 font-medium">Welcome, {user.name}</span>
            <button onClick={onLogout} className="px-4 py-2 text-gray-600 hover:text-gray-800 font-medium transition-colors">
              Logout
            </button>
          </>
        ) : (
          <>
            <button onClick={onLogin} className="px-4 py-2 text-gray-600 hover:text-gray-800 font-medium transition-colors">
              Login
            </button>
            <button onClick={onSignUp} className="px-6 py-2 bg-pink-500 text-white rounded-lg hover:bg-pink-600 transition-colors font-medium">
              Sign Up
            </button>
          </>
        )}
      </div>

      <div className="md:hidden">
        <button onClick={() => setShowMobileMenu(!showMobileMenu)} className="p-2 text-gray-600 hover:text-gray-800 transition-colors">
          {showMobileMenu ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {showMobileMenu && (
        <div className="absolute top-full left-0 right-0 bg-white shadow-lg border-t border-gray-100 md:hidden z-50">
          <div className="p-4 space-y-4">
            {user ? (
              <>
                <div className="text-gray-700 font-medium">Welcome, {user.name}</div>
                <button onClick={() => { onLogout(); setShowMobileMenu(false); }} className="w-full text-left px-4 py-2 text-gray-600 hover:text-gray-800 font-medium transition-colors">
                  Logout
                </button>
              </>
            ) : (
              <>
                <button onClick={() => { onLogin(); setShowMobileMenu(false); }} className="w-full text-left px-4 py-2 text-gray-600 hover:text-gray-800 font-medium transition-colors">
                  Login
                </button>
                <button onClick={() => { onSignUp(); setShowMobileMenu(false); }} className="w-full px-6 py-2 bg-pink-500 text-white rounded-lg hover:bg-pink-600 transition-colors font-medium">
                  Sign Up
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
};

const PrivacyCard = ({ compact = false, className = "" }) => {
  if (compact) {
    return (
      <div className={`bg-gradient-to-r from-green-50 to-blue-50 rounded-lg p-4 border border-green-200 ${className}`}>
        <div className="flex items-center justify-center">
          <Shield className="text-green-500 w-5 h-5 mr-2" />
          <span className="text-sm font-medium text-gray-800">
            Your data is private and secure
          </span>
        </div>
      </div>
    );
  }

  return (
    <div className={`bg-gradient-to-r from-green-50 to-blue-50 rounded-2xl p-6 mb-8 border border-green-200 ${className}`}>
      <div className="flex items-center justify-center mb-4">
        <Shield className="text-green-500 w-6 h-6 mr-2" />
        <h3 className="text-xl font-bold text-gray-800">Your Privacy Matters!</h3>
      </div>
      <p className="text-gray-700 text-center">
        Rest assured, all the information you provide will remain completely{' '}
        <strong>private</strong> and will <strong>not be stored</strong>. After the test is complete, 
        your data is securely deleted. Your trust is our priority.
      </p>
    </div>
  );
};

const InputField = ({ type = "text", placeholder = "", icon: Icon, label, value = "", onChange, error = "", required = false, disabled = false }) => {
  const [showPassword, setShowPassword] = useState(false);
  const [isFocused, setIsFocused] = useState(false);

  const isPasswordType = type === 'password';
  const inputType = isPasswordType && showPassword ? 'text' : type;

  return (
    <div className="mb-6">
      <label className="block text-sm font-medium text-gray-700 mb-2">
        {label}
        {required && <span className="text-red-500 ml-1">*</span>}
      </label>

      <div className="relative">
        {Icon && <Icon className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />}
        
        <input
          type={inputType}
          value={value}
          onChange={onChange}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          disabled={disabled}
          className={`w-full ${Icon ? 'pl-10' : 'pl-4'} ${isPasswordType ? 'pr-10' : 'pr-4'} py-3 border ${error ? 'border-red-300' : isFocused ? 'border-pink-500' : 'border-gray-300'} rounded-lg ${error ? 'focus:ring-red-500' : 'focus:ring-pink-500'} focus:ring-2 focus:border-transparent outline-none transition-all duration-300 ${disabled ? 'bg-gray-50 text-gray-500 cursor-not-allowed' : 'bg-white'} ${error ? 'bg-red-50' : ''}`}
          placeholder={placeholder}
        />

        {isPasswordType && (
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
          >
            {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
          </button>
        )}
      </div>

      {error && (
        <p className="mt-2 text-sm text-red-600">{error}</p>
      )}
    </div>
  );
};

const TestCard = ({ type, title, description, features = [], duration, onSelect, recommended = false, disabled = false }) => {
  const getTestIcon = () => {
    switch (type) {
      case 'simple':
        return <Heart className="text-white w-8 h-8" />;
      case 'deep':
        return <Sparkles className="text-white w-8 h-8" />;
      default:
        return <CheckCircle className="text-white w-8 h-8" />;
    }
  };

  const getIconGradient = () => {
    switch (type) {
      case 'simple':
        return 'bg-gradient-to-r from-pink-400 to-pink-600';
      case 'deep':
        return 'bg-gradient-to-r from-purple-500 to-purple-600';
      default:
        return 'bg-gradient-to-r from-blue-400 to-blue-600';
    }
  };

  const getFeatureDotColor = () => {
    switch (type) {
      case 'simple':
        return 'bg-pink-400';
      case 'deep':
        return 'bg-purple-500';
      default:
        return 'bg-blue-400';
    }
  };

  return (
    <div className={`bg-white rounded-2xl shadow-lg p-8 border-2 border-transparent hover:border-pink-200 transition-all duration-300 hover:shadow-xl relative ${disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer hover:transform hover:-translate-y-1'}`}>
      {recommended && (
        <div className="absolute top-4 right-4 bg-gradient-to-r from-purple-500 to-purple-600 text-white px-3 py-1 rounded-full text-xs font-semibold">
          RECOMMENDED
        </div>
      )}
      
      <div className="text-center">
        <div className={`w-16 h-16 ${getIconGradient()} rounded-full flex items-center justify-center mx-auto mb-6`}>
          {getTestIcon()}
        </div>
        
        <h3 className="text-2xl font-bold text-gray-800 mb-4">{title}</h3>
        
        {duration && (
          <div className="flex items-center justify-center mb-4 text-gray-600">
            <Clock className="w-4 h-4 mr-2" />
            <span className="text-sm font-medium">{duration}</span>
          </div>
        )}
        
        <p className="text-gray-600 mb-6 leading-relaxed">{description}</p>
        
        {features.length > 0 && (
          <div className="space-y-3 mb-8 text-left">
            {features.map((feature, index) => (
              <div key={index} className="flex items-center text-sm text-gray-600">
                <div className={`w-2 h-2 ${getFeatureDotColor()} rounded-full mr-3 flex-shrink-0`}></div>
                <span>{feature}</span>
              </div>
            ))}
          </div>
        )}

        <button 
          onClick={() => !disabled && onSelect && onSelect(type)}
          disabled={disabled}
          className={`w-full py-3 text-white rounded-lg font-semibold transition-all duration-300 ${disabled ? 'bg-gray-400 cursor-not-allowed' : 'bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700 hover:shadow-lg'}`}
        >
          {disabled ? 'Coming Soon' : `Start ${title}`}
        </button>
      </div>
    </div>
  );
};

// ===== VIEWS =====
const LandingView = ({ controller }) => {
  const fullText = "We're excited to help you discover your unique skin type. In just a few easy steps, we'll gather some information about your skin to provide personalized recommendations, including tips and skincare products tailored specifically for you.";
  const currentUser = controller.getCurrentUser();

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-white to-blue-50 flex flex-col">
      <Header 
        onLogin={() => controller.navigateTo('login')}
        onSignUp={() => controller.navigateTo('signup')}
        user={currentUser}
        onLogout={() => controller.logoutUser()}
      />
      
      <div className="flex-1 flex items-center justify-center px-6">
        <div className="max-w-4xl mx-auto text-center">
          <div className="mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">
              Discover Your Perfect Skin
            </h2>
            <p className="text-xl text-gray-600 mb-8">
              Personalized skincare recommendations powered by AI
            </p>
          </div>
          
          <TypingText text={fullText} speed={25} />
          <PrivacyCard />
          
          <div className="space-y-4 sm:space-y-0 sm:space-x-4 sm:flex sm:justify-center">
            <button
              onClick={() => controller.navigateTo('skin-test')}
              className="w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-pink-500 to-purple-600 text-white rounded-xl hover:from-pink-600 hover:to-purple-700 transition-all duration-300 font-semibold text-lg shadow-lg hover:shadow-xl transform hover:scale-105 flex items-center justify-center"
            >
              Start Your Skin Analysis
              <ArrowRight className="ml-2 w-5 h-5" />
            </button>
            <button
              onClick={() => controller.navigateTo('learn-more')}
              className="w-full sm:w-auto px-8 py-4 border-2 border-pink-500 text-pink-500 rounded-xl hover:bg-pink-50 transition-all duration-300 font-semibold text-lg"
            >
              Learn More
            </button>
          </div>

          {!currentUser && (
            <div className="mt-6 text-gray-600">
              Just want to try it out?{' '}
              <button
                onClick={() => controller.navigateTo('skin-test')}
                className="text-pink-500 hover:text-pink-600 font-medium underline transition-colors"
              >
                Continue as Guest
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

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
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async () => {
    if (!validateForm()) return;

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
            className={`w-full py-3 text-white rounded-lg font-semibold transition-all duration-300 ${isSubmitting ? 'bg-gray-400 cursor-not-allowed' : 'bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700 hover:shadow-lg'}`}
          >
            {isSubmitting ? 'Creating Account...' : 'Create Account'}
          </button>
        </div>

        <div className="mt-6 text-center">
          <p className="text-gray-600">
            Already have an account?{' '}
            <button
              onClick={() => controller.navigateTo('login')}
              className="text-pink-500 hover:text-pink-600 font-medium transition-colors"
            >
              Sign in
            </button>
          </p>
        </div>

        <button
          onClick={() => controller.navigateTo('landing')}
          className="w-full text-gray-500 hover:text-gray-700 transition-colors mt-4 font-medium"
        >
          ← Back to Home
        </button>
      </div>
    </div>
  );
};

const LoginView = ({ controller }) => {
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleInputChange = (field) => (e) => {
    setFormData(prev => ({ ...prev, [field]: e.target.value }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  const handleSubmit = async () => {
    if (!formData.email || !formData.password) {
      setErrors({ general: 'Please fill in all fields' });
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

          <button 
            onClick={handleSubmit}
            disabled={isSubmitting}
            className={`w-full py-3 text-white rounded-lg font-semibold transition-all duration-300 ${isSubmitting ? 'bg-gray-400 cursor-not-allowed' : 'bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700 hover:shadow-lg'}`}
          >
            {isSubmitting ? 'Signing In...' : 'Sign In'}
          </button>
        </div>

        <div className="mt-6 text-center">
          <p className="text-gray-600">
            Don't have an account?{' '}
            <button
              onClick={() => controller.navigateTo('signup')}
              className="text-pink-500 hover:text-pink-600 font-medium transition-colors"
            >
              Sign up
            </button>
          </p>
        </div>

        <div className="mt-4 text-center">
          <button
            onClick={() => controller.navigateTo('skin-test')}
            className="text-gray-500 hover:text-gray-700 transition-colors font-medium"
          >
            Continue as Guest
          </button>
        </div>

        <button
          onClick={() => controller.navigateTo('landing')}
          className="w-full text-gray-500 hover:text-gray-700 transition-colors mt-4 font-medium"
        >
          ← Back to Home
        </button>
      </div>
    </div>
  );
};

const SkinTestView = ({ controller }) => {
  const simpleTestFeatures = [
    '5-10 minutes to complete',
    'Basic skin type identification',
    'General product recommendations',
    'Quick results'
  ];

  const deepTestFeatures = [
    '15-20 minutes to complete',
    'Detailed skin analysis with photo upload',
    'Personalized product recommendations',
    'Custom skincare routine',
    'Advanced skin condition detection'
  ];

  const handleTestSelect = (testType) => {
    if (testType === 'simple') {
      controller.navigateTo('simple-test');
    } else if (testType === 'deep') {
      controller.navigateTo('deep-test');
    }
  };

  const currentUser = controller.getCurrentUser();

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-white to-blue-50 py-12 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-800 mb-4">
            Choose Your Skin Analysis
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Select the test type that best suits your needs. Both tests provide valuable insights, 
            but the Deep Test offers more comprehensive analysis.
          </p>
        </div>

        {currentUser && (
          <div className="bg-white/80 rounded-lg p-4 mb-8 text-center">
            <p className="text-gray-700">
              Logged in as <strong>{currentUser.name}</strong> - Your results will be saved to your account
            </p>
          </div>
        )}

        <PrivacyCard compact={true} className="mb-8" />

        <div className="grid md:grid-cols-2 gap-8 mb-12">
          <TestCard
            type="simple"
            title="Simple Test"
            description="Perfect for beginners or those seeking a quick skin type assessment. Get started with basic recommendations in just a few minutes."
            features={simpleTestFeatures}
            duration="5-10 minutes"
            onSelect={handleTestSelect}
          />
          
          <TestCard
            type="deep"
            title="Deep Test"
            description="Comprehensive analysis for detailed insights. Includes photo analysis and advanced recommendations for optimal skincare results."
            features={deepTestFeatures}
            duration="15-20 minutes"
            onSelect={handleTestSelect}
            recommended={true}
          />
        </div>

        <div className="text-center">
          <button
            onClick={() => controller.navigateTo('landing')}
            className="text-gray-500 hover:text-gray-700 transition-colors font-medium"
          >
            ← Back to Home
          </button>
        </div>
      </div>
    </div>
  );
};

const SkincareApp = () => {
  const [controller] = useState(() => new AppController());
  const [currentView, setCurrentView] = useState('landing');

  useEffect(() => {
    controller.subscribe((state) => {
      setCurrentView(state.currentView);
    });
  }, [controller]);

  const renderView = () => {
    switch (currentView) {
      case 'signup':
        return <SignUpView controller={controller} />;
      case 'login':
        return <LoginView controller={controller} />;
      case 'skin-test':
        return <SkinTestView controller={controller} />;
      default:
        return <LandingView controller={controller} />;
    }
  };

  return <div className="app-container">{renderView()}</div>;
};

export default SkincareApp;