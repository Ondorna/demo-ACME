
import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import Header from '../components/Header.jsx';
import TypingText from '../components/TypingText.jsx';
import PrivacyCard from '../components/PrivacyCard.jsx';

const LandingView = ({ controller }) => {
  const [showMobileMenu, setShowMobileMenu] = useState(false);
  
  const fullText = "We're excited to help you discover your unique skin type. In just a few easy steps, we'll gather some information about your skin to provide personalized recommendations, including tips and skincare products tailored specifically for you.";

  const currentUser = controller.getCurrentUser();

  const handleTypingComplete = () => {
    console.log('Typing animation completed');
  };

  const handleStartAnalysis = () => {
    controller.navigateTo('skin-test');
  };

  const handleLearnMore = () => {
    controller.navigateTo('learn-more');
  };

  const handleContinueAsGuest = () => {
    controller.navigateTo('skin-test');
  };

  const handleLogin = () => {
    setShowMobileMenu(false);
    controller.navigateTo('login');
  };

  const handleSignUp = () => {
    setShowMobileMenu(false);
    controller.navigateTo('signup');
  };

  const handleLogout = () => {
    setShowMobileMenu(false);
    controller.logoutUser();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-white to-blue-50 flex flex-col">
      <Header 
        onLogin={handleLogin}
        onSignUp={handleSignUp}
        user={currentUser}
        onLogout={handleLogout}
        showMobileMenu={showMobileMenu}
        onToggleMobileMenu={() => setShowMobileMenu(!showMobileMenu)}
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
          
          <TypingText 
            text={fullText} 
            speed={25}
            onComplete={handleTypingComplete}
          />
          
          <PrivacyCard showDetails={false} />
          
          <div className="space-y-4 sm:space-y-0 sm:space-x-4 sm:flex sm:justify-center">
            <button
              onClick={handleStartAnalysis}
              className="w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-pink-500 to-purple-600 text-white rounded-xl hover:from-pink-600 hover:to-purple-700 transition-all duration-300 font-semibold text-lg shadow-lg hover:shadow-xl transform hover:scale-105 flex items-center justify-center"
            >
              Start Your Skin Analysis
              <ArrowRight className="ml-2 w-5 h-5" />
            </button>
            <button
              onClick={handleLearnMore}
              className="w-full sm:w-auto px-8 py-4 border-2 border-pink-500 text-pink-500 rounded-xl hover:bg-pink-50 transition-all duration-300 font-semibold text-lg"
            >
              Learn More
            </button>
          </div>

          {!currentUser && (
            <div className="mt-6 text-gray-600">
              Just want to try it out?{' '}
              <button
                onClick={handleContinueAsGuest}
                className="text-pink-500 hover:text-pink-600 font-medium underline transition-colors"
              >
                Continue as Guest
              </button>
            </div>
          )}

          {currentUser && (
            <div className="mt-8 p-4 bg-white/80 rounded-lg">
              <p className="text-gray-700">
                Welcome back, <strong>{currentUser.name}</strong>! Ready for your next skin analysis?
              </p>
            </div>
          )}
        </div>
      </div>

      <div className="bg-white/50 py-16 px-6">
        <div className="max-w-4xl mx-auto">
          <h3 className="text-3xl font-bold text-center text-gray-800 mb-12">
            Why Choose Our Platform?
          </h3>
          <div className="grid md:grid-cols-3 gap-8">
            <FeatureHighlight
              title="AI-Powered Analysis"
              description="Advanced algorithms analyze your skin type with precision"
              gradient="from-pink-400 to-pink-600"
            />
            <FeatureHighlight
              title="Personalized Results"
              description="Get customized skincare recommendations just for you"
              gradient="from-purple-400 to-purple-600"
            />
            <FeatureHighlight
              title="Privacy First"
              description="Your data is protected and automatically deleted"
              gradient="from-green-400 to-green-600"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

const FeatureHighlight = ({ title, description, gradient }) => (
  <div className="text-center">
    <div className={`w-16 h-16 bg-gradient-to-r ${gradient} rounded-full flex items-center justify-center mx-auto mb-4`}>
      <Sparkles className="text-white w-8 h-8" />
    </div>
    <h4 className="text-xl font-semibold text-gray-800 mb-3">{title}</h4>
    <p className="text-gray-600">{description}</p>
  </div>
);

export default LandingView;
