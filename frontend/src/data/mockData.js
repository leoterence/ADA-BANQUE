export const mockExercises = [
  {
    id: 1,
    title: "Les bases de Java - Variables et Types",
    description: "Apprenez à déclarer et utiliser les variables primitives en Java. Cet exercice couvre les types int, double, boolean, char et String.",
    difficulty: "facile",
    category: "Fondamentaux",
    duration: "15 min",
    rating: 4.5,
    objectives: [
      "Déclarer des variables de différents types",
      "Comprendre la différence entre types primitifs et objets",
      "Utiliser les opérateurs arithmétiques de base"
    ],
    instructions: "Créez un programme qui démontre l'utilisation des variables primitives et effectue des calculs simples."
  },
  {
    id: 2,
    title: "Structures de contrôle - If/Else",
    description: "Maîtrisez les structures conditionnelles en Java avec if, else if et else. Implémentez la logique de décision dans vos programmes.",
    difficulty: "facile",
    category: "Structures de contrôle",
    duration: "20 min",
    rating: 4.3,
    objectives: [
      "Utiliser les instructions if/else",
      "Comprendre les opérateurs de comparaison",
      "Implémenter une logique conditionnelle complexe"
    ],
    instructions: "Développez un système de notation qui attribue des mentions selon les notes obtenues."
  },
  {
    id: 3,
    title: "Boucles et Itérations",
    description: "Explorez les différents types de boucles en Java : for, while et do-while. Apprenez à itérer efficacement sur des données.",
    difficulty: "moyen",
    category: "Structures de contrôle",
    duration: "25 min",
    rating: 4.7,
    objectives: [
      "Maîtriser les boucles for, while et do-while",
      "Comprendre les concepts de compteur et condition d'arrêt",
      "Optimiser les performances des boucles"
    ],
    instructions: "Créez des programmes utilisant chaque type de boucle pour résoudre des problèmes mathématiques."
  },
  {
    id: 4,
    title: "Tableaux et Collections",
    description: "Découvrez la manipulation des tableaux en Java, de la déclaration à l'utilisation avancée avec les collections.",
    difficulty: "moyen",
    category: "Collections",
    duration: "30 min",
    rating: 4.6,
    objectives: [
      "Déclarer et initialiser des tableaux",
      "Parcourir et modifier des tableaux",
      "Comprendre les collections de base (ArrayList, HashMap)"
    ],
    instructions: "Implémentez un système de gestion d'inventaire utilisant des tableaux et des collections."
  },
  {
    id: 5,
    title: "Méthodes et Fonctions",
    description: "Apprenez à structurer votre code avec des méthodes. Comprenez les paramètres, valeurs de retour et la portée des variables.",
    difficulty: "moyen",
    category: "Fondamentaux",
    duration: "35 min",
    rating: 4.8,
    objectives: [
      "Créer et appeler des méthodes",
      "Comprendre les paramètres et valeurs de retour",
      "Maîtriser la surcharge de méthodes"
    ],
    instructions: "Développez une calculatrice avec différentes méthodes pour chaque opération mathématique."
  },
  {
    id: 6,
    title: "Programmation Orientée Objet - Classes",
    description: "Introduction aux concepts fondamentaux de la POO : classes, objets, attributs et méthodes d'instance.",
    difficulty: "difficile",
    category: "POO",
    duration: "40 min",
    rating: 4.9,
    objectives: [
      "Créer des classes et des objets",
      "Comprendre l'encapsulation",
      "Implémenter des constructeurs"
    ],
    instructions: "Concevez un système de gestion de comptes bancaires avec des classes appropriées."
  },
  {
    id: 7,
    title: "Héritage et Polymorphisme",
    description: "Explorez les concepts avancés de la POO : héritage, polymorphisme et classes abstraites en Java.",
    difficulty: "difficile",
    category: "POO",
    duration: "45 min",
    rating: 4.7,
    objectives: [
      "Comprendre l'héritage et ses avantages",
      "Utiliser le polymorphisme",
      "Créer des classes abstraites et interfaces"
    ],
    instructions: "Créez une hiérarchie de classes pour modéliser différents types de véhicules."
  },
  {
    id: 8,
    title: "Gestion des Exceptions",
    description: "Apprenez à gérer les erreurs de manière élégante avec le système d'exceptions de Java.",
    difficulty: "difficile",
    category: "Gestion d'erreurs",
    duration: "30 min",
    rating: 4.4,
    objectives: [
      "Comprendre les exceptions en Java",
      "Utiliser try-catch-finally",
      "Créer des exceptions personnalisées"
    ],
    instructions: "Implémentez un système robuste de validation de données avec gestion d'erreurs complète."
  },
  {
    id: 9,
    title: "Fichiers et E/S",
    description: "Manipulez les fichiers et apprenez les opérations d'entrée/sortie en Java avec les streams et readers.",
    difficulty: "difficile",
    category: "E/S",
    duration: "50 min",
    rating: 4.5,
    objectives: [
      "Lire et écrire des fichiers",
      "Comprendre les streams Java",
      "Gérer les ressources avec try-with-resources"
    ],
    instructions: "Développez un système de sauvegarde et de lecture de données utilisateur."
  }
];

export const mockSolutions = {
  1: {
    code: `public class VariablesTypes {
    public static void main(String[] args) {
        // Déclaration de variables primitives
        int age = 25;
        double prix = 29.99;
        boolean estActif = true;
        char grade = 'A';
        String nom = "Jean Dupont";
        
        // Calculs simples
        double prixTTC = prix * 1.20;
        int anneeProchaineAge = age + 1;
        
        // Affichage des résultats
        System.out.println("Nom: " + nom);
        System.out.println("Age: " + age + " ans");
        System.out.println("Prix HT: " + prix + "€");
        System.out.println("Prix TTC: " + prixTTC + "€");
        System.out.println("Grade: " + grade);
        System.out.println("Actif: " + estActif);
        System.out.println("Age l'année prochaine: " + anneeProchaineAge + " ans");
    }
}`,
    explanation: "Cette solution montre l'utilisation des types primitifs de base en Java et effectue quelques calculs simples."
  },
  2: {
    code: `public class SystemeNotation {
    public static void main(String[] args) {
        double note = 15.5;
        String mention;
        
        if (note >= 16) {
            mention = "Très Bien";
        } else if (note >= 14) {
            mention = "Bien";
        } else if (note >= 12) {
            mention = "Assez Bien";
        } else if (note >= 10) {
            mention = "Passable";
        } else {
            mention = "Insuffisant";
        }
        
        System.out.println("Note: " + note + "/20");
        System.out.println("Mention: " + mention);
        
        // Condition supplémentaire
        if (note >= 10) {
            System.out.println("Résultat: ADMIS");
        } else {
            System.out.println("Résultat: REFUSÉ");
        }
    }
}`,
    explanation: "Cette solution utilise les structures if/else pour attribuer des mentions selon les notes."
  }
};