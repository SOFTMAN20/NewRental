import { useState, useEffect } from 'react';

const OpportunitiesTypingAnimation = () => {
  const messages = [
    'Get Scholarships',
    'Get Jobs', 
    'Get Grants',
    'Get Internships',
    'Field Opportunities',
  ];

  return (
    <div className="overflow-hidden whitespace-nowrap relative">
      <div className="inline-block animate-marquee hover:animation-pause">
        {messages.map((msg, i) => (
          <span key={i} className="inline-block mx-6 sm:mx-8">
            {msg} •
          </span>
        ))}
        {/* Duplicate for seamless loop */}
        {messages.map((msg, i) => (
          <span key={`dup-${i}`} className="inline-block mx-6 sm:mx-8">
            {msg} •
          </span>
        ))}
      </div>
    </div>
  );
};

export default OpportunitiesTypingAnimation;
