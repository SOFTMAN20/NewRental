
/**
 * APP.TSX - MAIN APPLICATION COMPONENT
 * ===================================
 * 
 * Mfumo mkuu wa programu ya Nyumba Link - Tanzania Housing Platform
 * Main application component for Nyumba Link - Tanzania Housing Platform
 * 
 * FUNCTIONALITY / KAZI:
 * - Sets up routing for all pages (Inaweka mipangilio ya kurasa zote)
 * - Provides global context providers (Inatoa huduma za kimsingi)
 * - Manages application-wide state (Inasimamia hali ya programu nzima)
 * 
 * ARCHITECTURE OVERVIEW / MUHTASARI WA MUUNDO:
 * This is the root component that orchestrates the entire application.
 * It follows a provider pattern to inject dependencies and manages
 * global application state through context providers.
 * 
 * SCALABILITY CONSIDERATIONS / MAMBO YA UKUAJI:
 * - Error boundaries prevent app crashes from component failures
 * - Query client enables efficient data caching and synchronization
 * - Modular routing allows easy addition of new pages
 * - Context providers can be extended for additional global state
 * 
 * PERFORMANCE OPTIMIZATIONS / MABORESHO YA UTENDAJI:
 * - React Query handles automatic caching and background updates
 * - Tooltip provider reduces re-renders through context optimization
 * - Error boundaries isolate failures to prevent cascade effects
 * 
 * COMPONENTS INCLUDED / VIPENGELE VILIVYOMO:
 * - QueryClient: For API data management (Kwa usimamizi wa data ya API)
 * - TooltipProvider: For tooltips across the app (Kwa vidokezo vyote)
 * - Toaster: For notifications (Kwa arifa)
 * - BrowserRouter: For navigation (Kwa uongozaji)
 * 
 * ROUTES / NJIA:
 * - / : Homepage with search (Ukurasa wa kwanza na utafutaji)
 * - /browse : Property listings (Orodha ya nyumba)
 * - /property/:id : Individual property details (Maelezo ya nyumba moja)
 * - /dashboard : User dashboard (Dashibodi ya mtumiaji)
 * - /favorites : Saved properties (Nyumba zilizookwa)
 * - /signin : Login page (Ukurasa wa kuingia)
 * - /signup : Registration page (Ukurasa wa kusajili)
 * - /* : 404 page for unknown routes (Ukurasa wa makosa kwa njia zisizojulikana)
 * 
 * FUTURE EXTENSIBILITY / UWEZEKANO WA KUONGEZA:
 * - Additional routes can be added easily to the Routes component
 * - New context providers can be wrapped around existing ones
 * - Error boundaries can be made more granular for specific features
 * - Query client configuration can be extended for advanced caching strategies
 */

import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClientProvider } from "@tanstack/react-query";
import { createOptimizedQueryClient } from "@/utils/cache";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "@/hooks/useAuth";
import { lazy, Suspense } from "react";
import MobileBottomNav from "./components/layout/MobileBottomNav";
import PerformanceDashboard from "./components/common/PerformanceDashboard";
import DynamicFloatingWhatsApp from "./components/common/DynamicFloatingWhatsApp";
import PWAInstallPrompt from "./components/common/PWAInstallPrompt";
import ErrorBoundary from "./components/common/ErrorBoundary";
import NetworkStatus from "./components/common/NetworkStatus";
import PageLoadingFallback from "./components/common/PageLoadingFallback";
import UpdateNotifier from "./components/common/UpdateNotifier";
import ScrollToTop from "./components/common/ScrollToTop";
import SecurityMonitor from "./components/security/SecurityMonitor";

// Lazy load pages for code splitting
const Index = lazy(() => import("./pages/Index"));
const Browse = lazy(() => import("./pages/Browse"));
const PropertyDetail = lazy(() => import("./pages/PropertyDetail"));
const Dashboard = lazy(() => import("./pages/Dashboard"));
const AddProperty = lazy(() => import("./pages/AddProperty"));
const Favorites = lazy(() => import("./pages/Favorites"));
const Applications = lazy(() => import("./pages/Applications"));
const Leads = lazy(() => import("./pages/Leads"));
const Messages = lazy(() => import("./pages/Messages"));
const Settings = lazy(() => import("./pages/Settings"));
const Profile = lazy(() => import("./pages/Profile"));
const Admin = lazy(() => import("./pages/Admin"));
const ManageOpportunities = lazy(() => import("./pages/opportunities/ManageOpportunities"));
const SignIn = lazy(() => import("./pages/SignIn"));
const SignUp = lazy(() => import("./pages/SignUp"));
const PropertyExample = lazy(() => import("./pages/PropertyExample"));
const About = lazy(() => import("./pages/About"));
const Contact = lazy(() => import("./pages/Contact"));
const NotFound = lazy(() => import("./pages/NotFound"));
const ColorPalette = lazy(() => import("./components/common/ColorPalette"));
const Typography = lazy(() => import("./components/common/Typography"));
const LoadingStates = lazy(() => import("./components/common/LoadingStates"));
const ComponentLibrary = lazy(() => import("./components/ui/ComponentLibrary"));

// Marketplace pages
const Marketplace = lazy(() => import("./pages/Marketplace"));
const MarketplaceItemDetail = lazy(() => import("./pages/MarketplaceItemDetail"));
const AddMarketplaceListing = lazy(() => import("./pages/AddMarketplaceListing"));

