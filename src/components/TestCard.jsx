
import React from 'react';
import { Heart, Sparkles, Clock, CheckCircle } from 'lucide-react';

const TestCard = ({ 
  type,
  title,
  description,
  features = [],
  duration,
  onSelect,
  recommended = false,
  disabled = false,
  className = ""
}) => {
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

  const getHoverBorderColor = () => {
    switch (type) {
      case 'simple':
        return 'hover:border-pink-200';
      case 'deep':
        return 'hover:border-purple-200';
      default:
        return 'hover:border-blue-200';
    }
  };

  const handleSelect = () => {
    if (!disabled && onSelect) {
      onSelect(type);
    }
  };

  return (
    <div className={`
      bg-white rounded-2xl shadow-lg p-8 border-2 border-transparent 
      ${getHoverBorderColor()} 
      transition-all duration-300 hover:shadow-xl relative
      ${disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer hover:transform hover:-translate-y-1'}
      ${className}
    `}>
      {/* Recommended Badge */}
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
        
        {/* Description */}
        <p className="text-gray-600 mb-6 leading-relaxed">{description}</p>
        
        {features.length > 0 && (
          <div className="space-y-3 mb-8 text-left">
            {features.map((feature, index) => (
              <FeatureItem
                key={index}
                text={feature}
                dotColor={getFeatureDotColor()}
              />
            ))}
          </div>
        )}

        <button 
          onClick={handleSelect}
          disabled={disabled}
          className={`
            w-full py-3 text-white rounded-lg font-semibold transition-all duration-300
            ${disabled 
              ? 'bg-gray-400 cursor-not-allowed' 
              : 'bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700 hover:shadow-lg'
            }
          `}
        >
          {disabled ? 'Coming Soon' : `Start ${title}`}
        </button>
      </div>
    </div>
  );
};

const FeatureItem = ({ text, dotColor }) => (
  <div className="flex items-center text-sm text-gray-600">
    <div className={`w-2 h-2 ${dotColor} rounded-full mr-3 flex-shrink-0`}></div>
    <span>{text}</span>
  </div>
);

export default TestCard;
