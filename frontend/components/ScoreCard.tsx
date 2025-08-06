"use client";
import { useEffect, useState } from "react";
import { TrendingUp, Target, CheckCircle } from "lucide-react";
import { cn } from "@/lib/utils";

interface AnalysisResult {
  resume_score: number;
  score_breakdown: {
    format_score: number;
    content_score: number;
    relevance_score: number;
    ats_score: number;
  };
}

interface ScoreCardProps {
  analysis: AnalysisResult;
}

export default function ScoreCard({ analysis }: ScoreCardProps) {
  const [score, setScore] = useState(0);
  useEffect(() => {
    if (analysis && analysis.resume_score) {
      setScore(analysis.resume_score);
    }
  }, [analysis]);
  const getScoreColor = (score: number) => {
    if (score >= 80) return "text-success-600";
    if (score >= 60) return "text-warning-600";
    return "text-red-600";
  };

  const getScoreBgColor = (score: number) => {
    if (score >= 80) return "bg-success-100";
    if (score >= 60) return "bg-warning-100";
    return "bg-red-100";
  };

  const getScoreMessage = (score: number) => {
    console.log("Score:", score);

    if (score >= 90)
      return "Excellent! Your resume is well-optimized for this role.";
    if (score >= 80)
      return "Great job! Your resume is strong with room for minor improvements.";
    if (score >= 70)
      return "Good foundation! Focus on the suggested improvements to boost your score.";
    if (score >= 60)
      return "Fair score. Implement the recommendations to significantly improve your resume.";
    return "Your resume needs significant improvements. Follow all suggestions to enhance your chances.";
  };

  const getScoreGrade = (score: number) => {
    if (score >= 90) return "A+";
    if (score >= 85) return "A";
    if (score >= 80) return "A-";
    if (score >= 75) return "B+";
    if (score >= 70) return "B";
    if (score >= 65) return "B-";
    if (score >= 60) return "C+";
    if (score >= 55) return "C";
    if (score >= 50) return "C-";
    return "D";
  };

  return (
    <div className="card">
      <div className="flex flex-col lg:flex-row items-center justify-between">
        {/* Main Score */}
        <div className="text-center lg:text-left mb-6 lg:mb-0">
          <div className="flex flex-col lg:flex-row items-center justify-center lg:justify-start mb-4  gap-4">
            <div
              className={cn(
                "w-24 h-24 rounded-full flex items-center justify-center",
                getScoreBgColor(score)
              )}
            >
              <div className="text-center">
                <div className={cn("text-3xl font-bold", getScoreColor(score))}>
                  {score}
                </div>
                <div
                  className={cn("text-sm font-medium", getScoreColor(score))}
                >
                  /100
                </div>
              </div>
            </div>
            <div>
              <div className="text-2xl font-bold text-gray-900 mb-1">
                Grade: {getScoreGrade(score)}
              </div>
              <p className="text-gray-600 max-w-md">{getScoreMessage(score)}</p>
            </div>
          </div>
        </div>

        {/* Score Breakdown */}
        <div className="grid grid-cols-2 gap-4">
          <div className="text-center p-3 bg-gray-50 rounded-lg">
            <div className="flex items-center justify-center mb-2">
              <CheckCircle className="w-4 h-4 text-success-600 mr-1" />
              <span className="text-sm font-medium text-gray-700">Format</span>
            </div>
            <div
              className={cn(
                "text-lg font-bold",
                getScoreColor(analysis.score_breakdown.format_score)
              )}
            >
              {analysis.score_breakdown.format_score}
            </div>
          </div>

          <div className="text-center p-3 bg-gray-50 rounded-lg">
            <div className="flex items-center justify-center mb-2">
              <TrendingUp className="w-4 h-4 text-primary-600 mr-1" />
              <span className="text-sm font-medium text-gray-700">Content</span>
            </div>
            <div
              className={cn(
                "text-lg font-bold",
                getScoreColor(analysis.score_breakdown.content_score)
              )}
            >
              {analysis.score_breakdown.content_score}
            </div>
          </div>

          <div className="text-center p-3 bg-gray-50 rounded-lg">
            <div className="flex items-center justify-center mb-2">
              <Target className="w-4 h-4 text-warning-600 mr-1" />
              <span className="text-sm font-medium text-gray-700">
                Relevance
              </span>
            </div>
            <div
              className={cn(
                "text-lg font-bold",
                getScoreColor(analysis.score_breakdown.relevance_score)
              )}
            >
              {analysis.score_breakdown.relevance_score}
            </div>
          </div>

          <div className="text-center p-3 bg-gray-50 rounded-lg">
            <div className="flex items-center justify-center mb-2">
              <CheckCircle className="w-4 h-4 text-blue-600 mr-1" />
              <span className="text-sm font-medium text-gray-700">ATS</span>
            </div>
            <div
              className={cn(
                "text-lg font-bold",
                getScoreColor(analysis.score_breakdown.ats_score)
              )}
            >
              {analysis.score_breakdown.ats_score}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
