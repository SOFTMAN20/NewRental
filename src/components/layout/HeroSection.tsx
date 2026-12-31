
/**
 * HEROSECTION.TSX - MAIN SEARCH AND HERO COMPONENT
 * ================================================
 * 
 * Sehemu ya utafutaji mkuu wa Wanachuo.com - Main search section for Wanachuo.com
 * 
 * FUNCTIONALITY / KAZI:
 * - Primary landing section with search capabilities (Sehemu ya kwanza na utafutaji)
 * - Location-based property search (Utafutaji wa nyumba kulingana na eneo)
 * - Price range filtering (Kichujio cha bei)
 * - Hero banner with motivational messaging (Ujumbe wa kuhamasisha)
 * - Platform statistics display (Onyesho la takwimu za jukwaa)
 * 
 * STATE MANAGEMENT / USIMAMIZI WA HALI:
 * - searchLocation: User's location input (Ingizo la eneo la mtumiaji)
 * - minPrice: Minimu=m price filter (Kichujio cha bei ya chini)
 * - maxPrice: Maximum price filter (Kichujio cha bei ya juu)
 * 
 * USER JOURNEY / SAFARI YA MTUMIAJI:
 * 1. User lands on homepage (Mtumiaji anafika ukurasa wa kwanza)
 * 2. Enters search criteria (Anaingiza vigezo vya utafutaji)
 * 3. Clicks search button (Anabonyeza kitufe cha utafutaji)
 * 4. Navigates to Browse page with filters (Anaenda ukurasa wa Browse na vichujio)
 * 
 * DESIGN FEATURES / VIPENGELE VYA MUUNDO:
 * - Background hero image (Picha ya nyuma ya kishujaa)
 * - Glassmorphism search card (Kadi ya utafutaji ya miwani)
 * - Responsive grid layout (Muundo wa gridi unaojibu)
 * - Animated statistics (Takwimu zenye mchoro)
 * - Enhanced visual hierarchy and animations
 */

import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent } from '@/components/ui/card';
import { Search, MapPin, Calendar, Users, ChevronDown, GraduationCap } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import OptimizedImage from '@/components/common/OptimizedImage';
import CollegesModal from '@/components/common/CollegesModal';
import OpportunitiesTypingAnimation from '@/components/common/OpportunitiesTypingAnimation';

/**
 * Hero Section Component
 * Kipengele cha sehemu ya kishujaa
 * 
 * This is the primary component that users see when they land on the homepage.
 * It combines search functionality with inspirational messaging and platform statistics.
 * 
 * Hiki ni kipengele kikuu ambacho watumiaji wanaona wanapofikia ukurasa wa kwanza.
 * Kinaunganisha utendakazi wa utafutaji na ujumbe wa kuhamasisha na takwimu za jukwaa.
 */
