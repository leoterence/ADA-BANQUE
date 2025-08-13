import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Toaster } from './components/ui/toaster';
import Header from './components/layout/Header';
import Sidebar from './components/layout/Sidebar';
import Dashboard from './pages/Dashboard';
import BanquesPage from './pages/BanquesPage';
import ComptesPage from './pages/ComptesPage';
import TransactionsPage from './pages/TransactionsPage';
import ClientsPage from './pages/ClientsPage';
import CompteDetails from './pages/CompteDetails';
import './App.css';

function App() {
  return (
    <div className="App min-h-screen bg-gradient-to-br from-slate-50 to-indigo-50">
      <BrowserRouter>
        <div className="flex h-screen">
          <Sidebar />
          <div className="flex-1 flex flex-col overflow-hidden">
            <Header />
            <main className="flex-1 overflow-y-auto p-6">
              <Routes>
                <Route path="/" element={<Dashboard />} />
                <Route path="/banques" element={<BanquesPage />} />
                <Route path="/comptes" element={<ComptesPage />} />
                <Route path="/comptes/:id" element={<CompteDetails />} />
                <Route path="/transactions" element={<TransactionsPage />} />
                <Route path="/clients" element={<ClientsPage />} />
              </Routes>
            </main>
          </div>
        </div>
        <Toaster />
      </BrowserRouter>
    </div>
  );
}

export default App;