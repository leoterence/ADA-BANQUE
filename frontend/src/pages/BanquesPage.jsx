import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Input } from '../components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { 
  Building2, 
  Plus, 
  Search, 
  Users,
  CreditCard,
  DollarSign,
  MapPin,
  Phone,
  Mail,
  Eye,
  Edit,
  Trash2,
  CheckCircle,
  AlertTriangle,
  XCircle,
  TrendingUp,
  Calendar
} from 'lucide-react';
import { mockBanques } from '../data/mockData';

const BanquesPage = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [regionFilter, setRegionFilter] = useState('all');

  const filteredBanques = mockBanques.filter(banque => {
    const matchesSearch = 
      banque.nom.toLowerCase().includes(searchTerm.toLowerCase()) ||
      banque.code.toLowerCase().includes(searchTerm.toLowerCase()) ||
      banque.ville.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStatus = statusFilter === 'all' || banque.status === statusFilter;
    const matchesRegion = regionFilter === 'all' || banque.region === regionFilter;
    
    return matchesSearch && matchesStatus && matchesRegion;
  });

  const getStatusColor = (status) => {
    switch (status) {
      case 'ACTIVE': return 'bg-green-100 text-green-800 border-green-200';
      case 'SUSPENDUE': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'FERMEE': return 'bg-red-100 text-red-800 border-red-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'ACTIVE': return CheckCircle;
      case 'SUSPENDUE': return AlertTriangle;
      case 'FERMEE': return XCircle;
      default: return AlertTriangle;
    }
  };

  const totalBanques = mockBanques.length;
  const banquesActives = mockBanques.filter(b => b.status === 'ACTIVE').length;
  const totalClients = mockBanques.reduce((sum, b) => sum + b.nombreClients, 0);
  const totalComptes = mockBanques.reduce((sum, b) => sum + b.nombreComptes, 0);

  const regions = [...new Set(mockBanques.map(b => b.region))];

  return (
    <div className="space-y-6">
      {/* En-tête */}
      <div className="flex justify-between items-start">
        <div>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-gray-900 to-gray-600 bg-clip-text text-transparent">
            Gestion des Banques
          </h1>
          <p className="text-gray-600 mt-2">
            {filteredBanques.length} banque{filteredBanques.length > 1 ? 's' : ''} trouvée{filteredBanques.length > 1 ? 's' : ''}
          </p>
        </div>
        <Button className="bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700">
          <Plus className="h-4 w-4 mr-2" />
          Nouvelle Banque
        </Button>
      </div>

      {/* Statistiques globales */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card className="border-0 shadow-lg bg-gradient-to-r from-blue-50 to-blue-100">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-blue-600">Total Banques</p>
                <p className="text-2xl font-bold text-blue-900">{totalBanques}</p>
              </div>
              <Building2 className="h-8 w-8 text-blue-600" />
            </div>
          </CardContent>
        </Card>

        <Card className="border-0 shadow-lg bg-gradient-to-r from-green-50 to-green-100">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-green-600">Banques Actives</p>
                <p className="text-2xl font-bold text-green-900">{banquesActives}</p>
              </div>
              <CheckCircle className="h-8 w-8 text-green-600" />
            </div>
          </CardContent>
        </Card>

        <Card className="border-0 shadow-lg bg-gradient-to-r from-purple-50 to-purple-100">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-purple-600">Total Clients</p>
                <p className="text-2xl font-bold text-purple-900">{totalClients.toLocaleString('fr-FR')}</p>
              </div>
              <Users className="h-8 w-8 text-purple-600" />
            </div>
          </CardContent>
        </Card>

        <Card className="border-0 shadow-lg bg-gradient-to-r from-orange-50 to-orange-100">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-orange-600">Total Comptes</p>
                <p className="text-2xl font-bold text-orange-900">{totalComptes.toLocaleString('fr-FR')}</p>
              </div>
              <CreditCard className="h-8 w-8 text-orange-600" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filtres */}
      <Card className="border-0 shadow-sm bg-white/50 backdrop-blur-sm">
        <CardContent className="p-6">
          <div className="flex flex-col md:flex-row gap-4 items-center">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <Input
                placeholder="Rechercher par nom, code ou ville..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 bg-white border-gray-200 focus:border-indigo-300 focus:ring-indigo-100"
              />
            </div>
            
            <div className="flex gap-3 items-center">
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-32 bg-white">
                  <SelectValue placeholder="Statut" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Tous</SelectItem>
                  <SelectItem value="ACTIVE">Active</SelectItem>
                  <SelectItem value="SUSPENDUE">Suspendue</SelectItem>
                  <SelectItem value="FERMEE">Fermée</SelectItem>
                </SelectContent>
              </Select>

              <Select value={regionFilter} onValueChange={setRegionFilter}>
                <SelectTrigger className="w-40 bg-white">
                  <SelectValue placeholder="Région" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Toutes régions</SelectItem>
                  {regions.map(region => (
                    <SelectItem key={region} value={region}>{region}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Liste des banques */}
      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
        {filteredBanques.map((banque) => {
          const StatusIcon = getStatusIcon(banque.status);
          
          return (
            <Card key={banque.id} className="group hover:shadow-xl transition-all duration-300 border-0 shadow-sm bg-white/70 backdrop-blur-sm hover:bg-white hover:scale-[1.02]">
              <CardHeader className="pb-3">
                <div className="flex items-start justify-between">
                  <div className="space-y-2 flex-1">
                    <div className="flex items-center space-x-2">
                      <Badge className={getStatusColor(banque.status)}>
                        <StatusIcon className="h-3 w-3 mr-1" />
                        {banque.status}
                      </Badge>
                      <span className="text-xs text-gray-500 font-mono">
                        {banque.code}
                      </span>
                    </div>
                    <CardTitle className="text-lg group-hover:text-indigo-600 transition-colors">
                      {banque.nom}
                    </CardTitle>
                    <p className="text-sm text-gray-600">{banque.type}</p>
                  </div>
                  <Building2 className="h-6 w-6 text-gray-400 group-hover:text-indigo-500 transition-colors" />
                </div>
              </CardHeader>
              
              <CardContent className="space-y-4">
                {/* Informations de contact */}
                <div className="space-y-2">
                  <div className="flex items-center space-x-3 text-gray-600">
                    <MapPin className="h-4 w-4 text-red-500" />
                    <span className="text-sm">{banque.adresse}</span>
                  </div>
                  <div className="flex items-center space-x-3 text-gray-600">
                    <span className="text-sm">{banque.ville}, {banque.region}</span>
                  </div>
                  <div className="flex items-center space-x-3 text-gray-600">
                    <Phone className="h-4 w-4 text-green-500" />
                    <span className="text-sm">{banque.telephone}</span>
                  </div>
                  <div className="flex items-center space-x-3 text-gray-600">
                    <Mail className="h-4 w-4 text-blue-500" />
                    <span className="text-sm">{banque.email}</span>
                  </div>
                </div>

                {/* Statistiques de la banque */}
                <div className="bg-gradient-to-r from-indigo-50 to-purple-50 p-4 rounded-lg">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="text-center">
                      <p className="text-xs text-gray-600">Clients</p>
                      <p className="text-lg font-bold text-indigo-700">
                        {banque.nombreClients.toLocaleString('fr-FR')}
                      </p>
                    </div>
                    <div className="text-center">
                      <p className="text-xs text-gray-600">Comptes</p>
                      <p className="text-lg font-bold text-purple-700">
                        {banque.nombreComptes.toLocaleString('fr-FR')}
                      </p>
                    </div>
                  </div>
                  <div className="mt-3 text-center">
                    <p className="text-xs text-gray-600">Actifs Totaux</p>
                    <p className="text-xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                      {banque.actifsTotaux.toLocaleString('fr-FR')} €
                    </p>
                  </div>
                </div>

                {/* Informations du directeur */}
                <div className="bg-gray-50 p-3 rounded-lg">
                  <p className="text-sm font-medium text-gray-700 mb-1">Directeur</p>
                  <p className="font-semibold text-gray-900">{banque.directeur}</p>
                </div>
                
                {/* Actions */}
                <div className="flex space-x-2">
                  <Button 
                    asChild 
                    className="flex-1 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700"
                  >
                    <Link to={`/banques/${banque.id}`} className="flex items-center justify-center space-x-2">
                      <Eye className="h-4 w-4" />
                      <span>Détails</span>
                    </Link>
                  </Button>
                  <Button variant="outline" size="sm" className="text-blue-600 hover:bg-blue-50">
                    <Edit className="h-4 w-4" />
                  </Button>
                  <Button variant="outline" size="sm" className="text-red-600 hover:bg-red-50">
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>

                {/* Date de création */}
                <div className="text-xs text-gray-500 pt-2 border-t border-gray-100 flex items-center space-x-1">
                  <Calendar className="h-3 w-3" />
                  <span>Créée le {new Date(banque.dateCreation).toLocaleDateString('fr-FR')}</span>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {filteredBanques.length === 0 && (
        <div className="text-center py-12">
          <div className="text-gray-400 mb-4">
            <Building2 className="h-16 w-16 mx-auto" />
          </div>
          <h3 className="text-lg font-semibold text-gray-600 mb-2">Aucune banque trouvée</h3>
          <p className="text-gray-500">Essayez de modifier vos critères de recherche</p>
        </div>
      )}
    </div>
  );
};

export default BanquesPage;