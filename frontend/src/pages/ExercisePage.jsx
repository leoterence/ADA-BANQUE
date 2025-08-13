import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Textarea } from '../components/ui/textarea';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { Separator } from '../components/ui/separator';
import { ArrowLeft, Play, CheckCircle, Code, BookOpen, Lightbulb, Target } from 'lucide-react';
import { mockExercises } from '../data/mockData';
import { useToast } from '../hooks/use-toast';

const ExercisePage = () => {
  const { id } = useParams();
  const { toast } = useToast();
  const [userCode, setUserCode] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);
  
  const exercise = mockExercises.find(ex => ex.id === parseInt(id));
  
  if (!exercise) {
    return (
      <div className="text-center py-12">
        <h2 className="text-2xl font-bold text-gray-600">Exercice non trouvé</h2>
        <Link to="/" className="text-blue-600 hover:underline mt-4 inline-block">
          Retour à l'accueil
        </Link>
      </div>
    );
  }

  const handleSubmit = () => {
    if (userCode.trim()) {
      setIsSubmitted(true);
      toast({
        title: "Code soumis !",
        description: "Votre solution a été enregistrée avec succès.",
      });
    } else {
      toast({
        title: "Code manquant",
        description: "Veuillez écrire votre code avant de soumettre.",
        variant: "destructive"
      });
    }
  };

  const getDifficultyColor = (difficulty) => {
    switch (difficulty) {
      case 'facile': return 'bg-green-100 text-green-800 border-green-200';
      case 'moyen': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'difficile': return 'bg-red-100 text-red-800 border-red-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center space-x-4">
        <Button variant="outline" asChild className="hover:bg-blue-50">
          <Link to="/" className="flex items-center space-x-2">
            <ArrowLeft className="h-4 w-4" />
            <span>Retour</span>
          </Link>
        </Button>
        <div className="flex-1">
          <div className="flex items-center space-x-3 mb-2">
            <Badge className={getDifficultyColor(exercise.difficulty)}>
              {exercise.difficulty}
            </Badge>
            <Badge variant="outline">{exercise.category}</Badge>
          </div>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            {exercise.title}
          </h1>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Left Panel - Exercise Details */}
        <div className="space-y-6">
          <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <BookOpen className="h-5 w-5 text-blue-600" />
                <span>Description de l'exercice</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-700 mb-4 leading-relaxed">{exercise.description}</p>
              <div className="text-sm text-gray-600">
                <div className="flex items-center space-x-4">
                  <span>Durée estimée: {exercise.duration}</span>
                  <span>Note: ⭐ {exercise.rating}/5</span>
                </div>
              </div>
            </CardContent>
          </Card>

          <Tabs defaultValue="objectifs" className="w-full">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="objectifs" className="flex items-center space-x-2">
                <Target className="h-4 w-4" />
                <span>Objectifs</span>
              </TabsTrigger>
              <TabsTrigger value="consignes" className="flex items-center space-x-2">
                <Code className="h-4 w-4" />
                <span>Consignes</span>
              </TabsTrigger>
              <TabsTrigger value="conseils" className="flex items-center space-x-2">
                <Lightbulb className="h-4 w-4" />
                <span>Conseils</span>
              </TabsTrigger>
            </TabsList>
            
            <TabsContent value="objectifs" className="mt-4">
              <Card className="border-0 shadow-sm bg-blue-50/50">
                <CardContent className="p-6">
                  <ul className="space-y-2">
                    {exercise.objectives?.map((obj, index) => (
                      <li key={index} className="flex items-start space-x-2">
                        <CheckCircle className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                        <span className="text-gray-700">{obj}</span>
                      </li>
                    )) || [
                      <li key="default" className="flex items-start space-x-2">
                        <CheckCircle className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                        <span className="text-gray-700">Comprendre les concepts fondamentaux de Java</span>
                      </li>
                    ]}
                  </ul>
                </CardContent>
              </Card>
            </TabsContent>
            
            <TabsContent value="consignes" className="mt-4">
              <Card className="border-0 shadow-sm bg-purple-50/50">
                <CardContent className="p-6">
                  <div className="space-y-4">
                    <p className="text-gray-700">{exercise.instructions || "Implémentez la solution en suivant les bonnes pratiques Java."}</p>
                    <Separator />
                    <div className="text-sm text-gray-600">
                      <p><strong>Format attendu:</strong> Classe Java complète avec méthode main</p>
                      <p><strong>Contraintes:</strong> Utilisez uniquement les API Java SE</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
            
            <TabsContent value="conseils" className="mt-4">
              <Card className="border-0 shadow-sm bg-yellow-50/50">
                <CardContent className="p-6">
                  <ul className="space-y-3">
                    <li className="flex items-start space-x-2">
                      <Lightbulb className="h-4 w-4 text-yellow-600 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-700">Commencez par analyser le problème étape par étape</span>
                    </li>
                    <li className="flex items-start space-x-2">
                      <Lightbulb className="h-4 w-4 text-yellow-600 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-700">Testez votre code avec plusieurs cas d'usage</span>
                    </li>
                    <li className="flex items-start space-x-2">
                      <Lightbulb className="h-4 w-4 text-yellow-600 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-700">N'hésitez pas à consulter la documentation Java</span>
                    </li>
                  </ul>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>

        {/* Right Panel - Code Editor */}
        <div className="space-y-6">
          <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Code className="h-5 w-5 text-purple-600" />
                <span>Votre solution</span>
              </CardTitle>
              <CardDescription>
                Écrivez votre code Java ci-dessous
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Textarea
                placeholder="public class Solution {
    public static void main(String[] args) {
        // Votre code ici
    }
}"
                className="min-h-[400px] font-mono text-sm bg-gray-50 border-gray-200 focus:border-purple-300 focus:ring-purple-100"
                value={userCode}
                onChange={(e) => setUserCode(e.target.value)}
              />
              
              <div className="flex justify-between items-center mt-4">
                <div className="text-sm text-gray-500">
                  {userCode.length} caractères
                </div>
                <div className="flex space-x-2">
                  <Button variant="outline" className="flex items-center space-x-2">
                    <Play className="h-4 w-4" />
                    <span>Tester</span>
                  </Button>
                  <Button 
                    onClick={handleSubmit}
                    className="bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 flex items-center space-x-2"
                    disabled={isSubmitted}
                  >
                    <CheckCircle className="h-4 w-4" />
                    <span>{isSubmitted ? 'Soumis' : 'Soumettre'}</span>
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          {isSubmitted && (
            <Card className="border-0 shadow-lg bg-green-50/80 backdrop-blur-sm border-green-200">
              <CardContent className="p-6">
                <div className="flex items-center space-x-3">
                  <CheckCircle className="h-6 w-6 text-green-600" />
                  <div>
                    <h3 className="font-semibold text-green-800">Solution soumise !</h3>
                    <p className="text-green-700 text-sm">Votre code a été enregistré avec succès.</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
};

export default ExercisePage;