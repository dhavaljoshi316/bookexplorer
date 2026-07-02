import React, { lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Provider } from 'react-redux';
import { store } from './store/store';
import { Navbar } from './components/navbar';

const SearchPage = lazy(() => import('./pages/searchpage'));
const BookDetailsPage = lazy(() => import('./pages/bookdetailspage'));
const FavoritesPage = lazy(() => import('./pages/favoritespage'));

export default function App() {
  return (
    <Provider store={store}>
      <BrowserRouter>
        <Navbar />
        <Suspense fallback={<div className="text-center text-xs text-text-muted mt-20">Assembling sub-modules...</div>}>
          <Routes>
            <Route path="/" element={<SearchPage />} />
            <Route path="/book/:id" element={<BookDetailsPage />} />
            <Route path="/favorites" element={<FavoritesPage />} />
          </Routes>
        </Suspense>
      </BrowserRouter>
    </Provider>
  );
}