import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import { HelmetProvider } from 'react-helmet-async';
import 'react-toastify/dist/ReactToastify.css';

// Context
import { BasketProvider } from './context/BasketContext';

import SkinQuiz from './page/SkinQuiz/SkinQuiz';
import Register from './page/Register/Register';
import Login from './page/Login/Login';
import Home from './page/HomePage/Home'; 
import Dashboard from './page/Dashboard/DashboardPage';
import SkinAnalysis from './components/SkinAnalysis/SkinAnalysis';
import Scanner from './components/Scanner/Scanner';
import FaceScanner from 'page/FaceScanner/FaceScanner';
import ChoosePath from './page/ChoosePath/ChoosePath';
import ProductDetail from './page/ProductDetail/ProductDetail';
import BasketPage from './page/Basket/BasketPage';
const ProtectedRoute = ({ children }: { children: React.ReactNode }) => {
  const user = localStorage.getItem('user');
  return user ? <>{children}</> : <Navigate to="/login" replace />;
};

const AuthRoute = ({ children }: { children: React.ReactNode }) => {
  const user = localStorage.getItem('user');
  return user ? <Navigate to="/dashboard" replace /> : <>{children}</>;
};

function App() {
  return (
    <HelmetProvider>
      {/* BasketProvider mora da obuhvati BrowserRouter ili bar Routes */}
      <BasketProvider>
        <BrowserRouter>
          <ToastContainer position="bottom-right" theme="colored" />
          
          <Routes>
            <Route path="/" element={<Home />} />

            <Route path="/login" element={<AuthRoute><Login /></AuthRoute>} />
            <Route path="/register" element={<AuthRoute><Register /></AuthRoute>} />

            <Route path="/dashboard" element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            } />

            <Route path="/product/:id" element={
              <ProtectedRoute>
                <ProductDetail />
              </ProtectedRoute>
            } />

            <Route path="/basket" element={
              <ProtectedRoute>
                <BasketPage />
              </ProtectedRoute>
            } />

            <Route path="/skin-quiz" element={
              <ProtectedRoute>
                <SkinQuiz />
              </ProtectedRoute>
            } />

            <Route path="/analysis" element={
              <ProtectedRoute>
                <SkinAnalysis />
              </ProtectedRoute>
            } />

            <Route path="/choose-path" element={
              <ProtectedRoute>
                <ChoosePath />
              </ProtectedRoute>
            } />

            <Route path="/face-scanner" element={
              <ProtectedRoute>
                <FaceScanner />
              </ProtectedRoute>
            } />

            <Route path="/verify-promo" element={<Scanner />} />

            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </BrowserRouter>
      </BasketProvider>
    </HelmetProvider>
  );
}

export default App;