import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Input } from '../components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { 
  CreditCard, 
  Plus, 
  Search, 
  Eye, 
  Trash2,
  AlertCircle,
  CheckCircle,
  Clock
} from 'lucide-react';
import { mockData } from '../data/mockData';

const ComptesPage = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [typeFilter, setTypeFilter] = useState('all');

  const { comptes, clients } = mockData;

  const filteredComptes = comptes.filter(compte => {
    const client = clients.find(c => c.id === compte.clientId);
    const clientName = `${client?.prenom} ${client?.nom}`.toLowerCase();
    
    const matchesSearch = 
      compte.nom.toLowerCase().includes(searchTerm.toLowerCase()) ||
      compte.numero.toLowerCase().includes(searchTerm.toLowerCase()) ||
      clientName.includes(searchTerm.toLowerCase());
    
    const matchesStatus = statusFilter === 'all' || compte.status === statusFilter;
    const matchesType = typeFilter === 'all' || compte.type === typeFilter;
    
    return matchesSearch && matchesStatus && matchesType;
  });

  const getStatusColor = (status) => {
    switch (status) {
      case 'ACTIF': return 'bg-green-100 text-green-800 border-green-200';
      case 'SUSPENDU': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'FERME': return 'bg-red-100 text-red-800 border-red-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'ACTIF': return CheckCircle;
      case 'SUSPENDU': return Clock;
      case 'FERME': return AlertCircle;
      default: return AlertCircle;
    }
  };

  const getTypeColor = (type) => {
    switch (type) {
      case 'COURANT': return 'bg-blue-100 text-blue-800';
      case 'EPARGNE': return 'bg-green-100 text-green-800';
      case 'ENTREPRISE': return 'bg-purple-100 text-purple-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="space-y-6">
      {/* En-tête */}
      <div className="flex justify-between items-start">
        <div>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-gray-900 to-gray-600 bg-clip-text text-transparent">
            Gestion des Comptes
          </h1>
          <p className="text-gray-600 mt-2">
            {filteredComptes.length} compte{filteredComptes.length > 1 ? 's' : ''} trouvé{filteredComptes.length > 1 ? 's' : ''}
          </p>
        </div>
        <Button className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700">
          <Plus className="h-4 w-4 mr-2" />
          Nouveau Compte
        </Button>
      </div>

      {/* Filtres */}
      <Card className="border-0 shadow-sm bg-white/50 backdrop-blur-sm">
        <CardContent className="p-6">
          <div className="flex flex-col md:flex-row gap-4 items-center">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <Input
                placeholder="Rechercher par nom, numéro ou client..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 bg-white border-gray-200 focus:border-blue-300 focus:ring-blue-100"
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
                  <SelectItem value="SUSPENDU">Suspendu</SelectItem>
                  <SelectItem value="FERME">Fermé</SelectItem>
                </SelectContent>
              </Select>

              <Select value={typeFilter} onValueChange={setTypeFilter}>
                <SelectTrigger className="w-40 bg-white">
                  <SelectValue placeholder="Type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Tous types</SelectItem>
                  <SelectItem value="COURANT">Courant</SelectItem>
                  <SelectItem value="EPARGNE">Épargne</SelectItem>
                  <SelectItem value="ENTREPRISE">Entreprise</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Liste des comptes */}
      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
        {filteredComptes.map((compte) => {
          const client = clients.find(c => c.id === compte.clientId);
          const StatusIcon = getStatusIcon(compte.status);
          
          return (
            <Card key={compte.id} className="group hover:shadow-xl transition-all duration-300 border-0 shadow-sm bg-white/70 backdrop-blur-sm hover:bg-white hover:scale-[1.02]">
              <CardHeader className="pb-3">
                <div className="flex items-start justify-between">
                  <div className="space-y-2 flex-1">
                    <div className="flex items-center space-x-2">
                      <Badge className={getTypeColor(compte.type)}>
                        {compte.type === 'COURANT' ? 'Courant' : 
                         compte.type === 'EPARGNE' ? 'Épargne' : 'Entreprise'}
                      </Badge>
                      <Badge className={getStatusColor(compte.status)}>
                        <StatusIcon className="h-3 w-3 mr-1" />
                        {compte.status}
                      </Badge>
                    </div>
                    <CardTitle className="text-lg group-hover:text-blue-600 transition-colors">
                      {compte.nom}
                    </CardTitle>
                    <p className="text-sm text-gray-600 font-mono">
                      {compte.numero}
                    </p>
                  </div>
                  <CreditCard className="h-6 w-6 text-gray-400 group-hover:text-blue-500 transition-colors" />
                </div>
              </CardHeader>
              
              <CardContent className="space-y-4">
                {/* Informations client */}
                <div className="bg-gray-50 p-3 rounded-lg">
                  <p className="text-sm font-medium text-gray-700">Titulaire</p>
                  <p className="text-lg font-semibold text-gray-900">
                    {client?.prenom} {client?.nom}
                  </p>
                  <p className="text-xs text-gray-500">{client?.email}</p>
                </div>

                {/* Solde */}
                <div className="text-center py-4 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg">
                  <p className="text-sm text-gray-600 mb-1">Solde actuel</p>
                  <p className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                    {compte.solde.toLocaleString('fr-FR')} €
                  </p>
                  {compte.decouvertAutorise && (
                    <p className="text-xs text-gray-500 mt-1">
                      Découvert: {compte.decouvertAutorise.toLocaleString('fr-FR')} €
                    </p>
                  )}
                  {compte.tauxInteret && (
                    <p className="text-xs text-green-600 mt-1">
                      Taux: {compte.tauxInteret}%
                    </p>
                  )}
                </div>
                
                {/* Actions */}
                <div className="flex space-x-2">
                  <Button 
                    asChild 
                    className="flex-1 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700"
                  >
                    <Link to={`/comptes/${compte.id}`} className="flex items-center justify-center space-x-2">
                      <Eye className="h-4 w-4" />
                      <span>Détails</span>
                    </Link>
                  </Button>
                  <Button variant="outline" size="sm" className="text-red-600 hover:bg-red-50">
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>

                {/* Informations supplémentaires */}
                <div className="text-xs text-gray-500 pt-2 border-t border-gray-100">
                  <p>Créé le {new Date(compte.dateCreation).toLocaleDateString('fr-FR')}</p>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {filteredComptes.length === 0 && (
        <div className="text-center py-12">
          <div className="text-gray-400 mb-4">
            <CreditCard className="h-16 w-16 mx-auto" />
          </div>
          <h3 className="text-lg font-semibold text-gray-600 mb-2">Aucun compte trouvé</h3>
          <p className="text-gray-500">Essayez de modifier vos critères de recherche</p>
        </div>
      )}
    </div>
  );
};

export default ComptesPage;