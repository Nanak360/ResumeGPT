"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import {
  CheckCircle,
  AlertTriangle,
  Lightbulb,
  Target,
  TrendingUp,
  ArrowLeft,
  Download,
  Share2,
} from "lucide-react";
import FeedbackCard from "@/components/FeedbackCard";
import ScoreCard from "@/components/ScoreCard";
import { cn } from "@/lib/utils";

interface AnalysisResult {
  strengths: string[];
  weaknesses: string[];
  suggestions: string[];
  missing_skills: string[];
  resume_score: number;
  score_breakdown?: {
    format_score: number;
    content_score: number;
    relevance_score: number;
    ats_score: number;
  };
  summary: string;
}

export default function ResultPage() {
  const [analysis, setAnalysis] = useState<AnalysisResult | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const storedAnalysis = localStorage.getItem("resumeAnalysis");
    if (storedAnalysis) {
      try {
        setAnalysis(JSON.parse(storedAnalysis));
      } catch (error) {
        console.error("Failed to parse analysis data:", error);
        router.push("/");
      }
    } else {
      router.push("/");
    }
    setLoading(false);
  }, [router]);

  // Defensive: fallback to 0 if missing
  const scoreBreakdown = analysis?.score_breakdown ?? {
    format_score: analysis?.resume_score ?? 0,
    content_score: analysis?.resume_score ?? 0,
    relevance_score: analysis?.resume_score ?? 0,
    ats_score: analysis?.resume_score ?? 0,
  };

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

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading your analysis...</p>
        </div>
      </div>
    );
  }

  if (!analysis) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-600 mb-4">No analysis data found</p>
          <button onClick={() => router.push("/")} className="btn-primary">
            Start New Analysis
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-6 px-2 sm:py-8 sm:px-4">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between mb-6 sm:mb-8">
          <button
            onClick={() => router.push("/")}
            className="flex items-center text-gray-600 hover:text-gray-900 transition-colors"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Upload
          </button>

          <div className="flex space-x-2">
            <button className="btn-secondary flex items-center">
              <Share2 className="w-4 h-4 mr-2" />
              Share
            </button>
            <button className="btn-primary flex items-center">
              <Download className="w-4 h-4 mr-2" />
              Download Report
            </button>
          </div>
        </div>

        {/* Score Overview */}
        <div className="mb-6 sm:mb-8">
          <ScoreCard
            analysis={{ ...analysis, score_breakdown: scoreBreakdown }}
          />
        </div>

        {/* Summary */}
        {analysis.summary && (
          <div className="card mb-6 sm:mb-8">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">
              Summary
            </h2>
            <p className="text-gray-700 leading-relaxed">{analysis.summary}</p>
          </div>
        )}

        {/* Main Analysis Grid */}
        <div className="grid gap-6 sm:gap-8 mb-6 sm:mb-8 grid-cols-1 lg:grid-cols-2">
          {/* Strengths */}
          <FeedbackCard
            title="✅ Strengths"
            items={analysis.strengths}
            icon={CheckCircle}
            color="success"
          />

          {/* Weaknesses */}
          <FeedbackCard
            title="⚠️ Areas for Improvement"
            items={analysis.weaknesses}
            icon={AlertTriangle}
            color="warning"
          />
        </div>

        {/* Suggestions and Missing Skills */}
        <div className="grid gap-6 sm:gap-8 mb-6 sm:mb-8 grid-cols-1 lg:grid-cols-2">
          {/* Suggestions */}
          <FeedbackCard
            title="💡 Actionable Suggestions"
            items={analysis.suggestions}
            icon={Lightbulb}
            color="primary"
          />

          {/* Missing Skills */}
          <FeedbackCard
            title="🎯 Missing Skills for Target Role"
            items={analysis.missing_skills}
            icon={Target}
            color="warning"
          />
        </div>

        {/* Score Breakdown */}
        <div className="card">
          <h2 className="text-xl font-semibold text-gray-900 mb-4 sm:mb-6">
            Detailed Score Breakdown
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="text-center p-4 rounded-lg bg-gray-50">
              <div
                className={cn(
                  "w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3",
                  getScoreBgColor(scoreBreakdown.format_score)
                )}
              >
                <span
                  className={cn(
                    "text-lg font-bold",
                    getScoreColor(scoreBreakdown.format_score)
                  )}
                >
                  {scoreBreakdown.format_score}
                </span>
              </div>
              <h3 className="font-medium text-gray-900 mb-1">
                Format & Structure
              </h3>
              <p className="text-sm text-gray-600">Layout and organization</p>
            </div>

            <div className="text-center p-4 rounded-lg bg-gray-50">
              <div
                className={cn(
                  "w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3",
                  getScoreBgColor(scoreBreakdown.content_score)
                )}
              >
                <span
                  className={cn(
                    "text-lg font-bold",
                    getScoreColor(scoreBreakdown.content_score)
                  )}
                >
                  {scoreBreakdown.content_score}
                </span>
              </div>
              <h3 className="font-medium text-gray-900 mb-1">
                Content Quality
              </h3>
              <p className="text-sm text-gray-600">Achievements and impact</p>
            </div>

            <div className="text-center p-4 rounded-lg bg-gray-50">
              <div
                className={cn(
                  "w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3",
                  getScoreBgColor(scoreBreakdown.relevance_score)
                )}
              >
                <span
                  className={cn(
                    "text-lg font-bold",
                    getScoreColor(scoreBreakdown.relevance_score)
                  )}
                >
                  {scoreBreakdown.relevance_score}
                </span>
              </div>
              <h3 className="font-medium text-gray-900 mb-1">Role Relevance</h3>
              <p className="text-sm text-gray-600">Fit for target position</p>
            </div>

            <div className="text-center p-4 rounded-lg bg-gray-50">
              <div
                className={cn(
                  "w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3",
                  getScoreBgColor(scoreBreakdown.ats_score)
                )}
              >
                <span
                  className={cn(
                    "text-lg font-bold",
                    getScoreColor(scoreBreakdown.ats_score)
                  )}
                >
                  {scoreBreakdown.ats_score}
                </span>
              </div>
              <h3 className="font-medium text-gray-900 mb-1">
                ATS Compatibility
              </h3>
              <p className="text-sm text-gray-600">System parsing success</p>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="mt-6 sm:mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
          <button
            onClick={() => router.push("/")}
            className="btn-primary w-full sm:w-auto"
          >
            Analyze Another Resume
          </button>
          <button className="btn-secondary w-full sm:w-auto">
            Save Analysis
          </button>
        </div>
      </div>
    </div>
  );
}
