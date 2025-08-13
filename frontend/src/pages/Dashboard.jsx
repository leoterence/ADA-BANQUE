import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { 
  TrendingUp, 
  TrendingDown, 
  DollarSign, 
  Users, 
  CreditCard, 
  ArrowUpRight,
  ArrowDownLeft,
  Plus,
  Activity
} from 'lucide-react';
import { mockData, mockBanques } from '../data/mockData';

const Dashboard = () => {
  const { comptes, transactions, clients } = mockData;

  // Calculs des statistiques globales (Super Admin)
  const totalBanques = mockBanques.length;
  const banquesActives = mockBanques.filter(b => b.status === 'ACTIVE').length;
  const totalSolde = comptes.reduce((sum, compte) => sum + compte.solde, 0);
  const totalClients = clients.length;
  const totalComptes = comptes.length;
  const transactionsRecentes = transactions.slice(0, 5);

  const stats = [
    {
      title: 'Solde Total',
      value: `${totalSolde.toLocaleString('fr-FR')} €`,
      description: '+2.5% ce mois',
      icon: DollarSign,
      trend: 'up',
      color: 'text-green-600',
      bgColor: 'bg-green-50'
    },
    {
      title: 'Clients Actifs',
      value: totalClients.toString(),
      description: '+8 nouveaux',
      icon: Users,
      trend: 'up',
      color: 'text-blue-600',
      bgColor: 'bg-blue-50'
    },
    {
      title: 'Comptes Gérés',
      value: totalComptes.toString(),
      description: 'Tous actifs',
      icon: CreditCard,
      trend: 'neutral',
      color: 'text-purple-600',
      bgColor: 'bg-purple-50'
    },
    {
      title: 'Transactions',
      value: transactions.length.toString(),
      description: 'Ce mois',
      icon: Activity,
      trend: 'up',
      color: 'text-orange-600',
      bgColor: 'bg-orange-50'
    }
  ];

  const getTransactionIcon = (type) => {
    return type === 'DEPOT' ? ArrowDownLeft : ArrowUpRight;
  };

  const getTransactionColor = (type) => {
    return type === 'DEPOT' ? 'text-green-600' : 'text-red-600';
  };

  return (
    <div className="space-y-6">
      {/* En-tête */}
      <div className="flex justify-between items-start">
        <div>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-gray-900 to-gray-600 bg-clip-text text-transparent">
            Dashboard
          </h1>
          <p className="text-gray-600 mt-2">
            Vue d'ensemble de votre système bancaire
          </p>
        </div>
        <Button className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700">
          <Plus className="h-4 w-4 mr-2" />
          Nouveau Compte
        </Button>
      </div>

      {/* Statistiques */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          const TrendIcon = stat.trend === 'up' ? TrendingUp : stat.trend === 'down' ? TrendingDown : Activity;
          
          return (
            <Card key={index} className="border-0 shadow-lg bg-white/80 backdrop-blur-sm hover:shadow-xl transition-all duration-300">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div className="space-y-2">
                    <p className="text-sm font-medium text-gray-600">{stat.title}</p>
                    <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                    <div className="flex items-center space-x-1">
                      <TrendIcon className={`h-3 w-3 ${stat.color}`} />
                      <span className={`text-xs font-medium ${stat.color}`}>
                        {stat.description}
                      </span>
                    </div>
                  </div>
                  <div className={`p-3 rounded-full ${stat.bgColor}`}>
                    <Icon className={`h-6 w-6 ${stat.color}`} />
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Transactions récentes */}
        <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Activity className="h-5 w-5 text-blue-600" />
              <span>Transactions Récentes</span>
            </CardTitle>
            <CardDescription>
              Les 5 dernières opérations effectuées
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {transactionsRecentes.map((transaction) => {
                const compte = comptes.find(c => c.id === transaction.compteId);
                const Icon = getTransactionIcon(transaction.type);
                const colorClass = getTransactionColor(transaction.type);
                
                return (
                  <div key={transaction.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                    <div className="flex items-center space-x-3">
                      <div className={`p-2 rounded-full bg-white ${colorClass}`}>
                        <Icon className="h-4 w-4" />
                      </div>
                      <div>
                        <p className="font-medium text-gray-900">
                          {transaction.type === 'DEPOT' ? 'Dépôt' : 'Retrait'}
                        </p>
                        <p className="text-sm text-gray-600">
                          {compte?.nom} • {transaction.date}
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className={`font-bold ${colorClass}`}>
                        {transaction.type === 'DEPOT' ? '+' : '-'}{transaction.montant.toLocaleString('fr-FR')} €
                      </p>
                      <p className="text-xs text-gray-500">
                        Solde: {compte?.solde.toLocaleString('fr-FR')} €
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>

        {/* Comptes par type */}
        <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <CreditCard className="h-5 w-5 text-purple-600" />
              <span>Répartition des Comptes</span>
            </CardTitle>
            <CardDescription>
              Distribution par type de compte
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {['COURANT', 'EPARGNE', 'ENTREPRISE'].map((type) => {
                const comptesType = comptes.filter(c => c.type === type);
                const soldeTotal = comptesType.reduce((sum, c) => sum + c.solde, 0);
                const pourcentage = ((comptesType.length / totalComptes) * 100).toFixed(1);
                
                const typeColors = {
                  'COURANT': 'bg-blue-500',
                  'EPARGNE': 'bg-green-500',
                  'ENTREPRISE': 'bg-purple-500'
                };
                
                return (
                  <div key={type} className="space-y-2">
                    <div className="flex justify-between items-center">
                      <div className="flex items-center space-x-2">
                        <div className={`w-3 h-3 rounded-full ${typeColors[type]}`}></div>
                        <span className="font-medium text-gray-700">
                          {type === 'COURANT' ? 'Courant' : type === 'EPARGNE' ? 'Épargne' : 'Entreprise'}
                        </span>
                      </div>
                      <div className="text-right">
                        <Badge variant="outline">
                          {comptesType.length} comptes
                        </Badge>
                      </div>
                    </div>
                    <div className="flex justify-between text-sm text-gray-600">
                      <span>{pourcentage}% des comptes</span>
                      <span>{soldeTotal.toLocaleString('fr-FR')} €</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div 
                        className={`h-2 rounded-full ${typeColors[type]}`}
                        style={{ width: `${pourcentage}%` }}
                      ></div>
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Dashboard;