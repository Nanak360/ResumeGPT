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
  FileText,
  BarChart3,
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
const getScoreMessage = (score: number) => {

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
    if (score >= 80) return "text-emerald-600 bg-emerald-100";
    if (score >= 60) return "text-amber-600 bg-amber-100";
    return "text-red-600 bg-red-100";
  };
  const getScoreColorGradient = (score: number) => {
    if (score >= 80) return "from-emerald-400 to-emerald-600";
    if (score >= 60) return "from-amber-400 to-amber-600";
    return "from-red-400 to-red-600";
  };

  const getScoreBgColor = (score: number) => {
    if (score >= 80) return "bg-emerald-50 border-emerald-200";
    if (score >= 60) return "bg-amber-50 border-amber-200";
    return "bg-red-50 border-red-200";
  };

  const getGradeInfo = (score: number) => {
    if (score >= 90) return { grade: "A+", label: "Outstanding" };
    if (score >= 85) return { grade: "A", label: "Excellent" };
    if (score >= 80) return { grade: "A-", label: "Very Good" };
    if (score >= 75) return { grade: "B+", label: "Good" };
    if (score >= 70) return { grade: "B", label: "Above Average" };
    if (score >= 65) return { grade: "B-", label: "Fair" };
    if (score >= 60) return { grade: "C+", label: "Below Average" };
    return { grade: "C", label: "Needs Improvement" };
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-slate-600 font-medium">Analyzing your resume...</p>
        </div>
      </div>
    );
  }

  if (!analysis) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 flex items-center justify-center">
        <div className="text-center">
          <FileText className="w-16 h-16 text-slate-400 mx-auto mb-4" />
          <p className="text-slate-600 mb-6 font-medium">
            No analysis data found
          </p>
          <button
            onClick={() => router.push("/")}
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-medium transition-colors"
          >
            Start New Analysis
          </button>
        </div>
      </div>
    );
  }

  const gradeInfo = getGradeInfo(analysis.resume_score);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-8">
          <button
            onClick={() => router.push("/")}
            className="flex items-center text-slate-600 hover:text-slate-900 transition-colors mb-4 sm:mb-0 group"
          >
            <ArrowLeft className="w-4 h-4 mr-2 group-hover:-translate-x-1 transition-transform" />
            Back to Upload
          </button>

          <div className="flex space-x-3">
            <button className="flex items-center px-4 py-2 border border-slate-300 text-slate-700 rounded-lg hover:bg-white hover:shadow-sm transition-all">
              <Share2 className="w-4 h-4 mr-2" />
              Share
            </button>
            <button className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors shadow-sm">
              <Download className="w-4 h-4 mr-2" />
              Download Report
            </button>
          </div>
        </div>

        {/* Main Score Card */}
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-8 mb-8">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
            <div className="flex items-center space-x-6 mb-6 lg:mb-0">
              <div className="relative">
                <div
                  className={cn(
                    "w-24 h-24 rounded-full flex items-center justify-center shadow-lg bg-gradient-to-br",
                    getScoreColorGradient(analysis.resume_score)
                  )}
                >
                  <span className="text-3xl font-bold text-white">
                    {analysis.resume_score}
                  </span>
                </div>
                <div className="absolute -bottom-2 -right-2 rounded-full px-2 py-1 shadow-md border border-white/30 bg-white/20 backdrop-blur-md">
                  <span className="text-xs font-semibold text-slate-600">
                    /100
                  </span>
                </div>
              </div>
              <div>
                <div className="flex items-center space-x-2 mb-1">
                  <h1 className="text-2xl font-bold text-slate-900">
                    Grade: {gradeInfo.grade}
                  </h1>
                  <span
                    className={cn(
                      "px-3 py-1 text-sm font-medium rounded-full",
                      getScoreColor(analysis.resume_score)
                    )}
                  >
                    {gradeInfo.label}
                  </span>
                </div>
                <p className="text-slate-600">
                  {getScoreMessage(analysis.resume_score)}
                </p>
              </div>
            </div>

            {/* Score Breakdown Compact */}
            <div className="grid grid-cols-2 gap-4">
              <div className="text-center">
                <div className="text-2xl font-bold text-amber-600">
                  {scoreBreakdown.format_score}/25
                </div>
                <div className="text-sm text-slate-600">Format</div>
                <div className="w-full bg-slate-200 rounded-full h-2 mt-1">
                  <div
                    className="bg-amber-500 h-2 rounded-full"
                    style={{
                      width: `${(scoreBreakdown.format_score / 25) * 100}%`,
                    }}
                  ></div>
                </div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-emerald-600">
                  {scoreBreakdown.content_score}/30
                </div>
                <div className="text-sm text-slate-600">Content</div>
                <div className="w-full bg-slate-200 rounded-full h-2 mt-1">
                  <div
                    className="bg-emerald-500 h-2 rounded-full"
                    style={{
                      width: `${(scoreBreakdown.content_score / 30) * 100}%`,
                    }}
                  ></div>
                </div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-emerald-600">
                  {scoreBreakdown.relevance_score}/25
                </div>
                <div className="text-sm text-slate-600">Relevance</div>
                <div className="w-full bg-slate-200 rounded-full h-2 mt-1">
                  <div
                    className="bg-emerald-500 h-2 rounded-full"
                    style={{
                      width: `${(scoreBreakdown.relevance_score / 25) * 100}%`,
                    }}
                  ></div>
                </div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-emerald-600">
                  {scoreBreakdown.ats_score}/20
                </div>
                <div className="text-sm text-slate-600">ATS</div>
                <div className="w-full bg-slate-200 rounded-full h-2 mt-1">
                  <div
                    className="bg-emerald-500 h-2 rounded-full"
                    style={{
                      width: `${(scoreBreakdown.ats_score / 20) * 100}%`,
                    }}
                  ></div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Summary */}
        {analysis.summary && (
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 mb-8">
            <h2 className="text-xl font-semibold text-slate-900 mb-4 flex items-center">
              <BarChart3 className="w-5 h-5 mr-2 text-blue-600" />
              Summary
            </h2>
            <p className="text-slate-700 leading-relaxed">{analysis.summary}</p>
          </div>
        )}

        {/* Analysis Grid */}
        <div className="grid gap-6 mb-8 grid-cols-1 lg:grid-cols-2">
          {/* Strengths */}
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
            <div className="flex items-center mb-4">
              <div className="w-10 h-10 bg-emerald-100 rounded-lg flex items-center justify-center mr-3">
                <CheckCircle className="w-5 h-5 text-emerald-600" />
              </div>
              <h3 className="text-lg font-semibold text-slate-900">
                Strengths
              </h3>
            </div>
            <div className="space-y-3">
              {analysis.strengths.map((strength, index) => (
                <div key={index} className="flex items-start">
                  <div className="w-2 h-2 bg-emerald-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                  <p className="text-slate-700">{strength}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Areas for Improvement */}
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
            <div className="flex items-center mb-4">
              <div className="w-10 h-10 bg-amber-100 rounded-lg flex items-center justify-center mr-3">
                <AlertTriangle className="w-5 h-5 text-amber-600" />
              </div>
              <h3 className="text-lg font-semibold text-slate-900">
                Areas for Improvement
              </h3>
            </div>
            <div className="space-y-3">
              {analysis.weaknesses.map((weakness, index) => (
                <div key={index} className="flex items-start">
                  <div className="w-2 h-2 bg-amber-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                  <p className="text-slate-700">{weakness}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Actionable Suggestions */}
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
            <div className="flex items-center mb-4">
              <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center mr-3">
                <Lightbulb className="w-5 h-5 text-blue-600" />
              </div>
              <h3 className="text-lg font-semibold text-slate-900">
                Actionable Suggestions
              </h3>
            </div>
            <div className="space-y-3">
              {analysis.suggestions.map((suggestion, index) => (
                <div key={index} className="flex items-start">
                  <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                  <p className="text-slate-700">{suggestion}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Missing Skills */}
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
            <div className="flex items-center mb-4">
              <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center mr-3">
                <Target className="w-5 h-5 text-orange-600" />
              </div>
              <h3 className="text-lg font-semibold text-slate-900">
                Missing Skills for Target Role
              </h3>
            </div>
            <div className="space-y-3">
              {analysis.missing_skills.map((skill, index) => (
                <div key={index} className="flex items-start">
                  <div className="w-2 h-2 bg-orange-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                  <p className="text-slate-700">{skill}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Detailed Score Breakdown */}
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 mb-8">
          <h2 className="text-xl font-semibold text-slate-900 mb-6">
            Detailed Score Breakdown
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div
              className={cn(
                "text-center p-6 rounded-xl border-2",
                getScoreBgColor(scoreBreakdown.format_score)
              )}
            >
              <div className="text-3xl font-bold text-slate-900 mb-2">
                {scoreBreakdown.format_score}
              </div>
              <h3 className="font-semibold text-slate-900 mb-1">
                Format & Structure
              </h3>
              <p className="text-sm text-slate-600">Layout and organization</p>
            </div>

            <div
              className={cn(
                "text-center p-6 rounded-xl border-2",
                getScoreBgColor(scoreBreakdown.content_score)
              )}
            >
              <div className="text-3xl font-bold text-slate-900 mb-2">
                {scoreBreakdown.content_score}
              </div>
              <h3 className="font-semibold text-slate-900 mb-1">
                Content Quality
              </h3>
              <p className="text-sm text-slate-600">Achievements and impact</p>
            </div>

            <div
              className={cn(
                "text-center p-6 rounded-xl border-2",
                getScoreBgColor(scoreBreakdown.relevance_score)
              )}
            >
              <div className="text-3xl font-bold text-slate-900 mb-2">
                {scoreBreakdown.relevance_score}
              </div>
              <h3 className="font-semibold text-slate-900 mb-1">
                Role Relevance
              </h3>
              <p className="text-sm text-slate-600">Fit for target position</p>
            </div>

            <div
              className={cn(
                "text-center p-6 rounded-xl border-2",
                getScoreBgColor(scoreBreakdown.ats_score)
              )}
            >
              <div className="text-3xl font-bold text-slate-900 mb-2">
                {scoreBreakdown.ats_score}
              </div>
              <h3 className="font-semibold text-slate-900 mb-1">
                ATS Compatibility
              </h3>
              <p className="text-sm text-slate-600">System parsing success</p>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <button
            onClick={() => router.push("/")}
            className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-medium transition-colors shadow-sm w-full sm:w-auto"
          >
            Analyze Another Resume
          </button>
          <button className="border border-slate-300 text-slate-700 px-8 py-3 rounded-lg font-medium hover:bg-white hover:shadow-sm transition-all w-full sm:w-auto">
            Save Analysis
          </button>
        </div>
      </div>
    </div>
  );
}
