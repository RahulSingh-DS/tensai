"use client";

// 🎨 Imports
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Brain, Trophy } from 'lucide-react';
import React from 'react';

// 📊 StatsCards Component
const StatsCards = ({ assessments }) => {
  // 🧠 Calculate Average Score
  const getAverageScore = () => {
    if (!assessments?.length) return 0;
    const total = assessments.reduce((sum, assessment) => sum + assessment.quizScore, 0);
    return (total / assessments.length).toFixed(1);
  };

  // 🏆 Get Latest Assessment
  const getLatestAssessment = () => {
    if (!assessments?.length) return null;
    return assessments[0];
  };

  // 📚 Total Questions Practiced
  const getTotalQuestions = () => {
    if (!assessments?.length) return 0;
    return assessments.reduce((sum, assessment) => sum + assessment.questions.length, 0);
  };

  return (
    <div className="grid gap-4 md:grid-cols-3 mt-6">
      {/* 🏅 Average Score Card */}
      <Card className="hover:shadow-lg hover:-translate-y-1 transition-all duration-300 ease-in-out cursor-pointer">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-semibold">
            Average Flex 💪
          </CardTitle>
          <Trophy className="h-5 w-5 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-3xl font-bold">{getAverageScore()}%</div>
          <p className="text-xs text-muted-foreground">
            Across all quizzes 🚀
          </p>
        </CardContent>
      </Card>

      {/* 🧠 Questions Practiced Card */}
      <Card className="hover:shadow-lg hover:-translate-y-1 transition-all duration-300 ease-in-out cursor-pointer">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-semibold">
            Brain Gains 🧠
          </CardTitle>
          <Brain className="h-5 w-5 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-3xl font-bold">{getTotalQuestions()}</div>
          <p className="text-xs text-muted-foreground">
            Questions tackled 🧩
          </p>
        </CardContent>
      </Card>

      {/* 🏆 Latest Score Card */}
      <Card className="hover:shadow-lg hover:-translate-y-1 transition-all duration-300 ease-in-out cursor-pointer">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-semibold">
            Latest W 🏆
          </CardTitle>
          <Trophy className="h-5 w-5 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-3xl font-bold">
            {getLatestAssessment()?.quizScore.toFixed(1) || 0}%
          </div>
          <p className="text-xs text-muted-foreground">
            Your freshest score 🎯
          </p>
        </CardContent>
      </Card>
    </div>
  );
};

export default StatsCards;