const HeroSection = () => {
  // Search form state management
  // Usimamizi wa hali ya fomu ya utafutaji
  const { t } = useTranslation();
  const [searchQuery, setSearchQuery] = useState(''); // Single search input
  const [isCollegesModalOpen, setIsCollegesModalOpen] = useState(false); // Colleges modal
  const [placeholderText, setPlaceholderText] = useState(''); // Typing animation
  const [placeholderIndex, setPlaceholderIndex] = useState(0); // Current placeholder
  
  // Typing animation placeholders
  const placeholders = [
    'Search for single room near MUST...',
    'Find apartment near UDSM...',
    'Looking for hostel in Mbeya...',
    'Search self contained near DIT...',
    'Find shared room in Dar es Salaam...',
    'Looking for bedsitter near UDOM...'
  ];
  
  // Detect screen size for responsive image
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);
  
  // Typing animation effect
  React.useEffect(() => {
    let currentText = '';
    let currentIndex = 0;
    let isDeleting = false;
    let timeoutId: NodeJS.Timeout;

    const type = () => {
      const fullText = placeholders[placeholderIndex];
      
      if (!isDeleting) {
        // Typing
        currentText = fullText.substring(0, currentIndex + 1);
        currentIndex++;
        
        if (currentIndex === fullText.length) {
          // Pause at end
          timeoutId = setTimeout(() => {
            isDeleting = true;
            type();
          }, 2000);
          setPlaceholderText(currentText);
          return;
        }
      } else {
        // Deleting
        currentText = fullText.substring(0, currentIndex - 1);
        currentIndex--;
        
        if (currentIndex === 0) {
          // Move to next placeholder
          isDeleting = false;
          setPlaceholderIndex((prev) => (prev + 1) % placeholders.length);
          timeoutId = setTimeout(type, 500);
          setPlaceholderText(currentText);
          return;
        }
      }
      
      setPlaceholderText(currentText);
      timeoutId = setTimeout(type, isDeleting ? 50 : 100);
    };

    timeoutId = setTimeout(type, 1000);

    return () => clearTimeout(timeoutId);
  }, [placeholderIndex]);
  
  React.useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };
    
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);
  
  const heroImage = isMobile ? '/hero3.webp' : '/heroimage.png';

  return (
    <div className="relative min-h-[40vh] sm:min-h-[50vh] lg:min-h-[55vh] flex items-center justify-center overflow-hidden">
      {/* Hero Background Image - Picha ya nyuma ya kishujaa */}
      <OptimizedImage
        src={heroImage}
        alt="Student Housing Hero"
        className="absolute inset-0 w-full h-full object-cover"
        priority={true}
        placeholder="blur"
      />
      
      {/* Dark overlay for text readability - Uwazi wa giza kwa kusoma vizuri */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/40 to-black/50" />

      <div className="relative max-w-7xl mx-auto px-3 sm:px-4 lg:px-8 w-full py-8 sm:py-12 pt-20 sm:pt-24 lg:pt-28">
        {/* Desktop Layout: Content on left, Opportunities CTA on right */}
        <div className="lg:grid lg:grid-cols-[1fr,auto] lg:gap-8 lg:items-start">
          
          {/* Left side: Main content (existing) */}
          <div>
            {/* Main Hero Content - Maudhui makuu ya kishujaa */}
            <div className="text-left mb-6 sm:mb-8 lg:mb-10">
              {/* Primary headline - Kichwa kikuu */}
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-white mb-1 sm:mb-2 lg:mb-3 leading-tight">
                Search, explore and
                <span className="block">
                  book your{' '}
                  <span className="relative inline-block text-yellow-300">
                    room!
                    <svg className="absolute -bottom-2 left-0 w-full" viewBox="0 0 200 10" preserveAspectRatio="none">
                      <path d="M0,7 Q50,3 100,7 T200,7" stroke="white" strokeWidth="3" fill="none" strokeLinecap="round"/>
                    </svg>
                  </span>
                </span>
              </h1>
            </div>

            {/* Search Bar with Location Button (Left) + Search Button (Right) */}
            <div className="max-w-2xl mb-6 sm:mb-8 px-0">
              {/* Search Bar Container */}
              <div className="relative border-2 border-gray-300 rounded-full hover:border-primary/50 transition-colors duration-200 focus-within:border-primary shadow-2xl bg-white flex items-center">
                {/* Location/College Button (Left Side) */}
                <button
                  type="button"
                  className="flex-shrink-0 flex items-center gap-2 pl-4 sm:pl-5 lg:pl-6 pr-3 sm:pr-4 py-3 sm:py-3.5 lg:py-4 border-r border-gray-200 hover:bg-gray-50 rounded-l-full transition-colors"
                  onClick={() => setIsCollegesModalOpen(true)}
                >
                  <MapPin className="h-4 w-4 sm:h-5 sm:w-5 text-gray-700" />
                  <span className="hidden sm:inline text-sm sm:text-base font-medium text-gray-700">
                    All Colleges
                  </span>
                  <span className="sm:hidden text-xs font-medium text-gray-700">
                    College
                  </span>
                  <ChevronDown className="h-3 w-3 sm:h-4 sm:w-4 text-gray-500" />
                </button>
                
                {/* Search Input */}
                <Input
                  placeholder={placeholderText}
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="flex-1 pl-3 sm:pl-4 pr-14 sm:pr-16 h-12 sm:h-14 lg:h-16 text-sm sm:text-base border-0 bg-transparent focus-visible:ring-0 focus-visible:ring-offset-0"
                  onKeyPress={(e) => {
                    if (e.key === 'Enter') {
                      window.location.href = `/browse${searchQuery ? `?location=${encodeURIComponent(searchQuery)}` : ''}`;
                    }
                  }}
                />
                
                {/* Search Button (Right Side) */}
                <Link 
                  to={`/browse${searchQuery ? `?location=${encodeURIComponent(searchQuery)}` : ''}`}
                >
                  <button
                    type="button"
                    className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-gradient-to-r from-primary to-serengeti-600 hover:from-primary/90 hover:to-serengeti-700 text-white rounded-full p-2.5 sm:p-3 lg:p-3.5 transition-all duration-200 shadow-lg hover:shadow-xl hover:scale-105"
                  >
                    <Search className="h-4 w-4 sm:h-5 sm:w-5 lg:h-6 lg:w-6" />
                  </button>
                </Link>
              </div>
            </div>

            {/* Property Types Tabs + Opportunities Button - Tabs za aina za nyumba */}
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 px-0">
          {/* Left: Property type tabs */}
          <div className="flex-1 overflow-hidden">
            <div className="flex gap-2 overflow-x-auto scrollbar-hide pb-2">
              <Link 
                to="/browse?room_type=hostel"
                className="flex-shrink-0 px-4 py-2 bg-white/10 backdrop-blur-md rounded-full border border-white/20 
                           hover:bg-white/20 hover:border-white/40 transition-all duration-300 text-white text-sm font-medium
                           whitespace-nowrap"
              >
                Hostel
              </Link>
              <Link 
                to="/browse?room_type=single_room"
                className="flex-shrink-0 px-4 py-2 bg-white/10 backdrop-blur-md rounded-full border border-white/20 
                           hover:bg-white/20 hover:border-white/40 transition-all duration-300 text-white text-sm font-medium
                           whitespace-nowrap"
              >
                Single Room
              </Link>
              <Link 
                to="/browse?room_type=shared_room"
                className="flex-shrink-0 px-4 py-2 bg-white/10 backdrop-blur-md rounded-full border border-white/20 
                           hover:bg-white/20 hover:border-white/40 transition-all duration-300 text-white text-sm font-medium
                           whitespace-nowrap"
              >
                Shared Room
              </Link>
              <Link 
                to="/browse?room_type=self_contained"
                className="flex-shrink-0 px-4 py-2 bg-white/10 backdrop-blur-md rounded-full border border-white/20 
                           hover:bg-white/20 hover:border-white/40 transition-all duration-300 text-white text-sm font-medium
                           whitespace-nowrap"
              >
                Self Contained
              </Link>
              <Link 
                to="/browse?room_type=master_room"
                className="flex-shrink-0 px-4 py-2 bg-white/10 backdrop-blur-md rounded-full border border-white/20 
                           hover:bg-white/20 hover:border-white/40 transition-all duration-300 text-white text-sm font-medium
                           whitespace-nowrap"
              >
                Master Room
              </Link>
              <Link 
                to="/browse?room_type=apartment"
                className="flex-shrink-0 px-4 py-2 bg-white/10 backdrop-blur-md rounded-full border border-white/20 
                           hover:bg-white/20 hover:border-white/40 transition-all duration-300 text-white text-sm font-medium
                           whitespace-nowrap"
              >
                Apartment
              </Link>
              <Link 
                to="/browse?room_type=studio"
                className="flex-shrink-0 px-4 py-2 bg-white/10 backdrop-blur-md rounded-full border border-white/20 
                           hover:bg-white/20 hover:border-white/40 transition-all duration-300 text-white text-sm font-medium
                           whitespace-nowrap"
              >
                Studio
              </Link>
            </div>
          </div>
          
          {/* Right: Opportunities CTA (Desktop only) */}
          <div className="hidden lg:block flex-shrink-0">
            <Link
              to="/opportunities"
              className="group relative inline-block"
            >
              <div className="relative bg-gradient-to-r from-amber-400 to-orange-500 rounded-full px-5 py-3 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 overflow-hidden">
                {/* Animated background */}
                <div className="absolute inset-0 bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                
                {/* Content */}
                <div className="relative z-10 flex items-center gap-3">
                  <GraduationCap className="h-5 w-5 text-slate-900" />
                  <span className="text-sm font-bold text-slate-900 whitespace-nowrap">
                    Opportunities
                  </span>
                  <svg 
                    className="w-4 h-4 text-slate-900 transform group-hover:translate-x-1 transition-transform duration-300" 
                    fill="none" 
                    viewBox="0 0 24 24" 
                    stroke="currentColor"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              </div>
            </Link>
          </div>
        </div>
          </div>
        </div>
      </div>
      
      {/* Colleges Modal */}
      <CollegesModal 
        open={isCollegesModalOpen} 
        onClose={() => setIsCollegesModalOpen(false)} 
      />
    </div>
  );
};

export default HeroSection;