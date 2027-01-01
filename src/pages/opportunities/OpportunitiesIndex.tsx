/**
 * OPPORTUNITIES INDEX PAGE
 * ========================
 * 
 * Main opportunities listing page
 * Browse all jobs, scholarships, internships, and field opportunities
 */

import React, { useState, useEffect } from 'react';
import Navigation from '@/components/layout/Navigation';
import Footer from '@/components/layout/Footer';
import OpportunityCard from '@/components/opportunities/OpportunityCard';
import OpportunitiesHeroCarousel from '@/components/opportunities/OpportunitiesHeroCarousel';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { 
  Search,
  Briefcase, GraduationCap, Building2, Globe,
  TrendingUp, Loader2
} from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';
import { supabase } from '@/lib/integrations/supabase/client';
import { useToast } from '@/hooks/use-toast';

const QUICK_FILTERS = [
  { type: 'all', icon: TrendingUp, label: 'All Opportunities', color: 'bg-gray-100 text-gray-700' },
  { type: 'job', icon: Briefcase, label: 'Jobs', color: 'bg-blue-100 text-blue-700' },
  { type: 'scholarship', icon: GraduationCap, label: 'Scholarships', color: 'bg-purple-100 text-purple-700' },
  { type: 'internship', icon: Building2, label: 'Internships', color: 'bg-green-100 text-green-700' },
  { type: 'grant', icon: TrendingUp, label: 'Grants & Funding', color: 'bg-pink-100 text-pink-700' },
  { type: 'field_opportunity', icon: Globe, label: 'Field Work', color: 'bg-orange-100 text-orange-700' },
];

const OpportunitiesIndex = () => {
  const { user } = useAuth();
  const { toast } = useToast();
  const [quickFilter, setQuickFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [favoriteIds, setFavoriteIds] = useState<string[]>([]);
  const [opportunities, setOpportunities] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Fetch opportunities from database
  useEffect(() => {
    fetchOpportunities();
  }, []);

  const fetchOpportunities = async () => {
    setIsLoading(true);
    try {
      const { data, error } = await supabase
        .from('opportunities')
        .select('*')
        .or('status.eq.approved,posted_by.eq.' + (user?.id || '00000000-0000-0000-0000-000000000000'))
        .eq('is_active', true)
        .order('created_at', { ascending: false });

      if (error) throw error;

      setOpportunities(data || []);
    } catch (error: any) {
      console.error('Error fetching opportunities:', error);
      toast({
        title: 'Error',
        description: 'Failed to load opportunities',
        variant: 'destructive',
      });
      setOpportunities([]);
    } finally {
      setIsLoading(false);
    }
  };

  // Scroll to top on mount
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  // Filter opportunities
  const filteredOpportunities = opportunities.filter((opp) => {
    // Quick filter
    if (quickFilter !== 'all' && opp.type !== quickFilter) return false;

    // Search query
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      if (
        !opp.title.toLowerCase().includes(query) &&
        !opp.description.toLowerCase().includes(query) &&
        !opp.organization_name.toLowerCase().includes(query)
      ) {
        return false;
      }
    }

    return true;
  });

  // Already sorted by created_at from query
  const sortedOpportunities = filteredOpportunities;

  // Featured opportunity from filtered list
  const featuredOpportunity = sortedOpportunities.find(opp => opp.is_featured) || sortedOpportunities[0];

  // Count opportunities per type for the hero slides
  const typeCounts = opportunities.reduce<Record<string, number>>(
    (acc, o) => ({ ...acc, [o.type]: (acc[o.type] || 0) + 1 }),
    { all: opportunities.length }
  );

  const handleExplore = (type: string) => {
    setQuickFilter(type);
    // Scroll to opportunities list with smooth behavior
    setTimeout(() => {
      document.getElementById('opportunities-list')?.scrollIntoView({ 
        behavior: 'smooth',
        block: 'start'
      });
    }, 100);
  };

  // Toggle favorite
  const handleToggleFavorite = (id: string) => {
    if (!user) return;
    setFavoriteIds((prev) =>
      prev.includes(id) ? prev.filter((fid) => fid !== id) : [...prev, id]
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      <Navigation />

      {/* Hero Carousel with rounded bottom */}
      <div className="rounded-b-[2rem] sm:rounded-b-[3rem] overflow-hidden">
        <OpportunitiesHeroCarousel counts={typeCounts} onExplore={handleExplore} featured={featuredOpportunity}>
          <div className="flex gap-2 sm:gap-3 flex-wrap" data-testid="opportunities-quick-filters">
          {QUICK_FILTERS.map((filter) => {
            const Icon = filter.icon;
            return (
              <Button
                key={filter.type}
                data-testid={`quick-filter-${filter.type}`}
                variant={quickFilter === filter.type ? 'default' : 'secondary'}
                onClick={() => {
                  setQuickFilter(filter.type);
                  // Auto-scroll to list when clicking quick filters
                  setTimeout(() => {
                    document.getElementById('opportunities-list')?.scrollIntoView({ 
                      behavior: 'smooth',
                      block: 'start'
                    });
                  }, 100);
                }}
                className={`rounded-full backdrop-blur-md ${
                  quickFilter === filter.type
                    ? 'bg-white text-slate-900 hover:bg-gray-100'
                    : 'bg-white/15 hover:bg-white/25 text-white border border-white/15'
                }`}
                size="sm"
              >
                <Icon className="h-4 w-4 mr-2" />
                {filter.label}
              </Button>
            );
          })}
        </div>
      </OpportunitiesHeroCarousel>
      </div>

      {/* Main Content */}
      <div id="opportunities-list" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 scroll-mt-24">
        {/* Search Bar */}
        <div className="mb-6">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
            <Input
              type="text"
              placeholder="Search opportunities..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 h-12"
            />
          </div>
        </div>

        {/* Results Count */}
        <div className="mb-6">
          <p className="text-sm text-gray-600">
            Showing <span className="font-semibold">{sortedOpportunities.length}</span> opportunities
          </p>
        </div>

        {/* Loading State */}
        {isLoading ? (
          <div className="flex flex-col items-center justify-center py-16">
            <Loader2 className="h-12 w-12 text-purple-500 animate-spin mb-4" />
            <p className="text-gray-600">Loading opportunities...</p>
          </div>
        ) : sortedOpportunities.length > 0 ? (
          /* Opportunities Grid */
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {sortedOpportunities.map((opportunity) => (
              <OpportunityCard
                key={opportunity.id}
                {...opportunity}
                isFavorited={favoriteIds.includes(opportunity.id)}
                onToggleFavorite={handleToggleFavorite}
              />
            ))}
          </div>
        ) : (
          /* Empty State */
          <div className="text-center py-16">
            <div className="max-w-md mx-auto">
              <div className="bg-gradient-to-br from-blue-100 to-purple-100 rounded-full p-8 inline-block mb-6">
                <Search className="h-16 w-16 text-blue-600" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">No opportunities found</h3>
              <p className="text-gray-600 mb-6">
                Try adjusting your search terms
              </p>
            </div>
          </div>
        )}
      </div>

      <Footer />
    </div>
  );
};

export default OpportunitiesIndex;
