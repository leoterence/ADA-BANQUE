import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { Code, Eye, ArrowLeft, BookOpen, Lightbulb, CheckCircle } from 'lucide-react';
import { mockExercises, mockSolutions } from '../data/mockData';

const SolutionsPage = () => {
  const [selectedExercise, setSelectedExercise] = useState('all');
  const [difficultyFilter, setDifficultyFilter] = useState('all');

  const filteredExercises = mockExercises.filter(exercise => {
    const matchesDifficulty = difficultyFilter === 'all' || exercise.difficulty === difficultyFilter;
    return matchesDifficulty;
  });

  const exercisesWithSolutions = filteredExercises.filter(ex => mockSolutions[ex.id]);

  const getDifficultyColor = (difficulty) => {
    switch (difficulty) {
      case 'facile': return 'bg-green-100 text-green-800 border-green-200';
      case 'moyen': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'difficile': return 'bg-red-100 text-red-800 border-red-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const selectedExerciseData = selectedExercise !== 'all' ? 
    mockExercises.find(ex => ex.id === parseInt(selectedExercise)) : null;

  const selectedSolution = selectedExercise !== 'all' ? 
    mockSolutions[parseInt(selectedExercise)] : null;

  return (
    <div className="max-w-7xl mx-auto space-y-8">
      {/* Header */}
      <div className="space-y-4">
        <div className="flex items-center space-x-4">
          <Button variant="outline" asChild className="hover:bg-blue-50">
            <Link to="/" className="flex items-center space-x-2">
              <ArrowLeft className="h-4 w-4" />
              <span>Retour</span>
            </Link>
          </Button>
        </div>
        
        <div className="text-center space-y-4">
          <div className="inline-flex items-center space-x-2 bg-green-50 px-4 py-2 rounded-full border border-green-200">
            <CheckCircle className="h-4 w-4 text-green-600" />
            <span className="text-green-600 font-medium text-sm">Solutions Corrigées</span>
          </div>
          <h1 className="text-4xl font-bold bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">
            Solutions des Exercices
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Découvrez les solutions détaillées et les explications pour chaque exercice
          </p>
        </div>
      </div>

      {/* Filters */}
      <Card className="border-0 shadow-sm bg-white/50 backdrop-blur-sm">
        <CardContent className="p-6">
          <div className="flex flex-col md:flex-row gap-4 items-center">
            <div className="flex gap-3 items-center">
              <Select value={selectedExercise} onValueChange={setSelectedExercise}>
                <SelectTrigger className="w-64 bg-white">
                  <SelectValue placeholder="Choisir un exercice" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Tous les exercices</SelectItem>
                  {exercisesWithSolutions.map(exercise => (
                    <SelectItem key={exercise.id} value={exercise.id.toString()}>
                      {exercise.title}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <Select value={difficultyFilter} onValueChange={setDifficultyFilter}>
                <SelectTrigger className="w-40 bg-white">
                  <SelectValue placeholder="Difficulté" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Toutes</SelectItem>
                  <SelectItem value="facile">Facile</SelectItem>
                  <SelectItem value="moyen">Moyen</SelectItem>
                  <SelectItem value="difficile">Difficile</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Content */}
      {selectedExercise === 'all' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {exercisesWithSolutions.map((exercise) => (
            <Card key={exercise.id} className="group hover:shadow-xl transition-all duration-300 border-0 shadow-sm bg-white/70 backdrop-blur-sm hover:bg-white hover:scale-[1.02]">
              <CardHeader className="pb-3">
                <div className="flex items-start justify-between">
                  <div className="space-y-2">
                    <Badge className={getDifficultyColor(exercise.difficulty)}>
                      {exercise.difficulty}
                    </Badge>
                    <CardTitle className="text-lg group-hover:text-green-600 transition-colors">
                      {exercise.title}
                    </CardTitle>
                  </div>
                  <CheckCircle className="h-5 w-5 text-green-500" />
                </div>
              </CardHeader>
              
              <CardContent className="space-y-4">
                <CardDescription className="text-gray-600 line-clamp-2">
                  {exercise.description}
                </CardDescription>
                
                <div className="flex items-center justify-between text-sm text-gray-500">
                  <Badge variant="outline" className="text-xs">
                    {exercise.category}
                  </Badge>
                  <span>{exercise.duration}</span>
                </div>
                
                <Button 
                  onClick={() => setSelectedExercise(exercise.id.toString())}
                  className="w-full bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 group-hover:shadow-lg transition-all duration-200"
                >
                  <Eye className="h-4 w-4 mr-2" />
                  Voir la solution
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : (
        selectedExerciseData && selectedSolution && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Exercise Details */}
            <div className="space-y-6">
              <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div className="space-y-2">
                      <Badge className={getDifficultyColor(selectedExerciseData.difficulty)}>
                        {selectedExerciseData.difficulty}
                      </Badge>
                      <CardTitle className="text-xl">{selectedExerciseData.title}</CardTitle>
                    </div>
                    <Badge variant="outline">{selectedExerciseData.category}</Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-700 mb-4">{selectedExerciseData.description}</p>
                  <div className="text-sm text-gray-600">
                    <p>Durée: {selectedExerciseData.duration}</p>
                    <p>Note: ⭐ {selectedExerciseData.rating}/5</p>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-0 shadow-sm bg-blue-50/50">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2 text-lg">
                    <BookOpen className="h-5 w-5 text-blue-600" />
                    <span>Objectifs de l'exercice</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {selectedExerciseData.objectives?.map((obj, index) => (
                      <li key={index} className="flex items-start space-x-2">
                        <CheckCircle className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                        <span className="text-gray-700">{obj}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>

              <Card className="border-0 shadow-sm bg-yellow-50/50">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2 text-lg">
                    <Lightbulb className="h-5 w-5 text-yellow-600" />
                    <span>Explication</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-700 leading-relaxed">
                    {selectedSolution.explanation}
                  </p>
                </CardContent>
              </Card>
            </div>

            {/* Solution Code */}
            <div className="space-y-6">
              <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Code className="h-5 w-5 text-green-600" />
                    <span>Solution complète</span>
                  </CardTitle>
                  <CardDescription>
                    Code Java corrigé et commenté
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="bg-gray-900 rounded-lg p-4 overflow-x-auto">
                    <pre className="text-sm text-gray-100">
                      <code>{selectedSolution.code}</code>
                    </pre>
                  </div>
                </CardContent>
              </Card>

              <div className="flex space-x-2">
                <Button 
                  asChild 
                  className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
                >
                  <Link to={`/exercise/${selectedExerciseData.id}`}>
                    <Code className="h-4 w-4 mr-2" />
                    Essayer l'exercice
                  </Link>
                </Button>
                <Button 
                  variant="outline"
                  onClick={() => setSelectedExercise('all')}
                  className="hover:bg-gray-50"
                >
                  Retour à la liste
                </Button>
              </div>
            </div>
          </div>
        )
      )}

      {exercisesWithSolutions.length === 0 && (
        <div className="text-center py-12">
          <div className="text-gray-400 mb-4">
            <Code className="h-16 w-16 mx-auto" />
          </div>
          <h3 className="text-lg font-semibold text-gray-600 mb-2">Aucune solution disponible</h3>
          <p className="text-gray-500">Les solutions seront ajoutées prochainement</p>
        </div>
      )}
    </div>
  );
};

export default SolutionsPage;