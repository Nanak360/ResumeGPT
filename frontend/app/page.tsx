"use client";

import { useState, useRef } from "react";
import { Upload, FileText, Target, Brain, Sparkles } from "lucide-react";
import ResumeUploader from "@/components/ResumeUploader";
import RoleSelector from "@/components/RoleSelector";
import { useRouter } from "next/navigation";

export default function Home() {
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [jobRole, setJobRole] = useState("");
  const router = useRouter();

  const handleAnalysis = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!selectedFile || !jobRole) {
      alert("Please select a file and specify a job role");
      return;
    }

    setIsAnalyzing(true);

    try {
      const formData = new FormData();
      formData.append("file", selectedFile);
      formData.append("job_role", jobRole);

      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000"}/analyze`,
        {
          method: "POST",
          body: formData,
        }
      );

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.detail || "Analysis failed");
      }

      const result = await response.json();

      // Store result in localStorage for the results page
      localStorage.setItem("resumeAnalysis", JSON.stringify(result));

      // Navigate to results page
      router.push("/result");
    } catch (error) {
      console.error("Analysis error:", error);
      alert(
        `Failed to analyze resume: ${
          error instanceof Error ? error.message : "Unknown error"
        }`
      );
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <div className="min-h-screen py-8 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center mb-4">
            <Brain className="w-12 h-12 text-primary-600 mr-3" />
            <h1 className="text-4xl font-bold text-gray-900">ResumeGPT</h1>
          </div>
          <p className="text-xl text-gray-600 mb-2">
            Instant resume feedback tailored to your dream role using AI
          </p>
          <div className="flex items-center justify-center space-x-6 text-sm text-gray-500">
            <div className="flex items-center">
              <Upload className="w-4 h-4 mr-1" />
              Upload PDF
            </div>
            <div className="flex items-center">
              <Target className="w-4 h-4 mr-1" />
              Select Role
            </div>
            <div className="flex items-center">
              <Sparkles className="w-4 h-4 mr-1" />
              Get AI Feedback
            </div>
          </div>
        </div>

        {/* Main Content */}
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
              <RoleSelector onRoleSelect={setJobRole} selectedRole={jobRole} />

              <button
                type="submit"
                disabled={isAnalyzing || !selectedFile || !jobRole}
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
            </div>
          </form>
        </div>

        {/* Features */}
        <div className="mt-16 grid md:grid-cols-3 gap-8">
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
