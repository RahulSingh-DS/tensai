"use client";

// Imports
import QuizResult from "./quiz-results";
import { useEffect, useState } from "react";
import { generateQuiz, saveQuizResult } from "@/actions/interview"; // API actions
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { BarLoader } from "react-spinners";
import { toast } from "sonner";
import useFetch from "@/hooks/use-fetch";
import { Loader2 } from "lucide-react";

const Quiz = () => {
  // Track quiz state
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [showExplanation, setShowExplanation] = useState(false);

  // Fetch quiz data
  const {
    loading: generatingQuiz,
    fn: generateQuizFn,
    data: quizData,
  } = useFetch(generateQuiz);

  // Save quiz result
  const {
    loading: savingResult,
    fn: saveQuizResultFn,
    data: resultData,
    setData: setResultData,
  } = useFetch(saveQuizResult);

  console.log(resultData); // For debugging - shows result after saving

  // Setup initial empty answers array when quiz loads
  useEffect(() => {
    if (quizData) {
      setAnswers(new Array(quizData.length).fill(null));
    }
  }, [quizData]);

  // Handle when a user selects an answer
  const handleAnswer = (answer) => {
    const newAnswers = [...answers];
    newAnswers[currentQuestion] = answer;
    setAnswers(newAnswers);
  };

  // Move to next question or finish
  const handleNext = () => {
    if (currentQuestion < quizData.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setShowExplanation(false); // Hide explanation when moving to next question
    } else {
      finishQuiz();
    }
  };

  // Calculate score percentage
  const calculateScore = () => {
    let correct = 0;
    answers.forEach((answer, index) => {
      if (answer === quizData[index].correctAnswer) {  // Ensure correctAnswer is used
        correct++;
      }
    });
    return (correct / quizData.length) * 100;
  };

  // Handle quiz submission
  const finishQuiz = async () => {
    const score = calculateScore();

    // Ensure QuizData is valid
    if (!Array.isArray(quizData) || quizData.length === 0) {
      toast.error("Error: No Quiz Data Found.");
      return;
    }

    // ⚡ Map quizData properly before sending (important fix)
    const questions = quizData.map((q, index) => ({
      question: q.question,
      correctAnswer: q.correctAnswer, // mapped correctly
      explanation: q.explanation,
      isCorrect: answers[index] === q.correctAnswer, // Correct answer comparison
    }));

    try {
      await saveQuizResultFn({ questions, answers, score });
      toast.success("Quiz Completed! 🎉 You crushed it!");
    } catch (error) {
      toast.error(error.message || "Failed to save quiz results 💔");
    }
  };

  // Restart the quiz
  const startNewQuiz = () => {
    setCurrentQuestion(0);
    setAnswers([]);
    setShowExplanation(false);
    generateQuizFn(); // Fetch new questions
    setResultData(null); // Clear old result
  };

  // 🌀 Show loader while quiz is generating
  if (generatingQuiz) {
    return <BarLoader className="mt-4" width="100%" color="gray" />;
  }

  // 🎯 Show Results if quiz is completed
  if (resultData) {
    return (
      <div className="mx-2">
        <QuizResult result={resultData} onStartNew={startNewQuiz} />
      </div>
    );
  }

  // 🔥 Initial screen: ready to start?
  if (!quizData) {
    return (
      <Card className="mx-2">
        <CardHeader>
          <CardTitle>Ready to flex your brain? 🧠✨</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">
            10 spicy questions coming your way based on your vibe.
            No pressure, just pure brain gains. 🚀
          </p>
        </CardContent>
        <CardFooter>
          <Button className="w-full" onClick={generateQuizFn}>
            Let's Goooo! 🚀
          </Button>
        </CardFooter>
      </Card>
    );
  }

  // Main Quiz screen
  const question = quizData[currentQuestion];

  return (
    <Card className="mx-2">
      <CardHeader>
        <CardTitle>
          Question {currentQuestion + 1} of {quizData.length}
        </CardTitle>
      </CardHeader>

      <CardContent className="space-y-4">
        {/* Question */}
        <p className="text-lg font-medium">{question.question}</p>

        {/* Options */}
        <RadioGroup
          className="space-y-2"
          onValueChange={handleAnswer}
          value={answers[currentQuestion]}
        >
          {question.options.map((option, index) => (
            <div key={index} className="flex items-center space-x-2">
              <RadioGroupItem value={option} id={`option-${index}`} />
              <Label htmlFor={`option-${index}`}>{option}</Label>
            </div>
          ))}
        </RadioGroup>

        {/* Explanation */}
        {showExplanation && (
          <div className="mt-4 p-4 bg-muted rounded-lg">
            <p className="font-medium">Why tho? 🤔</p>
            <p className="text-muted-foreground">{question.explanation}</p>
          </div>
        )}
      </CardContent>

      <CardFooter className="flex gap-2">
        {/* Show Explanation Button */}
        {!showExplanation && (
          <Button
            onClick={() => setShowExplanation(true)}
            variant="outline"
            disabled={!answers[currentQuestion]}
          >
            Show Explanation 👀
          </Button>
        )}

        {/* Next or Finish Button */}
        <Button
          onClick={handleNext}
          className="ml-auto"
          disabled={!answers[currentQuestion] || savingResult}
        >
          {savingResult && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
          {currentQuestion < quizData.length - 1 ? "Next ➡️" : "Finish 🎯"}
        </Button>
      </CardFooter>
    </Card>
  );
};

export default Quiz;
