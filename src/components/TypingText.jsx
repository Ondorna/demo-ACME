
import React, { useState, useEffect } from 'react';

const TypingText = ({ 
  text, 
  speed = 30, 
  onComplete,
  className = "",
  showCursor = true,
  cursorChar = "|",
  startDelay = 0
}) => {
  const [displayText, setDisplayText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [showCursorState, setShowCursorState] = useState(showCursor);

  useEffect(() => {
    setDisplayText('');
    setIsTyping(false);
    setShowCursorState(showCursor);

    const startTimer = setTimeout(() => {
      setIsTyping(true);
      let i = 0;
      
      const typeTimer = setInterval(() => {
        if (i < text.length) {
          setDisplayText(prev => prev + text.charAt(i));
          i++;
        } else {
          clearInterval(typeTimer);
          setIsTyping(false);
          
          if (!showCursor) {
            setShowCursorState(false);
          }
          
          if (onComplete) {
            setTimeout(onComplete, 100);
          }
        }
      }, speed);

      return () => clearInterval(typeTimer);
    }, startDelay);

    return () => clearTimeout(startTimer);
  }, [text, speed, onComplete, startDelay, showCursor]);

  return (
    <div className={`bg-white rounded-2xl shadow-lg p-8 mb-8 max-w-3xl mx-auto ${className}`}>
      <div className="min-h-[120px] text-lg text-gray-700 leading-relaxed text-left">
        {displayText}
        {showCursorState && (
          <span className="typing-cursor ml-1">{cursorChar}</span>
        )}
      </div>
    </div>
  );
};

export default TypingText;
