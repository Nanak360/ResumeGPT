"use client";

import { useState, useEffect } from "react";
import { Upload, FileText, Target, Brain, Sparkles } from "lucide-react";
import ResumeUploader from "@/components/ResumeUploader";
import { useRouter } from "next/navigation";
import TextInput from "@/components/TextInput";

export default function Home() {
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [jobDesc, setJobDesc] = useState("");
  const [errorMsg, setErrorMsg] = useState<string>("");
  const router = useRouter();
  const [progress, setProgress] = useState(0);
  const handleAnalysis = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");

    if (!selectedFile) {
      setErrorMsg("Please select a PDF resume file.");
      return;
    }
    if (!jobDesc || jobDesc.length < 100) {
      setErrorMsg(
        "Please enter a job description with at least 100 characters."
      );
      return;
    }

    setIsAnalyzing(true);

    try {
      setProgress(0);
      const formData = new FormData();
      formData.append("file", selectedFile);
      formData.append("job_desc", jobDesc);

      let progressInterval = setInterval(() => {
        setProgress((prev) => (prev < 99 ? prev + 1 : prev));
      }, 100);

      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000"}/analyze`,
        {
          method: "POST",
          body: formData,
        }
      );

      clearInterval(progressInterval);
      setProgress(100);

      if (!response.ok) {
        let errorDetail = "Analysis failed. Please try again later.";
        try {
          const errorData = await response.json();
          errorDetail = errorData.detail || errorDetail;
        } catch {}
        setErrorMsg(errorDetail);
        return;
      }

      const result = await response.json();
      result.resume_score =
        result.score_breakdown.format_score +
        result.score_breakdown.content_score +
        result.score_breakdown.relevance_score +
        result.score_breakdown.ats_score;
      localStorage.setItem("resumeAnalysis", JSON.stringify(result));
      router.push("/result");
    } catch (error) {
      console.error("Analysis error:", error);
      setErrorMsg(
        `Failed to analyze resume: ${
          error instanceof Error ? error.message : "Unknown error"
        }`
      );
    } finally {
      setIsAnalyzing(false);
    }
  };

  useEffect(() => {
    if (errorMsg && jobDesc.length >= 100 && selectedFile) {
      setErrorMsg("");
    }
  }, [jobDesc, selectedFile]);

  return (
    <div className="min-h-screen py-8 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <div className="flex flex-col items-center justify-center mb-4 sm:flex-row">
            <Brain className="w-12 h-12 text-primary-600 mr-3" />
            <h1 className="text-4xl font-bold text-gray-900">ResumeGPT</h1>
          </div>
          <p className="text-xl text-gray-600 mb-2">
            Instant resume feedback tailored to your dream role using AI
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-6 text-sm text-gray-500">
            <div className="flex items-center">
              <Upload className="w-4 h-4 mr-1" />
              Upload PDF
            </div>
            <div className="flex items-center">
              <Target className="w-4 h-4 mr-1" />
              Paste Job Description
            </div>
            <div className="flex items-center">
              <Sparkles className="w-4 h-4 mr-1" />
              Get AI Feedback
            </div>
          </div>
        </div>

        <div className="card max-w-2xl mx-auto">
          <div className="text-center mb-8">
            <h2 className="text-2xl font-semibold text-gray-900 mb-2">
              Upload Your Resume
            </h2>
            <p className="text-gray-600">
              Get personalized feedback and suggestions to improve your resume
              for your target role
            </p>
          </div>

          <form onSubmit={handleAnalysis}>
            <div className="space-y-6">
              <ResumeUploader
                onFileSelect={setSelectedFile}
                selectedFile={selectedFile}
              />
              <TextInput
                label="Target Job Description *"
                helperInfo="Paste your target job role description here"
                setJobDesc={setJobDesc}
              />
              {errorMsg && (
                <div className="w-full text-center text-sm text-red-500 mb-2">
                  {errorMsg}
                </div>
              )}
              <button
                type="submit"
                disabled={
                  isAnalyzing ||
                  !selectedFile ||
                  !jobDesc ||
                  jobDesc.length < 100
                }
                className="w-full btn-primary disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
              >
                {isAnalyzing ? (
                  <>
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                    Analyzing Resume...
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4 mr-2" />
                    Analyze Resume
                  </>
                )}
              </button>
              {progress > 0 && (
                <div className="flex items-center w-full mb-2">
                  <span
                    className={`text-xs font-semibold px-2 py-0.5 rounded mr-2 ${
                      progress < 100
                        ? "bg-primary-700/80 text-white shadow"
                        : "bg-success-600 text-white shadow"
                    } transition-all duration-300`}
                    style={{ minWidth: "48px", textAlign: "center" }}
                  >
                    {progress < 100 ? `${progress}%` : "✓ Done!"}
                  </span>
                  <div className="flex-1 h-2 bg-gray-200 rounded-full overflow-hidden relative">
                    <div
                      className="absolute left-0 top-0 h-full rounded-full bg-gradient-to-r from-primary-500 via-primary-400 to-primary-600 shadow-lg animate-pulse"
                      style={{
                        width: `${progress}%`,
                        transition: "width 0.4s cubic-bezier(0.4,0,0.2,1)",
                      }}
                    ></div>
                  </div>
                </div>
              )}
            </div>
          </form>
        </div>

        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8 gap-y-10">
          <div className="text-center">
            <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center mx-auto mb-4">
              <FileText className="w-6 h-6 text-primary-600" />
            </div>
            <h3 className="font-semibold text-gray-900 mb-2">PDF Upload</h3>
            <p className="text-gray-600 text-sm">
              Simply drag and drop your PDF resume or use the file picker
            </p>
          </div>

          <div className="text-center">
            <div className="w-12 h-12 bg-success-100 rounded-lg flex items-center justify-center mx-auto mb-4">
              <Target className="w-6 h-6 text-success-600" />
            </div>
            <h3 className="font-semibold text-gray-900 mb-2">
              Role-Based Analysis
            </h3>
            <p className="text-gray-600 text-sm">
              Specify your target role for personalized feedback and suggestions
            </p>
          </div>

          <div className="text-center">
            <div className="w-12 h-12 bg-warning-100 rounded-lg flex items-center justify-center mx-auto mb-4">
              <Brain className="w-6 h-6 text-warning-600" />
            </div>
            <h3 className="font-semibold text-gray-900 mb-2">
              AI-Powered Insights
            </h3>
            <p className="text-gray-600 text-sm">
              Get detailed analysis with strengths, weaknesses, and actionable
              suggestions
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