// Opportunities pages
const OpportunitiesIndex = lazy(() => import("./pages/opportunities/OpportunitiesIndex"));
const OpportunitiesTest = lazy(() => import("./pages/opportunities/OpportunitiesTest"));
const OpportunityDetail = lazy(() => import("./pages/opportunities/OpportunityDetail"));
const AddOpportunity = lazy(() => import("./pages/opportunities/AddOpportunity"));

/**
 * REACT QUERY CLIENT CONFIGURATION
 * ================================
 * 
 * Initialize React Query client for API state management
 * Kuanzisha mteja wa React Query kwa usimamizi wa hali ya API
 * 
 * FEATURES / VIPENGELE:
 * - Automatic background refetching
 * - Intelligent caching with stale-while-revalidate
 * - Error retry logic with exponential backoff
 * - Optimistic updates for better UX
 * 
 * CONFIGURATION OPTIONS / CHAGUO ZA MIPANGILIO:
 * - staleTime: How long data stays fresh (default: 0)
 * - cacheTime: How long unused data stays in cache (default: 5 minutes)
 * - retry: Number of retry attempts on failure (default: 3)
 * - refetchOnWindowFocus: Refetch when window regains focus (default: true)
 * 
 * SCALABILITY / UKUAJI:
 * - Can be configured with custom defaults for different query types
 * - Supports query invalidation for real-time updates
 * - Enables offline-first architecture with proper configuration
 */
const queryClient = createOptimizedQueryClient();

/**
 * Main App Component
 * Kipengele kikuu cha programu
 * 
 * ARCHITECTURE / MUUNDO:
 * 1. QueryClientProvider: Manages server state and caching
 * 2. TooltipProvider: Enables tooltips throughout the application
 * 3. Toaster components: Handle success/error notifications
 * 4. BrowserRouter: Enables client-side routing
 * 5. Routes: Define all application pages
 */
const App = () => (
  <ErrorBoundary>
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <TooltipProvider>
          {/* Notification systems - Mifumo ya arifa */}
          <Toaster />
          <Sonner />

          {/* Main routing configuration - Mipangilio ya uongozaji */}
          <BrowserRouter>
            {/* Security Monitor - Real-time threat detection */}
            <SecurityMonitor />
            
            {/* Scroll to top on route change */}
            <ScrollToTop />
            
            <Suspense fallback={<PageLoadingFallback />}>
              <Routes>
                {/* Public routes - Njia za umma */}
                <Route path="/" element={<Index />} />
                <Route path="/browse" element={<Browse />} />
                <Route path="/property/:id" element={<PropertyDetail />} />
                <Route path="/about" element={<About />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="/color-palette" element={<ColorPalette />} />
                <Route path="/typography" element={<Typography />} />
                <Route path="/loading-states" element={<LoadingStates />} />
                <Route path="/component-library" element={<ComponentLibrary />} />

                {/* Marketplace routes - Njia za soko */}
                <Route path="/marketplace" element={<Marketplace />} />
                <Route path="/marketplace/:id" element={<MarketplaceItemDetail />} />
                <Route path="/marketplace/add" element={<AddMarketplaceListing />} />

                {/* Opportunities routes - Njia za fursa */}
                <Route path="/opportunities" element={<OpportunitiesIndex />} />
                <Route path="/opportunities/:id" element={<OpportunityDetail />} />
                <Route path="/opportunities-test" element={<OpportunitiesTest />} />
                <Route path="/add-opportunity" element={<AddOpportunity />} />

                {/* User-specific routes - Njia za mtumiaji */}
                <Route path="/dashboard" element={<Dashboard />} />
                <Route path="/add-property" element={<AddProperty />} />
                <Route path="/favorites" element={<Favorites />} />
                <Route path="/applications" element={<Applications />} />
                <Route path="/leads" element={<Leads />} />
                <Route path="/messages" element={<Messages />} />
                <Route path="/settings" element={<Settings />} />
                <Route path="/profile" element={<Profile />} />
                <Route path="/property-example" element={<PropertyExample />} />

                {/* Admin routes - Njia za msimamizi */}
                <Route path="/admin" element={<Admin />} />
                <Route path="/admin/opportunities" element={<ManageOpportunities />} />

                {/* Authentication routes - Njia za uthibitisho */}
                <Route path="/signin" element={<SignIn />} />
                <Route path="/signup" element={<SignUp />} />

                {/* Catch-all route for 404 errors */}
                {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
                <Route path="*" element={<NotFound />} />
              </Routes>
            </Suspense>

            {/* Mobile Bottom Navigation - Only visible on mobile screens */}
            <MobileBottomNav />

            {/* Floating WhatsApp Button - Reads number from database settings */}
            <DynamicFloatingWhatsApp />

            {/* PWA Install Prompt */}
            <PWAInstallPrompt />

            {/* Network Status Indicator */}
            <NetworkStatus />

            {/* Update Notifier - Auto-checks for updates */}
            <UpdateNotifier />
          </BrowserRouter>

          {/* Performance Dashboard - Development only */}
          <PerformanceDashboard />
        </TooltipProvider>
      </AuthProvider>
    </QueryClientProvider>
  </ErrorBoundary>
);

export default App;
