"use client";

// 🎨 Imports
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { format } from 'date-fns';
import React, { useEffect, useState } from 'react';
import { CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis, Line as ReLine } from 'recharts';

// 📈 PerformanceChart Component
const PerformanceChart = ({ assessments }) => {
  const [chartData, setChartData] = useState([]);

  // 📦 Format data for chart on load
  useEffect(() => {
    if (assessments?.length) {
      const formatted = assessments.map((assessment) => ({
        date: format(new Date(assessment.createdAt), "MMM dd"),
        score: assessment.quizScore,
      }));
      setChartData(formatted);
    }
  }, [assessments]);

  return (
    <Card className="mt-6">
      {/* 🏆 Header */}
      <CardHeader>
        <CardTitle className="gradient-title text-3xl md:text-4xl">
          Your Glow-Up 📈✨
        </CardTitle>
        <CardDescription>
          Watch how you’ve been leveling up your quiz game! 🚀
        </CardDescription>
      </CardHeader>

      {/* 📊 Chart Section */}
      <CardContent>
        {chartData.length === 0 ? (
          <div className="h-[300px] flex flex-col items-center justify-center text-muted-foreground">
            <p>No quiz data yet... 💤</p>
            <p className="text-sm">Start a quiz and flex your brain! 🧠</p>
          </div>
        ) : (
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={chartData}>
                {/* Grid lines */}
                <CartesianGrid strokeDasharray="3 3" />

                {/* X Axis - Date */}
                <XAxis dataKey="date" tick={{ fontSize: 12 }} />

                {/* Y Axis - Score */}
                <YAxis domain={[0, 100]} tick={{ fontSize: 12 }} />

                {/* Tooltip - Custom design */}
                <Tooltip
                  content={({ active, payload }) => {
                    if (active && payload?.length) {
                      return (
                        <div className="bg-background border rounded-lg p-2 shadow-md">
                          <p className="text-sm font-semibold">
                            🎯 Score: {payload[0].value}%
                          </p>
                          <p className="text-xs text-muted-foreground">
                            📅 {payload[0].payload.date}
                          </p>
                        </div>
                      );
                    }
                    return null;
                  }}
                />

                {/* Line */}
                <ReLine
                  type="monotone"
                  dataKey="score"
                  stroke="hsl(var(--primary))"
                  strokeWidth={3}
                  dot={{ r: 4 }}
                  activeDot={{ r: 6 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default PerformanceChart;
