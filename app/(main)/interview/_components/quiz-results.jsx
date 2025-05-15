import { Button } from '@/components/ui/button';
import { CardContent, CardFooter } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { CheckCircle2, Trophy, XCircle } from 'lucide-react';
import React from 'react';

const QuizResult = ({ result, hideStartNew = false, onStartNew }) => {
  // If no result yet, don't render anything
  if (!result) return null;

  return (
    <div className="mx-auto space-y-6">
      {/* Header - Big Congrats Vibes */}
      <h1 className="flex items-center gap-2 text-3xl gradient-title text-center justify-center">
        <Trophy className="h-8 w-8 text-yellow-400" />
        You Crushed It! 🚀
      </h1>

      <CardContent className="space-y-6">
        {/* --- Score Overview Section --- */}
        <div className="text-center space-y-2">
          {/* User's Score */}
          <h3 className="text-4xl font-bold text-primary">{result.quizScore.toFixed(1)}%</h3>
          {/* Progress bar to show score visually */}
          <Progress value={result.quizScore} className="w-full" />
          {/* Fun supportive message */}
          <p className="text-muted-foreground text-sm">Your brain's officially swole 🧠✨</p>
        </div>

        {/* --- Improvement Tip Section (only if available) --- */}
        {result.improvementTip && (
          <div className="bg-muted p-4 rounded-lg shadow">
            <p className="font-semibold">💡 Pro Tip:</p>
            <p className="text-muted-foreground">{result.improvementTip}</p>
          </div>
        )}

        {/* --- Detailed Question Review Section --- */}
        <div className="space-y-4">
          <h3 className="text-xl font-semibold">Quick Recap 🔍</h3>

          {/* Loop through each question the user attempted */}
          {result.questions.map((q, index) => (
            <div key={index} className="border rounded-lg p-4 space-y-2 bg-background shadow-sm">
              {/* Question with Correct/Incorrect Icon */}
              <div className="flex items-start justify-between gap-2">
                <p className="font-medium">{q.question}</p>
                {q.isCorrect ? (
                  <CheckCircle2 className="h-5 w-5 text-green-500 flex-shrink-0" />
                ) : (
                  <XCircle className="h-5 w-5 text-red-500 flex-shrink-0" />
                )}
              </div>

              {/* User's Answer + Correct Answer if wrong */}
              <div className="text-sm text-muted-foreground space-y-1">
                <p>Your Answer: {q.userAnswer}</p>
                {!q.isCorrect && <p>Correct Answer: {q.correctAnswer}</p>}
              </div>

              {/* Explanation section for each question */}
              <div className="text-sm bg-muted p-3 rounded-lg">
                <p className="font-medium">🧠 Why tho:</p>
                <p>{q.explanation}</p>
              </div>
            </div>
          ))}
        </div>
      </CardContent>

      {/* --- Start New Quiz Button --- */}
      {!hideStartNew && (
        <CardFooter>
          <Button onClick={onStartNew} className="w-full">
            🔁 Run It Again
          </Button>
        </CardFooter>
      )}
    </div>
  );
};

export default QuizResult;
