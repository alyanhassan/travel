import React from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { FloatingSearchHeader } from './components/FloatingSearchHeader';
import { Footer } from './components/Footer';
import { CustomToast } from './components/CustomToast';

import { HomePage } from './pages/HomePage';
import { ExplorePage } from './pages/ExplorePage';
import { DestinationsPage } from './pages/DestinationsPage';
import { DestinationDetailPage } from './pages/DestinationDetailPage';
import { ToursPage } from './pages/ToursPage';
import { TourDetailPage } from './pages/TourDetailPage';
import { ExperiencesPage } from './pages/ExperiencesPage';
import { ExperienceDetailPage } from './pages/ExperienceDetailPage';
import { TripPlannerPage } from './pages/TripPlannerPage';
import { BudgetCalculatorPage } from './pages/BudgetCalculatorPage';
import { SavedTripsPage } from './pages/SavedTripsPage';
import { CommunityStoriesPage } from './pages/CommunityStoriesPage';
import { ReviewsPage } from './pages/ReviewsPage';
import { GuidesPage } from './pages/GuidesPage';
import { GuideDetailPage } from './pages/GuideDetailPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { FaqPage } from './pages/FaqPage';
import { NotFoundPage } from './pages/NotFoundPage';

const MainLayout: React.FC = () => {
  const { activePage, toastMessage } = useApp();

  const renderCurrentView = () => {
    switch (activePage) {
      case 'home':
        return <HomePage />;
      case 'explore':
        return <ExplorePage />;
      case 'destinations':
        return <DestinationsPage />;
      case 'destination-details':
        return <DestinationDetailPage />;
      case 'tours':
        return <ToursPage />;
      case 'tour-details':
        return <TourDetailPage />;
      case 'experiences':
        return <ExperiencesPage />;
      case 'experience-details':
        return <ExperienceDetailPage />;
      case 'trip-planner':
        return <TripPlannerPage />;
      case 'budget-calculator':
        return <BudgetCalculatorPage />;
      case 'saved-trips':
        return <SavedTripsPage />;
      case 'community':
        return <CommunityStoriesPage />;
      case 'reviews':
        return <ReviewsPage />;
      case 'guides':
        return <GuidesPage />;
      case 'guide-details':
        return <GuideDetailPage />;
      case 'about':
        return <AboutPage />;
      case 'contact':
        return <ContactPage />;
      case 'faq':
        return <FaqPage />;
      default:
        return <NotFoundPage />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-900 selection:bg-[#FF7A59] selection:text-white">
      <FloatingSearchHeader />
      <main className="flex-1 w-full">
        {renderCurrentView()}
      </main>
      <Footer />
      <CustomToast message={toastMessage} />
    </div>
  );
};

export default function App() {
  return (
    <AppProvider>
      <MainLayout />
    </AppProvider>
  );
}
