'use client';

import { useState } from 'react';
import Upload from '@/components/Upload';
import Results from '@/components/Results';
import { Loader2, Sparkles, Zap } from 'lucide-react';

export default function Home() {
  const [file, setFile] = useState<File | null>(null);
  const [analysisResult, setAnalysisResult] = useState<any | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [showResetConfirmation, setShowResetConfirmation] = useState(false);

  const handleFileSelect = (selectedFile: File | null) => {
    setFile(selectedFile);
    setAnalysisResult(null);
    setError(null);
  };

  const handleAnalyze = async () => {
    if (!file) return;

    setLoading(true);
    setError(null);

    const formData = new FormData();
    formData.append('file', file);

    try {
      const response = await fetch('/api/analyze-portfolio', {
        method: 'POST',
        body: formData,
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to analyze portfolio');
      }

      setAnalysisResult(data);
    } catch (err: any) {
      setError(err.message || 'Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  const handleResetRequest = () => {
    setShowResetConfirmation(true);
  };

  const confirmReset = () => {
    setFile(null);
    setAnalysisResult(null);
    setShowResetConfirmation(false);
  };

  const cancelReset = () => {
    setShowResetConfirmation(false);
  };

  return (
    <main className="min-h-screen relative overflow-hidden">
      {/* Gradient Mesh Background */}
      <div className="fixed inset-0 gradient-mesh pointer-events-none" />

      {/* Content */}
      <div className="relative z-10 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          {/* Hero Section */}
          <div className="text-center mb-16 animate-fade-in-up">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card mb-6">
              <Sparkles className="w-4 h-4 text-purple-400" />
              <span className="text-sm font-medium text-purple-300">AI-Powered Business Analysis</span>
            </div>

            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-purple-400 via-pink-400 to-purple-400">
              Portfolio Business Analyzer
            </h1>

            <p className="text-xl text-slate-300 max-w-3xl mx-auto leading-relaxed">
              Upload your design portfolio and get instant AI-powered insights on{' '}
              <span className="text-purple-400 font-semibold">business viability</span>,{' '}
              <span className="text-pink-400 font-semibold">revenue mechanics</span>, and{' '}
              <span className="text-indigo-400 font-semibold">missing components</span>.
            </p>
          </div>

          {/* Upload Section */}
          <div className="glass-card rounded-3xl p-8 sm:p-10 mb-12 shadow-2xl backdrop-blur-xl border border-white/10 animate-scale-up">
            <Upload
              currentFile={file}
              onFileSelect={handleFileSelect}
              isAnalyzing={loading}
              onClearRequest={handleResetRequest}
            />

            {file && !analysisResult && (
              <div className="mt-10 flex justify-center animate-fade-in-up">
                <button
                  onClick={handleAnalyze}
                  disabled={loading}
                  className="group relative px-10 py-4 rounded-full font-semibold text-white text-lg shadow-glow-primary hover:shadow-glow-accent transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed overflow-hidden"
                >
                  {/* Gradient Background */}
                  <div className="absolute inset-0 gradient-primary group-hover:gradient-accent transition-all duration-300" />

                  {/* Content */}
                  <span className="relative flex items-center gap-3">
                    {loading ? (
                      <>
                        <Loader2 className="w-5 h-5 animate-spin" />
                        Analyzing with AI...
                      </>
                    ) : (
                      <>
                        <Zap className="w-5 h-5" />
                        Analyze Portfolio
                      </>
                    )}
                  </span>
                </button>
              </div>
            )}

            {error && (
              <div className="mt-8 p-5 bg-red-500/10 border border-red-500/30 rounded-2xl text-red-400 text-center backdrop-blur-sm animate-fade-in">
                <p className="font-medium">{error}</p>
              </div>
            )}
          </div>

          {/* Results Section */}
          {analysisResult && (
            <div className="animate-fade-in-up">
              <div className="text-center mb-10">
                <h2 className="text-4xl font-bold mb-3 bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-pink-400">
                  Business Component Breakdown
                </h2>
                <p className="text-slate-400">AI-generated insights for your portfolio</p>
              </div>

              <Results data={analysisResult} />

              <div className="mt-12 text-center">
                <button
                  onClick={handleResetRequest}
                  className="group inline-flex items-center gap-2 px-8 py-3 rounded-full glass-card hover:bg-white/10 transition-all duration-300 text-purple-300 hover:text-purple-200 font-medium"
                >
                  <Sparkles className="w-4 h-4 group-hover:rotate-12 transition-transform" />
                  Analyze another project
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Confirmation Modal */}
      {showResetConfirmation && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-fade-in">
          <div className="glass-card rounded-2xl shadow-2xl max-w-md w-full p-8 animate-scale-up border-2 border-white/20">
            <div className="mb-6">
              <div className="w-14 h-14 rounded-full gradient-primary flex items-center justify-center mb-4">
                <Sparkles className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-2">Analyze New Project?</h3>
              <p className="text-slate-300 leading-relaxed">
                This will remove the current analysis and reset the application. Are you sure you want to proceed?
              </p>
            </div>

            <div className="flex gap-3">
              <button
                onClick={cancelReset}
                className="flex-1 px-6 py-3 text-slate-300 font-medium hover:bg-white/5 rounded-xl transition-all duration-200 border border-white/10"
              >
                Cancel
              </button>
              <button
                onClick={confirmReset}
                className="flex-1 px-6 py-3 gradient-primary text-white font-medium rounded-xl shadow-glow-primary hover:shadow-glow-accent transition-all duration-300"
              >
                Confirm
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
