'use client';

import { useState, useEffect } from 'react';
import { Github, Folder, Key, FileText, Loader2, Save, CheckCircle, AlertCircle } from 'lucide-react';

export default function Home() {
  const [url, setUrl] = useState('');
  const [savePath, setSavePath] = useState('');
  const [apiKey, setApiKey] = useState('');

  const [isLoading, setIsLoading] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [result, setResult] = useState<{ message: string; summary: string; suggestedFilename: string } | null>(null);
  const [savedFile, setSavedFile] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // Load saved settings
    const savedPath = localStorage.getItem('git-extractor-savepath');
    const savedKey = localStorage.getItem('git-extractor-apikey');
    if (savedPath) setSavePath(savedPath);
    if (savedKey) setApiKey(savedKey);
  }, []);

  const handleAnalyze = async () => {
    if (!url || !savePath || !apiKey) {
      setError('全ての項目を入力してください。');
      return;
    }

    setIsLoading(true);
    setError(null);
    setResult(null);
    setSavedFile(null);

    // Save settings
    localStorage.setItem('git-extractor-savepath', savePath);
    localStorage.setItem('git-extractor-apikey', apiKey);

    try {
      const response = await fetch('/api/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ url, savePath, apiKey }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'エラーが発生しました');
      }

      setResult(data);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  const handleExport = async () => {
    if (!result || !savePath) return;

    setIsSaving(true);
    try {
      const response = await fetch('/api/save', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          content: result.summary,
          savePath,
          filename: result.suggestedFilename
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || '保存に失敗しました');
      }

      setSavedFile(data.filePath);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <main className="min-h-screen bg-slate-950 text-slate-200 p-8 flex flex-col items-center">
      <div className="max-w-3xl w-full space-y-8">

        {/* Header */}
        <div className="text-center space-y-2">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-400 to-emerald-400 bg-clip-text text-transparent">
            GitHub Info Extractor
          </h1>
          <p className="text-slate-400">リポジトリ情報をAIで抽出・要約・保存</p>
        </div>

        {/* Input Card */}
        <div className="bg-slate-900/50 border border-slate-800 rounded-2xl p-6 space-y-6 backdrop-blur-sm shadow-xl">

          <div className="space-y-4">
            {/* GitHub URL */}
            <div className="space-y-1">
              <label className="text-sm font-medium text-slate-400 ml-1">GitHub Repository URL</label>
              <div className="relative">
                <Github className="absolute left-3 top-3 h-5 w-5 text-slate-500" />
                <input
                  type="text"
                  placeholder="https://github.com/username/repo"
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg py-2.5 pl-10 pr-4 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all placeholder:text-slate-600"
                  value={url}
                  onChange={(e) => setUrl(e.target.value)}
                />
              </div>
            </div>

            {/* Save Path */}
            <div className="space-y-1">
              <label className="text-sm font-medium text-slate-400 ml-1">保存先フォルダ (ローカルパス)</label>
              <div className="relative">
                <Folder className="absolute left-3 top-3 h-5 w-5 text-slate-500" />
                <input
                  type="text"
                  placeholder="C:\Users\Username\Documents\Reports"
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg py-2.5 pl-10 pr-4 focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none transition-all placeholder:text-slate-600"
                  value={savePath}
                  onChange={(e) => setSavePath(e.target.value)}
                />
              </div>
            </div>

            {/* API Key */}
            <div className="space-y-1">
              <label className="text-sm font-medium text-slate-400 ml-1">Google Gemini API Key</label>
              <div className="relative">
                <Key className="absolute left-3 top-3 h-5 w-5 text-slate-500" />
                <input
                  type="password"
                  placeholder="Enter your Gemini API Key"
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg py-2.5 pl-10 pr-4 focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none transition-all placeholder:text-slate-600"
                  value={apiKey}
                  onChange={(e) => setApiKey(e.target.value)}
                />
              </div>
            </div>
          </div>

          <button
            onClick={handleAnalyze}
            disabled={isLoading}
            className={`w-full py-3 rounded-xl font-bold text-lg flex items-center justify-center gap-2 transition-all shadow-lg
              ${isLoading
                ? 'bg-slate-700 cursor-not-allowed text-slate-400'
                : 'bg-gradient-to-r from-blue-600 to-emerald-600 hover:from-blue-500 hover:to-emerald-500 text-white hover:shadow-cyan-500/20'
              }`}
          >
            {isLoading ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                Analyzing Repository...
              </>
            ) : (
              <>
                <FileText className="w-5 h-5" />
                Analyze Repository
              </>
            )}
          </button>

          {/* Error Message */}
          {error && (
            <div className="p-4 bg-red-500/10 border border-red-500/20 rounded-xl text-red-400 flex items-start gap-3">
              <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

        </div>

        {/* Result Area */}
        {result && (
          <div className="space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-500">

            {/* Export Section */}
            <div className="flex items-center justify-between p-4 bg-slate-900 border border-slate-800 rounded-xl">
              <div>
                <h3 className="font-bold text-slate-200">Analysis Complete</h3>
                <p className="text-sm text-slate-400">Review the summary below and click Export to save.</p>
              </div>
              <button
                onClick={handleExport}
                disabled={isSaving}
                className={`px-6 py-2 rounded-lg font-bold flex items-center gap-2 transition-all
                  ${isSaving
                    ? 'bg-slate-700 text-slate-400 cursor-wait'
                    : 'bg-blue-600 hover:bg-blue-500 text-white shadow-lg shadow-blue-500/20'
                  }`}
              >
                {isSaving ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Saving...
                  </>
                ) : savedFile ? (
                  <>
                    <Save className="w-4 h-4" />
                    Export Again
                  </>
                ) : (
                  <>
                    <Save className="w-4 h-4" />
                    Export Report
                  </>
                )}
              </button>
            </div>

            {savedFile && (
              <div className="p-4 bg-emerald-500/10 border border-emerald-500/20 rounded-xl text-emerald-400 flex items-center gap-3">
                <CheckCircle className="w-5 h-5 shrink-0" />
                <div>
                  <p className="font-bold">保存が完了しました！</p>
                  <p className="text-sm opacity-80 break-all">{savedFile}</p>
                </div>
              </div>
            )}

            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 overflow-hidden">
              <h2 className="text-xl font-bold mb-4 flex items-center gap-2 text-slate-200">
                <FileText className="w-5 h-5 text-blue-400" />
                Summary Preview
              </h2>
              <div className="prose prose-invert max-w-none prose-sm overflow-auto max-h-[500px] whitespace-pre-wrap bg-slate-950 p-4 rounded-xl border border-slate-800">
                {result.summary}
              </div>
            </div>
          </div>
        )}

      </div>
    </main>
  );
}
