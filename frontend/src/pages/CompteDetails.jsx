import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { 
  ArrowLeft, 
  CreditCard, 
  User,
  Mail,
  Phone,
  MapPin,
  ArrowUpDown,
  Plus,
  ArrowUpRight,
  ArrowDownLeft,
  Calendar,
  DollarSign,
  TrendingUp,
  AlertCircle,
  CheckCircle
} from 'lucide-react';
import { mockData } from '../data/mockData';
import { useToast } from '../hooks/use-toast';

const CompteDetails = () => {
  const { id } = useParams();
  const { toast } = useToast();
  const [montant, setMontant] = useState('');
  const [description, setDescription] = useState('');

  const { comptes, clients, transactions } = mockData;
  
  const compte = comptes.find(c => c.id === parseInt(id));
  const client = clients.find(c => c.id === compte?.clientId);
  const compteTransactions = transactions
    .filter(t => t.compteId === parseInt(id))
    .sort((a, b) => new Date(b.date + ' ' + b.heure) - new Date(a.date + ' ' + a.heure));

  if (!compte) {
    return (
      <div className="text-center py-12">
        <h2 className="text-2xl font-bold text-gray-600">Compte non trouvé</h2>
        <Link to="/comptes" className="text-blue-600 hover:underline mt-4 inline-block">
          Retour aux comptes
        </Link>
      </div>
    );
  }

  const handleTransaction = (type) => {
    if (!montant || parseFloat(montant) <= 0) {
      toast({
        title: "Montant invalide",
        description: "Veuillez saisir un montant valide",
        variant: "destructive"
      });
      return;
    }

    const nouveauSolde = type === 'DEPOT' 
      ? compte.solde + parseFloat(montant)
      : compte.solde - parseFloat(montant);

    if (type === 'RETRAIT' && nouveauSolde < -(compte.decouvertAutorise || 0)) {
      toast({
        title: "Découvert dépassé",
        description: "Cette opération dépasserait le découvert autorisé",
        variant: "destructive"
      });
      return;
    }

    toast({
      title: `${type === 'DEPOT' ? 'Dépôt' : 'Retrait'} effectué`,
      description: `${montant}€ ${type === 'DEPOT' ? 'déposés sur' : 'retirés du'} compte ${compte.nom}`,
    });

    setMontant('');
    setDescription('');
  };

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
      case 'SUSPENDU': return AlertCircle;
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

  const getTransactionIcon = (type) => {
    return type === 'DEPOT' ? ArrowDownLeft : ArrowUpRight;
  };

  const getTransactionColor = (type) => {
    return type === 'DEPOT' ? 'text-green-600' : 'text-red-600';
  };

  const StatusIcon = getStatusIcon(compte.status);

  return (
    <div className="space-y-6">
      {/* En-tête */}
      <div className="flex items-center space-x-4">
        <Button variant="outline" asChild className="hover:bg-blue-50">
          <Link to="/comptes" className="flex items-center space-x-2">
            <ArrowLeft className="h-4 w-4" />
            <span>Retour</span>
          </Link>
        </Button>
        <div className="flex-1">
          <div className="flex items-center space-x-3 mb-2">
            <Badge className={getTypeColor(compte.type)}>
              {compte.type === 'COURANT' ? 'Courant' : 
               compte.type === 'EPARGNE' ? 'Épargne' : 'Entreprise'}
            </Badge>
            <Badge className={getStatusColor(compte.status)}>
              <StatusIcon className="h-3 w-3 mr-1" />
              {compte.status}
            </Badge>
          </div>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            {compte.nom}
          </h1>
          <p className="text-gray-600 font-mono">{compte.numero}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Informations principales */}
        <div className="lg:col-span-2 space-y-6">
          {/* Solde et statistiques */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Card className="border-0 shadow-lg bg-gradient-to-r from-blue-50 to-blue-100">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-blue-600">Solde Actuel</p>
                    <p className="text-2xl font-bold text-blue-900">
                      {compte.solde.toLocaleString('fr-FR')} €
                    </p>
                  </div>
                  <DollarSign className="h-8 w-8 text-blue-600" />
                </div>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg bg-gradient-to-r from-green-50 to-green-100">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-green-600">Transactions</p>
                    <p className="text-2xl font-bold text-green-900">{compteTransactions.length}</p>
                  </div>
                  <ArrowUpDown className="h-8 w-8 text-green-600" />
                </div>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg bg-gradient-to-r from-purple-50 to-purple-100">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-purple-600">
                      {compte.decouvertAutorise ? 'Découvert' : 'Taux'}
                    </p>
                    <p className="text-2xl font-bold text-purple-900">
                      {compte.decouvertAutorise ? 
                        `${compte.decouvertAutorise.toLocaleString('fr-FR')} €` : 
                        `${compte.tauxInteret || 0}%`
                      }
                    </p>
                  </div>
                  <TrendingUp className="h-8 w-8 text-purple-600" />
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Transactions */}
          <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <ArrowUpDown className="h-5 w-5 text-blue-600" />
                <span>Historique des Transactions</span>
              </CardTitle>
              <CardDescription>
                Dernières opérations sur ce compte
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3 max-h-96 overflow-y-auto">
                {compteTransactions.map((transaction) => {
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
                            {transaction.description}
                          </p>
                          <div className="flex items-center space-x-2 text-sm text-gray-600">
                            <Calendar className="h-3 w-3" />
                            <span>{transaction.date} à {transaction.heure}</span>
                          </div>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className={`font-bold ${colorClass}`}>
                          {transaction.type === 'DEPOT' ? '+' : '-'}{transaction.montant.toLocaleString('fr-FR')} €
                        </p>
                        <p className="text-xs text-gray-500">
                          Solde: {transaction.soldeApres.toLocaleString('fr-FR')} €
                        </p>
                      </div>
                    </div>
                  );
                })}

                {compteTransactions.length === 0 && (
                  <div className="text-center py-8 text-gray-500">
                    <ArrowUpDown className="h-12 w-12 mx-auto mb-2 text-gray-400" />
                    <p>Aucune transaction trouvée</p>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Panel latéral */}
        <div className="space-y-6">
          {/* Informations client */}
          <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <User className="h-5 w-5 text-purple-600" />
                <span>Titulaire du Compte</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <h3 className="font-semibold text-lg text-gray-900">
                  {client?.prenom} {client?.nom}
                </h3>
                <Badge className="mt-2" variant={client?.status === 'ACTIF' ? 'default' : 'destructive'}>
                  {client?.status}
                </Badge>
              </div>
              
              <div className="space-y-3">
                <div className="flex items-center space-x-3 text-gray-600">
                  <Mail className="h-4 w-4 text-blue-500" />
                  <span className="text-sm">{client?.email}</span>
                </div>
                <div className="flex items-center space-x-3 text-gray-600">
                  <Phone className="h-4 w-4 text-green-500" />
                  <span className="text-sm">{client?.telephone}</span>
                </div>
                <div className="flex items-start space-x-3 text-gray-600">
                  <MapPin className="h-4 w-4 text-red-500 mt-0.5" />
                  <span className="text-sm">{client?.adresse}</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Actions rapides */}
          <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Plus className="h-5 w-5 text-green-600" />
                <span>Nouvelle Transaction</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="montant">Montant (€)</Label>
                <Input
                  id="montant"
                  type="number"
                  placeholder="0.00"
                  value={montant}
                  onChange={(e) => setMontant(e.target.value)}
                  className="text-center text-lg font-bold"
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="description">Description</Label>
                <Input
                  id="description"
                  placeholder="Motif de la transaction"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                />
              </div>
              
              <div className="grid grid-cols-2 gap-2">
                <Button 
                  onClick={() => handleTransaction('DEPOT')}
                  className="bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700"
                  disabled={!montant}
                >
                  <ArrowDownLeft className="h-4 w-4 mr-1" />
                  Dépôt
                </Button>
                <Button 
                  onClick={() => handleTransaction('RETRAIT')}
                  className="bg-gradient-to-r from-red-600 to-rose-600 hover:from-red-700 hover:to-rose-700"
                  disabled={!montant}
                >
                  <ArrowUpRight className="h-4 w-4 mr-1" />
                  Retrait
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Informations du compte */}
          <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <CreditCard className="h-5 w-5 text-blue-600" />
                <span>Détails du Compte</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-600">Date de création:</span>
                <span className="font-medium">
                  {new Date(compte.dateCreation).toLocaleDateString('fr-FR')}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Type de compte:</span>
                <Badge className={getTypeColor(compte.type)}>
                  {compte.type === 'COURANT' ? 'Courant' : 
                   compte.type === 'EPARGNE' ? 'Épargne' : 'Entreprise'}
                </Badge>
              </div>
              {compte.decouvertAutorise && (
                <div className="flex justify-between">
                  <span className="text-gray-600">Découvert autorisé:</span>
                  <span className="font-medium text-orange-600">
                    {compte.decouvertAutorise.toLocaleString('fr-FR')} €
                  </span>
                </div>
              )}
              {compte.tauxInteret && (
                <div className="flex justify-between">
                  <span className="text-gray-600">Taux d'intérêt:</span>
                  <span className="font-medium text-green-600">
                    {compte.tauxInteret}%
                  </span>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default CompteDetails;