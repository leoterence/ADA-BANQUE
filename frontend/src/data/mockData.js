export const mockData = {
  clients: [
    {
      id: 1,
      nom: "Dupont",
      prenom: "Jean",
      email: "jean.dupont@email.com",
      telephone: "0123456789",
      adresse: "123 Rue de la Paix, 75001 Paris",
      dateCreation: "2023-01-15",
      status: "ACTIF"
    },
    {
      id: 2,
      nom: "Martin",
      prenom: "Marie",
      email: "marie.martin@email.com",
      telephone: "0987654321",
      adresse: "456 Avenue des Champs, 69001 Lyon",
      dateCreation: "2023-02-20",
      status: "ACTIF"
    },
    {
      id: 3,
      nom: "Bernard",
      prenom: "Pierre",
      email: "pierre.bernard@email.com",
      telephone: "0147258369",
      adresse: "789 Boulevard Saint-Michel, 13001 Marseille",
      dateCreation: "2023-03-10",
      status: "ACTIF"
    },
    {
      id: 4,
      nom: "Dubois",
      prenom: "Sophie",
      email: "sophie.dubois@email.com",
      telephone: "0369147258",
      adresse: "321 Rue Victor Hugo, 33000 Bordeaux",
      dateCreation: "2023-04-05",
      status: "INACTIF"
    },
    {
      id: 5,
      nom: "Moreau",
      prenom: "Antoine",
      email: "antoine.moreau@email.com",
      telephone: "0258147369",
      adresse: "654 Place de la République, 59000 Lille",
      dateCreation: "2023-05-12",
      status: "ACTIF"
    }
  ],

  comptes: [
    {
      id: 1,
      nom: "Compte Courant Principal",
      numero: "FR76 1234 5678 9012 3456 78",
      type: "COURANT",
      solde: 2500.75,
      clientId: 1,
      dateCreation: "2023-01-15",
      status: "ACTIF",
      decouvertAutorise: 500
    },
    {
      id: 2,
      nom: "Livret A",
      numero: "FR76 2345 6789 0123 4567 89",
      type: "EPARGNE",
      solde: 15000.00,
      clientId: 1,
      dateCreation: "2023-01-20",
      status: "ACTIF",
      tauxInteret: 3.0
    },
    {
      id: 3,
      nom: "Compte Professionnel",
      numero: "FR76 3456 7890 1234 5678 90",
      type: "ENTREPRISE",
      solde: 45000.25,
      clientId: 2,
      dateCreation: "2023-02-20",
      status: "ACTIF",
      decouvertAutorise: 10000
    },
    {
      id: 4,
      nom: "Compte Courant",
      numero: "FR76 4567 8901 2345 6789 01",
      type: "COURANT",
      solde: 1200.50,
      clientId: 3,
      dateCreation: "2023-03-10",
      status: "ACTIF",
      decouvertAutorise: 300
    },
    {
      id: 5,
      nom: "Épargne Logement",
      numero: "FR76 5678 9012 3456 7890 12",
      type: "EPARGNE",
      solde: 8500.00,
      clientId: 4,
      dateCreation: "2023-04-05",
      status: "SUSPENDU",
      tauxInteret: 2.5
    },
    {
      id: 6,
      nom: "Compte Entreprise",
      numero: "FR76 6789 0123 4567 8901 23",
      type: "ENTREPRISE",
      solde: 75000.80,
      clientId: 5,
      dateCreation: "2023-05-12",
      status: "ACTIF",
      decouvertAutorise: 15000
    }
  ],

  transactions: [
    {
      id: 1,
      compteId: 1,
      type: "DEPOT",
      montant: 500.00,
      description: "Virement salaire",
      date: "2024-01-10",
      heure: "14:30",
      soldeApres: 2500.75
    },
    {
      id: 2,
      compteId: 1,
      type: "RETRAIT",
      montant: 150.00,
      description: "Retrait DAB",
      date: "2024-01-09",
      heure: "09:15",
      soldeApres: 2000.75
    },
    {
      id: 3,
      compteId: 2,
      type: "DEPOT",
      montant: 1000.00,
      description: "Épargne mensuelle",
      date: "2024-01-08",
      heure: "16:45",
      soldeApres: 15000.00
    },
    {
      id: 4,
      compteId: 3,
      type: "DEPOT",
      montant: 5000.00,
      description: "Paiement client",
      date: "2024-01-07",
      heure: "11:20",
      soldeApres: 45000.25
    },
    {
      id: 5,
      compteId: 4,
      type: "RETRAIT",
      montant: 80.00,
      description: "Courses alimentaires",
      date: "2024-01-06",
      heure: "18:30",
      soldeApres: 1200.50
    },
    {
      id: 6,
      compteId: 1,
      type: "RETRAIT",
      montant: 200.00,
      description: "Facture électricité",
      date: "2024-01-05",
      heure: "10:15",
      soldeApres: 1800.75
    },
    {
      id: 7,
      compteId: 6,
      type: "DEPOT",
      montant: 12000.00,
      description: "Contrat service",
      date: "2024-01-04",
      heure: "13:45",
      soldeApres: 75000.80
    },
    {
      id: 8,
      compteId: 2,
      type: "DEPOT",
      montant: 300.00,
      description: "Intérêts",
      date: "2024-01-03",
      heure: "08:00",
      soldeApres: 14000.00
    },
    {
      id: 9,
      compteId: 3,
      type: "RETRAIT",
      montant: 2500.00,
      description: "Achat équipement",
      date: "2024-01-02",
      heure: "15:30",
      soldeApres: 40000.25
    },
    {
      id: 10,
      compteId: 4,
      type: "DEPOT",
      montant: 1500.00,
      description: "Remboursement",
      date: "2024-01-01",
      heure: "12:00",
      soldeApres: 1280.50
    }
  ]
};