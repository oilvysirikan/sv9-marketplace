import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import NavBar from './components/NavBar';
import BottomNav from './components/BottomNav';
import Feed from './pages/Feed';
import ListingDetail from './pages/ListingDetail';
import SellForm from './pages/SellForm';
import LogisticsPage from './pages/LogisticsPage';
import CarbonPage from './pages/CarbonPage';
import CheckoutPage from './pages/CheckoutPage';
import ProfilePage from './pages/ProfilePage';
import LoginPage from './pages/LoginPage';
import './index.css';

const queryClient = new QueryClient();

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <div className="min-h-screen bg-gray-50">
          <NavBar />
          <Routes>
            <Route path="/" element={<Feed />} />
            <Route path="/listing/:id" element={<ListingDetail />} />
            <Route path="/sell" element={<SellForm />} />
            <Route path="/logistics" element={<LogisticsPage />} />
            <Route path="/carbon" element={<CarbonPage />} />
            <Route path="/checkout" element={<CheckoutPage />} />
            <Route path="/checkout/:id" element={<CheckoutPage />} />
            <Route path="/profile" element={<ProfilePage />} />
            <Route path="/login" element={<LoginPage />} />
          </Routes>
          <BottomNav />
        </div>
      </BrowserRouter>
    </QueryClientProvider>
  </React.StrictMode>,
);
