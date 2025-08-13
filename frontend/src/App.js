import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Toaster } from './components/ui/toaster';
import Header from './components/layout/Header';
import HomePage from './pages/HomePage';
import ExercisePage from './pages/ExercisePage';
import SolutionsPage from './pages/SolutionsPage';
import './App.css';

function App() {
  return (
    <div className="App min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      <BrowserRouter>
        <Header />
        <main className="container mx-auto px-4 py-8">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/exercise/:id" element={<ExercisePage />} />
            <Route path="/solutions" element={<SolutionsPage />} />
          </Routes>
        </main>
        <Toaster />
      </BrowserRouter>
    </div>
  );
}

export default App;