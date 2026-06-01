import { BrowserRouter, Routes, Route } from 'react-router-dom';
import AppLayout from '@/layouts/AppLayout';
import HomePage from '@/pages/HomePage';
import HotelResultsPage from '@/pages/HotelResultsPage';
import AttractionsPage from '@/pages/AttractionsPage';
import ParkingPage from '@/pages/ParkingPage';
import TripSummaryPage from '@/pages/TripSummaryPage';
import SavedTripsPage from '@/pages/SavedTripsPage';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<AppLayout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/hotels" element={<HotelResultsPage />} />
          <Route path="/attractions" element={<AttractionsPage />} />
          <Route path="/parking" element={<ParkingPage />} />
          <Route path="/summary" element={<TripSummaryPage />} />
          <Route path="/saved" element={<SavedTripsPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
