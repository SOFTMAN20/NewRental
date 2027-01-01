/**
 * CHOOSE CATEGORY PAGE
 * ====================
 * 
 * Page for users to choose what type of content they want to post
 * - Property (Housing)
 * - Marketplace (Products)
 * - Opportunities (Jobs, Scholarships, etc)
 */

import React from 'react';
import { useNavigate } from 'react-router-dom';
import Navigation from '@/components/layout/Navigation';
import Footer from '@/components/layout/Footer';
import { Home, Package, GraduationCap, ArrowRight } from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';

interface CategoryOption {
  id: string;
  title: string;
  titleSw: string;
  description: string;
  descriptionSw: string;
  icon: React.ElementType;
  color: string;
  gradient: string;
  path: string;
}

const categories: CategoryOption[] = [
  {
    id: 'property',
    title: 'Post a Property',
    titleSw: 'Tangaza Nyumba',
    description: 'List your house, room, or apartment for rent',
    descriptionSw: 'Tangaza nyumba, chumba au apartment yako kwa kupanga',
    icon: Home,
    color: 'text-blue-600',
    gradient: 'from-blue-500 to-indigo-600',
    path: '/add-property'
  },
  {
    id: 'marketplace',
    title: 'Sell a Product',
    titleSw: 'Uza Bidhaa',
    description: 'Sell furniture, electronics, books, or other items',
    descriptionSw: 'Uza samani, vifaa vya umeme, vitabu au bidhaa zingine',
    icon: Package,
    color: 'text-orange-600',
    gradient: 'from-orange-500 to-amber-600',
    path: '/marketplace/add'
  },
  {
    id: 'opportunity',
    title: 'Post an Opportunity',
    titleSw: 'Tangaza Fursa',
    description: 'Share job openings, scholarships, internships, or grants',
    descriptionSw: 'Shiriki ajira, ufadhili wa masomo, mafunzo au ruzuku',
    icon: GraduationCap,
    color: 'text-purple-600',
    gradient: 'from-purple-500 to-pink-600',
    path: '/add-opportunity'
  }
];

const ChooseCategory = () => {
  const navigate = useNavigate();
  const { user } = useAuth();

  // Redirect to login if not authenticated
  React.useEffect(() => {
    if (!user) {
      navigate('/signin?redirect=/choose-category');
    }
  }, [user, navigate]);

  const handleCategorySelect = (path: string) => {
    navigate(path);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      <Navigation />
      
      {/* Hero Section */}
      <section className="pt-24 pb-12 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            What would you like to post?
          </h1>
          <p className="text-lg sm:text-xl text-gray-600 mb-2">
            Choose a category to get started
          </p>
          <p className="text-base sm:text-lg text-gray-500">
            Chagua aina ya tangazo unalotaka kufanya
          </p>
        </div>
      </section>

      {/* Category Cards */}
      <section className="pb-16 px-4">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          {categories.map((category) => {
            const Icon = category.icon;
            return (
              <button
                key={category.id}
                onClick={() => handleCategorySelect(category.path)}
                className="group relative bg-white rounded-2xl sm:rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 text-left overflow-hidden"
              >
                {/* Gradient Background on Hover */}
                <div className={`absolute inset-0 bg-gradient-to-br ${category.gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-300`}></div>
                
                {/* Content */}
                <div className="relative z-10">
                  {/* Icon */}
                  <div className={`inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br ${category.gradient} mb-6 group-hover:scale-110 transition-transform duration-300`}>
                    <Icon className="w-8 h-8 text-white" />
                  </div>
                  
                  {/* Title */}
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">
                    {category.title}
                  </h3>
                  <p className="text-lg font-semibold text-gray-600 mb-4">
                    {category.titleSw}
                  </p>
                  
                  {/* Description */}
                  <p className="text-gray-600 mb-2 leading-relaxed">
                    {category.description}
                  </p>
                  <p className="text-gray-500 text-sm mb-6 leading-relaxed">
                    {category.descriptionSw}
                  </p>
                  
                  {/* Arrow */}
                  <div className="flex items-center gap-2 text-gray-900 font-semibold group-hover:gap-4 transition-all duration-300">
                    <span>Get Started</span>
                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
                  </div>
                </div>

                {/* Border on Hover */}
                <div className={`absolute inset-0 rounded-2xl sm:rounded-3xl border-2 border-transparent group-hover:border-current ${category.color} opacity-0 group-hover:opacity-100 transition-opacity duration-300`}></div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Help Section */}
      <section className="pb-16 px-4">
        <div className="max-w-4xl mx-auto bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl sm:rounded-3xl p-8 sm:p-12 text-white text-center">
          <h2 className="text-2xl sm:text-3xl font-bold mb-4">
            Need help choosing?
          </h2>
          <p className="text-lg mb-6 text-white/90">
            Not sure which category fits your needs? Contact our support team for guidance.
          </p>
          <button
            onClick={() => navigate('/contact')}
            className="inline-flex items-center gap-2 bg-white text-blue-600 px-6 py-3 rounded-full font-semibold hover:bg-blue-50 transition-colors duration-300"
          >
            Contact Support
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default ChooseCategory;
