
import React, { useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';

const InputField = ({ 
  type = "text",
  placeholder = "",
  icon: Icon,
  label,
  value = "",
  onChange,
  error = "",
  required = false,
  disabled = false,
  className = ""
}) => {
  const [showPassword, setShowPassword] = useState(false);
  const [isFocused, setIsFocused] = useState(false);

  const isPasswordType = type === 'password';
  const inputType = isPasswordType && showPassword ? 'text' : type;

  const handleInputChange = (e) => {
    if (onChange) {
      onChange(e);
    }
  };

  return (
    <div className={`mb-6 ${className}`}>
      <label className="block text-sm font-medium text-gray-700 mb-2">
        {label}
        {required && <span className="text-red-500 ml-1">*</span>}
      </label>

      <div className="relative">
        {Icon && (
          <Icon className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
        )}

        <input
          type={inputType}
          value={value}
          onChange={handleInputChange}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          disabled={disabled}
          className={`
            w-full 
            ${Icon ? 'pl-10' : 'pl-4'} 
            ${isPasswordType ? 'pr-10' : 'pr-4'} 
            py-3 
            border 
            ${error ? 'border-red-300' : isFocused ? 'border-pink-500' : 'border-gray-300'}
            rounded-lg 
            ${error ? 'focus:ring-red-500' : 'focus:ring-pink-500'}
            focus:ring-2 
            focus:border-transparent 
            outline-none 
            transition-all 
            duration-300
            ${disabled ? 'bg-gray-50 text-gray-500 cursor-not-allowed' : 'bg-white'}
            ${error ? 'bg-red-50' : ''}
          `}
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
        <p className="mt-2 text-sm text-red-600">
          {error}
        </p>
      )}

      {type === 'password' && !error && (
        <p className="mt-2 text-sm text-gray-500">
          Password must be at least 6 characters long
        </p>
      )}
    </div>
  );
};

export default InputField;
