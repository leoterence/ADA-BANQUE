import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, 
  CreditCard, 
  ArrowUpDown, 
  Users, 
  PiggyBank,
  TrendingUp,
  Building2,
  Shield
} from 'lucide-react';

const Sidebar = () => {
  const location = useLocation();

  const menuItems = [
    {
      title: 'Dashboard',
      icon: LayoutDashboard,
      path: '/',
      description: 'Vue d\'ensemble globale'
    },
    {
      title: 'Banques',
      icon: Building2,
      path: '/banques',
      description: 'Gestion des banques'
    },
    {
      title: 'Comptes',
      icon: CreditCard,
      path: '/comptes',
      description: 'Tous les comptes'
    },
    {
      title: 'Transactions',
      icon: ArrowUpDown,
      path: '/transactions',
      description: 'Historique global'
    },
    {
      title: 'Clients',
      icon: Users,
      path: '/clients',
      description: 'Gestion clientèle'
    }
  ];

  return (
    <div className="w-64 bg-white border-r border-gray-200 shadow-sm">
      {/* Logo */}
      <div className="p-6 border-b border-gray-200">
        <div className="flex items-center space-x-3">
          <div className="bg-gradient-to-r from-indigo-600 to-purple-600 p-2 rounded-lg">
            <Shield className="h-6 w-6 text-white" />
          </div>
          <div>
            <h1 className="text-xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
              SuperAdmin
            </h1>
            <p className="text-xs text-gray-500">Gestion Multi-Banques</p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="p-4 space-y-2">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = location.pathname === item.path;
          
          return (
            <Link
              key={item.path}
              to={item.path}
              className={`flex items-center space-x-3 p-3 rounded-lg transition-all duration-200 group ${
                isActive
                  ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-lg'
                  : 'text-gray-600 hover:bg-indigo-50 hover:text-indigo-600'
              }`}
            >
              <Icon className={`h-5 w-5 ${isActive ? 'text-white' : 'text-gray-500 group-hover:text-indigo-600'}`} />
              <div className="flex-1">
                <div className={`font-medium ${isActive ? 'text-white' : 'text-gray-700'}`}>
                  {item.title}
                </div>
                <div className={`text-xs ${isActive ? 'text-indigo-100' : 'text-gray-500'}`}>
                  {item.description}
                </div>
              </div>
            </Link>
          );
        })}
      </nav>

      {/* Super Admin Info */}
      <div className="p-4 mt-8">
        <div className="bg-gradient-to-r from-indigo-50 to-purple-50 p-4 rounded-lg border border-indigo-200">
          <div className="flex items-center space-x-2 mb-2">
            <Shield className="h-4 w-4 text-indigo-600" />
            <span className="text-sm font-medium text-indigo-800">Super Admin</span>
          </div>
          <div className="text-2xl font-bold text-indigo-900">5</div>
          <div className="text-xs text-indigo-600">Banques gérées</div>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;