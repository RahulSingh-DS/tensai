"use client";

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { format } from 'date-fns';
import { useRouter } from 'next/navigation'; // ✅ Correct import
import React, { useState } from 'react';
import QuizResult from './quiz-results';

const QuizList = ({ assessments }) => {
  const router = useRouter();
  const [selectedQuiz, setSelectedQuiz] = useState(null);

  return (
    <>
      {/* Main Recent Quizzes Card */}
      <Card className="rounded-2xl bg-gradient-to-br from-[#f0f4ff] to-[#e4e9ff] dark:from-[#1a1a2e] dark:to-[#16213e] shadow-md">
        <CardHeader className="flex flex-col md:flex-row md:items-center md:justify-between p-6">
          <div className="space-y-1">
            <CardTitle className="gradient-title text-4xl font-extrabold tracking-tight">Recent Quizzes</CardTitle>
            <CardDescription className="text-muted-foreground text-sm">Review your past quiz performances and improvement tips.</CardDescription>
          </div>
          <Button 
            onClick={() => router.push("/interview/mock")}
            className="mt-4 md:mt-0 bg-[#7f5af0] hover:bg-[#6245c9] text-white font-bold rounded-xl px-6 py-3 transition-all"
          >
            🚀 Start New Quiz
          </Button>
        </CardHeader>

        {/* List of Quizzes */}
        <CardContent className="p-6">
          <div className="space-y-4">
            {assessments.length === 0 ? (
              <p className="text-center text-gray-500 dark:text-gray-400 text-lg">No quizzes found. Start your first quiz! 🚀</p>
            ) : (
              assessments.map((assessment, i) => (
                <Card
                  key={assessment.id}
                  onClick={() => setSelectedQuiz(assessment)}
                  className="cursor-pointer hover:scale-[1.02] hover:bg-muted/40 transition-all duration-300 ease-in-out rounded-xl border-2 border-transparent hover:border-primary"
                >
                  <CardHeader className="flex flex-col gap-2">
                    <CardTitle className="text-2xl font-bold">Quiz {i + 1}</CardTitle>
                    <CardDescription className="flex justify-between w-full text-sm font-medium text-gray-500 dark:text-gray-400">
                      <div>Score: <span className="font-bold text-primary">{assessment.quizScore.toFixed(1)}%</span></div>
                      <div>{format(new Date(assessment.createdAt), "MMMM dd, yyyy HH:mm")}</div>
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground text-sm">
                      {assessment.improvementTip}
                    </p>
                  </CardContent>
                </Card>
              ))
            )}
          </div>
        </CardContent>
      </Card>

      {/* Dialog for Detailed Quiz Result */}
      <Dialog open={!!selectedQuiz} onOpenChange={(open) => !open && setSelectedQuiz(null)}>
        <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto rounded-2xl p-6 shadow-2xl">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold text-primary mb-4">
              📈 Quiz Details
            </DialogTitle>
          </DialogHeader>

          {/* QuizResult component showing selected quiz */}
          {selectedQuiz && (
            <QuizResult 
              result={selectedQuiz}
              onStartNew={() => router.push("/interview/mock")}
              hideStartNew
            />
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}

export default QuizList;
