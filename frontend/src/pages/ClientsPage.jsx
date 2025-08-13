import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Input } from '../components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { 
  Users, 
  Plus, 
  Search, 
  Mail,
  Phone,
  MapPin,
  CreditCard,
  CheckCircle,
  XCircle,
  Edit,
  Trash2
} from 'lucide-react';
import { mockData } from '../data/mockData';

const ClientsPage = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');

  const { clients, comptes } = mockData;

  const filteredClients = clients.filter(client => {
    const matchesSearch = 
      `${client.prenom} ${client.nom}`.toLowerCase().includes(searchTerm.toLowerCase()) ||
      client.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      client.telephone.includes(searchTerm);
    
    const matchesStatus = statusFilter === 'all' || client.status === statusFilter;
    
    return matchesSearch && matchesStatus;
  });

  const getStatusColor = (status) => {
    switch (status) {
      case 'ACTIF': return 'bg-green-100 text-green-800 border-green-200';
      case 'INACTIF': return 'bg-red-100 text-red-800 border-red-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getStatusIcon = (status) => {
    return status === 'ACTIF' ? CheckCircle : XCircle;
  };

  const getClientComptes = (clientId) => {
    return comptes.filter(compte => compte.clientId === clientId);
  };

  const getClientSoldeTotal = (clientId) => {
    return getClientComptes(clientId).reduce((sum, compte) => sum + compte.solde, 0);
  };

  return (
    <div className="space-y-6">
      {/* En-tête */}
      <div className="flex justify-between items-start">
        <div>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-gray-900 to-gray-600 bg-clip-text text-transparent">
            Gestion des Clients
          </h1>
          <p className="text-gray-600 mt-2">
            {filteredClients.length} client{filteredClients.length > 1 ? 's' : ''} trouvé{filteredClients.length > 1 ? 's' : ''}
          </p>
        </div>
        <Button className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700">
          <Plus className="h-4 w-4 mr-2" />
          Nouveau Client
        </Button>
      </div>

      {/* Statistiques rapides */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="border-0 shadow-lg bg-gradient-to-r from-blue-50 to-blue-100">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-blue-600">Total Clients</p>
                <p className="text-2xl font-bold text-blue-900">{clients.length}</p>
              </div>
              <Users className="h-8 w-8 text-blue-600" />
            </div>
          </CardContent>
        </Card>

        <Card className="border-0 shadow-lg bg-gradient-to-r from-green-50 to-green-100">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-green-600">Clients Actifs</p>
                <p className="text-2xl font-bold text-green-900">
                  {clients.filter(c => c.status === 'ACTIF').length}
                </p>
              </div>
              <CheckCircle className="h-8 w-8 text-green-600" />
            </div>
          </CardContent>
        </Card>

        <Card className="border-0 shadow-lg bg-gradient-to-r from-purple-50 to-purple-100">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-purple-600">Nouveaux ce mois</p>
                <p className="text-2xl font-bold text-purple-900">8</p>
              </div>
              <Plus className="h-8 w-8 text-purple-600" />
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
                placeholder="Rechercher par nom, email ou téléphone..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 bg-white border-gray-200 focus:border-purple-300 focus:ring-purple-100"
              />
            </div>
            
            <div className="flex gap-3 items-center">
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-32 bg-white">
                  <SelectValue placeholder="Statut" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Tous</SelectItem>
                  <SelectItem value="ACTIF">Actif</SelectItem>
                  <SelectItem value="INACTIF">Inactif</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Liste des clients */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {filteredClients.map((client) => {
          const StatusIcon = getStatusIcon(client.status);
          const clientComptes = getClientComptes(client.id);
          const soldeTotal = getClientSoldeTotal(client.id);
          
          return (
            <Card key={client.id} className="group hover:shadow-xl transition-all duration-300 border-0 shadow-sm bg-white/70 backdrop-blur-sm hover:bg-white">
              <CardHeader className="pb-4">
                <div className="flex items-start justify-between">
                  <div className="space-y-2 flex-1">
                    <div className="flex items-center space-x-2">
                      <Badge className={getStatusColor(client.status)}>
                        <StatusIcon className="h-3 w-3 mr-1" />
                        {client.status}
                      </Badge>
                      <span className="text-xs text-gray-500">
                        Client #{client.id}
                      </span>
                    </div>
                    <CardTitle className="text-xl group-hover:text-purple-600 transition-colors">
                      {client.prenom} {client.nom}
                    </CardTitle>
                  </div>
                  <div className="flex space-x-1">
                    <Button variant="ghost" size="sm" className="text-blue-600 hover:bg-blue-50">
                      <Edit className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="sm" className="text-red-600 hover:bg-red-50">
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </CardHeader>
              
              <CardContent className="space-y-4">
                {/* Informations de contact */}
                <div className="space-y-3">
                  <div className="flex items-center space-x-3 text-gray-600">
                    <Mail className="h-4 w-4 text-purple-500" />
                    <span className="text-sm">{client.email}</span>
                  </div>
                  <div className="flex items-center space-x-3 text-gray-600">
                    <Phone className="h-4 w-4 text-green-500" />
                    <span className="text-sm">{client.telephone}</span>
                  </div>
                  <div className="flex items-start space-x-3 text-gray-600">
                    <MapPin className="h-4 w-4 text-red-500 mt-0.5" />
                    <span className="text-sm">{client.adresse}</span>
                  </div>
                </div>

                {/* Informations financières */}
                <div className="bg-gradient-to-r from-purple-50 to-pink-50 p-4 rounded-lg">
                  <div className="flex items-center justify-between mb-2">
                    <p className="text-sm font-medium text-purple-700">Portefeuille</p>
                    <CreditCard className="h-4 w-4 text-purple-600" />
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600">Nombre de comptes:</span>
                      <Badge variant="outline">{clientComptes.length}</Badge>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600">Solde total:</span>
                      <span className="font-bold text-purple-700">
                        {soldeTotal.toLocaleString('fr-FR')} €
                      </span>
                    </div>
                  </div>
                </div>

                {/* Comptes du client */}
                {clientComptes.length > 0 && (
                  <div className="space-y-2">
                    <p className="text-sm font-medium text-gray-700">Comptes associés:</p>
                    <div className="space-y-1">
                      {clientComptes.map(compte => (
                        <div key={compte.id} className="flex justify-between items-center text-xs bg-gray-50 p-2 rounded">
                          <span className="text-gray-600">{compte.nom}</span>
                          <span className="font-medium">{compte.solde.toLocaleString('fr-FR')} €</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Informations supplémentaires */}
                <div className="text-xs text-gray-500 pt-2 border-t border-gray-100 flex justify-between">
                  <span>Client depuis le {new Date(client.dateCreation).toLocaleDateString('fr-FR')}</span>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {filteredClients.length === 0 && (
        <div className="text-center py-12">
          <div className="text-gray-400 mb-4">
            <Users className="h-16 w-16 mx-auto" />
          </div>
          <h3 className="text-lg font-semibold text-gray-600 mb-2">Aucun client trouvé</h3>
          <p className="text-gray-500">Essayez de modifier vos critères de recherche</p>
        </div>
      )}
    </div>
  );
};

export default ClientsPage;