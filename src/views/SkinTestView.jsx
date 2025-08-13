import React, { useState } from 'react';
import TestCard from '../components/TestCard.jsx';
import PrivacyCard from '../components/PrivacyCard.jsx';

const SkinTestView = ({ controller }) => {
  const [selectedTest, setSelectedTest] = useState(null);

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
    setSelectedTest(testType);
    
    if (testType === 'simple') {
      controller.navigateTo('simple-test');
    } else if (testType === 'deep') {
      controller.navigateTo('deep-test');
    }
  };

  const handleBackToHome = () => {
    controller.navigateTo('landing');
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
            disabled={false}
          />
          
          <TestCard
            type="deep"
            title="Deep Test"
            description="Comprehensive analysis for detailed insights. Includes photo analysis and advanced recommendations for optimal skincare results."
            features={deepTestFeatures}
            duration="15-20 minutes"
            onSelect={handleTestSelect}
            recommended={true}
            disabled={false}
          />
        </div>

        <div className="bg-white rounded-2xl shadow-lg p-8 mb-8">
          <h3 className="text-2xl font-bold text-gray-800 mb-6 text-center">
            What to Expect
          </h3>
          
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h4 className="text-lg font-semibold text-gray-800 mb-4">During Your Test</h4>
              <ul className="space-y-3 text-gray-600">
                <li className="flex items-start">
                  <div className="w-2 h-2 bg-pink-400 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                  Answer questions about your skin concerns and history
                </li>
                <li className="flex items-start">
                  <div className="w-2 h-2 bg-pink-400 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                  Provide information about your current skincare routine
                </li>
                <li className="flex items-start">
                  <div className="w-2 h-2 bg-pink-400 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                  Upload photos for detailed analysis (Deep Test only)
                </li>
              </ul>
            </div>
            
            <div>
              <h4 className="text-lg font-semibold text-gray-800 mb-4">After Your Test</h4>
              <ul className="space-y-3 text-gray-600">
                <li className="flex items-start">
                  <div className="w-2 h-2 bg-purple-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                  Receive your personalized skin type analysis
                </li>
                <li className="flex items-start">
                  <div className="w-2 h-2 bg-purple-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                  Get tailored product recommendations
                </li>
                <li className="flex items-start">
                  <div className="w-2 h-2 bg-purple-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                  Access your custom skincare routine guide
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="bg-gray-50 rounded-2xl p-8 mb-8">
          <h3 className="text-xl font-bold text-gray-800 mb-6 text-center">
            Frequently Asked Questions
          </h3>
          
          <div className="space-y-4">
            <FAQItem
              question="How accurate are the results?"
              answer="Our AI-powered analysis has been trained on thousands of skin samples and provides highly accurate results. The Deep Test offers 95%+ accuracy."
            />
            <FAQItem
              question="Is my data really deleted?"
              answer="Yes, absolutely. We process your data for analysis only and permanently delete it within 24 hours of completion."
            />
            <FAQItem
              question="Can I retake the test?"
              answer="Yes, you can retake the test anytime. We recommend retaking every 3-6 months as your skin changes."
            />
          </div>
        </div>

        <div className="text-center">
          <button
            onClick={handleBackToHome}
            className="text-gray-500 hover:text-gray-700 transition-colors font-medium"
          >
            ← Back to Home
          </button>
        </div>
      </div>
    </div>
  );
};

const FAQItem = ({ question, answer }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="border-b border-gray-200 pb-4">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full text-left flex justify-between items-center py-2 text-gray-800 font-medium hover:text-pink-600 transition-colors"
      >
        <span>{question}</span>
        <span className={`transform transition-transform ${isOpen ? 'rotate-180' : ''}`}>
          ▼
        </span>
      </button>
      {isOpen && (
        <div className="mt-2 text-gray-600 text-sm leading-relaxed">
          {answer}
        </div>
      )}
    </div>
  );
};

export default SkinTestView;
