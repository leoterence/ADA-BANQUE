import React from 'react';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Bell, Search, Settings, User, LogOut } from 'lucide-react';
import { Input } from '../ui/input';

const Header = () => {
  return (
    <header className="bg-white border-b border-gray-200 px-6 py-4 shadow-sm">
      <div className="flex items-center justify-between">
        {/* Barre de recherche */}
        <div className="flex-1 max-w-md">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
            <Input
              placeholder="Rechercher un compte, client ou transaction..."
              className="pl-10 bg-gray-50 border-gray-200 focus:bg-white focus:border-blue-300 focus:ring-blue-100"
            />
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center space-x-4">
          {/* Notifications */}
          <Button variant="ghost" size="sm" className="relative">
            <Bell className="h-5 w-5 text-gray-600" />
            <Badge className="absolute -top-1 -right-1 bg-red-500 text-white text-xs min-w-[18px] h-[18px] rounded-full flex items-center justify-center">
              3
            </Badge>
          </Button>

          {/* Paramètres */}
          <Button variant="ghost" size="sm">
            <Settings className="h-5 w-5 text-gray-600" />
          </Button>

          {/* Profil utilisateur */}
          <div className="flex items-center space-x-3 pl-4 border-l border-gray-200">
            <div className="text-right">
              <div className="text-sm font-medium text-gray-900">Jean Dupont</div>
              <div className="text-xs text-gray-500">Gestionnaire</div>
            </div>
            <div className="bg-gradient-to-r from-blue-600 to-indigo-600 p-2 rounded-full">
              <User className="h-4 w-4 text-white" />
            </div>
          </div>

          {/* Déconnexion */}
          <Button variant="ghost" size="sm" className="text-gray-600 hover:text-red-600">
            <LogOut className="h-5 w-5" />
          </Button>
        </div>
      </div>
    </header>
  );
};

export default Header;