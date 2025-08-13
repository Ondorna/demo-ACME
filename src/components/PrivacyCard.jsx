
import React from 'react';
import { Shield, Lock, Eye, Trash2 } from 'lucide-react';

const PrivacyCard = ({ 
  compact = false,
  showDetails = false,
  className = ""
}) => {
  if (compact) {
    return (
      <div className={`bg-gradient-to-r from-green-50 to-blue-50 rounded-lg p-4 border border-green-200 ${className}`}>
        <div className="flex items-center">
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
      
      <p className="text-gray-700 text-center mb-6">
        Rest assured, all the information you provide will remain completely{' '}
        <strong>private</strong> and will <strong>not be stored</strong>. After the test is complete, 
        your data is securely deleted. Your trust is our priority.
      </p>

      {showDetails && (
        <div className="grid md:grid-cols-3 gap-4 mt-6">
          <PrivacyFeature
            icon={Lock}
            title="Encrypted"
            description="All data is encrypted during transmission"
          />
          <PrivacyFeature
            icon={Eye}
            title="Private"
            description="Your information is never shared with third parties"
          />
          <PrivacyFeature
            icon={Trash2}
            title="Auto-Delete"
            description="Data is automatically deleted after analysis"
          />
        </div>
      )}
    </div>
  );
};

const PrivacyFeature = ({ icon: Icon, title, description }) => (
  <div className="text-center">
    <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3">
      <Icon className="text-green-600 w-6 h-6" />
    </div>
    <h4 className="font-semibold text-gray-800 mb-2">{title}</h4>
    <p className="text-sm text-gray-600">{description}</p>
  </div>
);

export default PrivacyCard;
