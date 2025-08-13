import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Input } from '../components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { 
  ArrowUpDown, 
  Search, 
  Filter,
  ArrowUpRight,
  ArrowDownLeft,
  Calendar,
  DollarSign,
  Plus
} from 'lucide-react';
import { mockData } from '../data/mockData';

const TransactionsPage = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [typeFilter, setTypeFilter] = useState('all');
  const [compteFilter, setCompteFilter] = useState('all');

  const { transactions, comptes, clients } = mockData;

  const filteredTransactions = transactions
    .filter(transaction => {
      const compte = comptes.find(c => c.id === transaction.compteId);
      const client = clients.find(c => c.id === compte?.clientId);
      
      const matchesSearch = 
        transaction.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        compte?.nom.toLowerCase().includes(searchTerm.toLowerCase()) ||
        `${client?.prenom} ${client?.nom}`.toLowerCase().includes(searchTerm.toLowerCase());
      
      const matchesType = typeFilter === 'all' || transaction.type === typeFilter;
      const matchesCompte = compteFilter === 'all' || transaction.compteId.toString() === compteFilter;
      
      return matchesSearch && matchesType && matchesCompte;
    })
    .sort((a, b) => new Date(b.date + ' ' + b.heure) - new Date(a.date + ' ' + a.heure));

  const getTransactionIcon = (type) => {
    return type === 'DEPOT' ? ArrowDownLeft : ArrowUpRight;
  };

  const getTransactionColor = (type) => {
    return type === 'DEPOT' ? 'text-green-600' : 'text-red-600';
  };

  const getTransactionBgColor = (type) => {
    return type === 'DEPOT' ? 'bg-green-50' : 'bg-red-50';
  };

  const totalDepots = transactions
    .filter(t => t.type === 'DEPOT')
    .reduce((sum, t) => sum + t.montant, 0);

  const totalRetraits = transactions
    .filter(t => t.type === 'RETRAIT')
    .reduce((sum, t) => sum + t.montant, 0);

  return (
    <div className="space-y-6">
      {/* En-tête */}
      <div className="flex justify-between items-start">
        <div>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-gray-900 to-gray-600 bg-clip-text text-transparent">
            Historique des Transactions
          </h1>
          <p className="text-gray-600 mt-2">
            {filteredTransactions.length} transaction{filteredTransactions.length > 1 ? 's' : ''} trouvée{filteredTransactions.length > 1 ? 's' : ''}
          </p>
        </div>
        <Button className="bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700">
          <Plus className="h-4 w-4 mr-2" />
          Nouvelle Transaction
        </Button>
      </div>

      {/* Statistiques rapides */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="border-0 shadow-lg bg-gradient-to-r from-blue-50 to-blue-100">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-blue-600">Total Transactions</p>
                <p className="text-2xl font-bold text-blue-900">{transactions.length}</p>
              </div>
              <ArrowUpDown className="h-8 w-8 text-blue-600" />
            </div>
          </CardContent>
        </Card>

        <Card className="border-0 shadow-lg bg-gradient-to-r from-green-50 to-green-100">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-green-600">Total Dépôts</p>
                <p className="text-2xl font-bold text-green-900">
                  {totalDepots.toLocaleString('fr-FR')} €
                </p>
              </div>
              <ArrowDownLeft className="h-8 w-8 text-green-600" />
            </div>
          </CardContent>
        </Card>

        <Card className="border-0 shadow-lg bg-gradient-to-r from-red-50 to-red-100">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-red-600">Total Retraits</p>
                <p className="text-2xl font-bold text-red-900">
                  {totalRetraits.toLocaleString('fr-FR')} €
                </p>
              </div>
              <ArrowUpRight className="h-8 w-8 text-red-600" />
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
                placeholder="Rechercher une transaction..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 bg-white border-gray-200 focus:border-blue-300 focus:ring-blue-100"
              />
            </div>
            
            <div className="flex gap-3 items-center">
              <Filter className="h-4 w-4 text-gray-500" />
              <Select value={typeFilter} onValueChange={setTypeFilter}>
                <SelectTrigger className="w-32 bg-white">
                  <SelectValue placeholder="Type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Tous</SelectItem>
                  <SelectItem value="DEPOT">Dépôt</SelectItem>
                  <SelectItem value="RETRAIT">Retrait</SelectItem>
                </SelectContent>
              </Select>

              <Select value={compteFilter} onValueChange={setCompteFilter}>
                <SelectTrigger className="w-48 bg-white">
                  <SelectValue placeholder="Compte" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Tous les comptes</SelectItem>
                  {comptes.map(compte => (
                    <SelectItem key={compte.id} value={compte.id.toString()}>
                      {compte.nom}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Liste des transactions */}
      <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <ArrowUpDown className="h-5 w-5 text-blue-600" />
            <span>Transactions Récentes</span>
          </CardTitle>
          <CardDescription>
            Historique complet des opérations bancaires
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {filteredTransactions.map((transaction) => {
              const compte = comptes.find(c => c.id === transaction.compteId);
              const client = clients.find(c => c.id === compte?.clientId);
              const Icon = getTransactionIcon(transaction.type);
              const colorClass = getTransactionColor(transaction.type);
              const bgColorClass = getTransactionBgColor(transaction.type);
              
              return (
                <div key={transaction.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-all duration-200 group">
                  <div className="flex items-center space-x-4">
                    <div className={`p-3 rounded-full ${bgColorClass} group-hover:scale-110 transition-transform`}>
                      <Icon className={`h-5 w-5 ${colorClass}`} />
                    </div>
                    <div>
                      <div className="flex items-center space-x-3 mb-1">
                        <p className="font-semibold text-gray-900">
                          {transaction.description}
                        </p>
                        <Badge variant="outline" className="text-xs">
                          {transaction.type === 'DEPOT' ? 'Dépôt' : 'Retrait'}
                        </Badge>
                      </div>
                      <div className="flex items-center space-x-4 text-sm text-gray-600">
                        <div className="flex items-center space-x-1">
                          <Calendar className="h-3 w-3" />
                          <span>{transaction.date} à {transaction.heure}</span>
                        </div>
                        <span>•</span>
                        <span>{compte?.nom}</span>
                        <span>•</span>
                        <span>{client?.prenom} {client?.nom}</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="text-right">
                    <p className={`text-xl font-bold ${colorClass}`}>
                      {transaction.type === 'DEPOT' ? '+' : '-'}{transaction.montant.toLocaleString('fr-FR')} €
                    </p>
                    <p className="text-sm text-gray-500">
                      Solde: {transaction.soldeApres.toLocaleString('fr-FR')} €
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>

      {filteredTransactions.length === 0 && (
        <div className="text-center py-12">
          <div className="text-gray-400 mb-4">
            <ArrowUpDown className="h-16 w-16 mx-auto" />
          </div>
          <h3 className="text-lg font-semibold text-gray-600 mb-2">Aucune transaction trouvée</h3>
          <p className="text-gray-500">Essayez de modifier vos critères de recherche</p>
        </div>
      )}
    </div>
  );
};

export default TransactionsPage;