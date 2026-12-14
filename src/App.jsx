import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { WaypointProvider } from './context/WaypointContext';
import LandingPage from './pages/LandingPage';
import AdventureDnaPage from './pages/AdventureDnaPage';
import AppShell from './components/AppShell';
import MyTripsPage from './pages/MyTripsPage';
import TripDashboardPage from './pages/TripDashboardPage';
import ItineraryPage from './pages/ItineraryPage';
import ChaosDetectorPage from './pages/ChaosDetectorPage';
import WhatIfSimulatorPage from './pages/WhatIfSimulatorPage';
import PlanBPage from './pages/PlanBPage';
import GroupPlanningPage from './pages/GroupPlanningPage';
import MemoryLanePage from './pages/MemoryLanePage';
import DestinationMatchPage from './pages/DestinationMatchPage';
import SurpriseMePage from './pages/SurpriseMePage';
import TravelCompatibilityPage from './pages/TravelCompatibilityPage';
import PackingAssistantPage from './pages/PackingAssistantPage';
import ExpenseSplitterPage from './pages/ExpenseSplitterPage';
import TravelReadinessPage from './pages/TravelReadinessPage';
import CultureGuidePage from './pages/CultureGuidePage';
import AdventurePassportPage from './pages/AdventurePassportPage';
import TripTimelinePage from './pages/TripTimelinePage';

export default function App() {
  return (
    <WaypointProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/dna" element={<AdventureDnaPage />} />
          <Route path="/app" element={<AppShell />}>
            <Route index element={<Navigate to="/app/dashboard" replace />} />
            <Route path="trips" element={<MyTripsPage />} />
            <Route path="dashboard" element={<TripDashboardPage />} />
            <Route path="itinerary" element={<ItineraryPage />} />
            <Route path="discover" element={<DestinationMatchPage />} />
            <Route path="chaos" element={<ChaosDetectorPage />} />
            <Route path="simulator" element={<WhatIfSimulatorPage />} />
            <Route path="plan-b" element={<PlanBPage />} />
            <Route path="group" element={<GroupPlanningPage />} />
            <Route path="compatibility" element={<TravelCompatibilityPage />} />
            <Route path="expenses" element={<ExpenseSplitterPage />} />
            <Route path="packing" element={<PackingAssistantPage />} />
            <Route path="readiness" element={<TravelReadinessPage />} />
            <Route path="culture" element={<CultureGuidePage />} />
            <Route path="surprise" element={<SurpriseMePage />} />
            <Route path="memories" element={<MemoryLanePage />} />
            <Route path="passport" element={<AdventurePassportPage />} />
            <Route path="timeline" element={<TripTimelinePage />} />
          </Route>
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </WaypointProvider>
  );
}
