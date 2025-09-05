import React, { useState } from 'react';
import { Video, Upload, Loader2, Copy, ExternalLink } from 'lucide-react';
import { useApi } from '../hooks/useApi';
import { apiClient } from '../utils/api';
import { YouTubeAnalysisResult } from '../types';

const YouTubeAnalyzer: React.FC = () => {
  const [videoUrl, setVideoUrl] = useState('');
  const { loading, error, data, execute } = useApi<YouTubeAnalysisResult>();

  const handleAnalyze = async () => {
    if (!videoUrl.trim()) return;
    
    try {
      await execute(() => apiClient.analyzeYouTube(videoUrl));
    } catch (err) {
      console.error('Analysis failed:', err);
    }
  };

  const handleReset = () => {
    setVideoUrl('');
    // reset is available from useApi hook
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
  };

  const formatNumber = (num: string) => {
    return parseInt(num).toLocaleString();
  };

  const formatDuration = (seconds: number) => {
    const minutes = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${minutes}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-purple-600 to-pink-600 rounded-xl p-6 text-white">
        <div className="flex items-center mb-4">
          <Video className="mr-3" size={32} />
          <div>
            <h1 className="text-2xl font-bold">YouTube Video Analyzer</h1>
            <p className="text-purple-100">Get AI-powered optimization suggestions for your content</p>
          </div>
        </div>
      </div>

      {/* Input Section */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Analyze Your Video</h2>
        
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              YouTube Video URL or ID
            </label>
            <div className="flex space-x-3">
              <input
                type="text"
                value={videoUrl}
                onChange={(e) => setVideoUrl(e.target.value)}
                placeholder="https://youtube.com/shorts/... or video ID"
                className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                disabled={loading}
              />
              <button
                onClick={handleAnalyze}
                disabled={loading || !videoUrl.trim()}
                className="px-6 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors duration-200 flex items-center space-x-2"
              >
                {loading ? (
                  <>
                    <Loader2 size={20} className="animate-spin" />
                    <span>Analyzing...</span>
                  </>
                ) : (
                  <>
                    <Upload size={20} />
                    <span>Analyze</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {error && (
            <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
              <p className="text-red-800 text-sm">{error}</p>
            </div>
          )}
        </div>
      </div>

      {/* Results Section */}
      {data && (
        <div className="space-y-6">
          {/* Video Metadata */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-gray-900">Video Information</h2>
              <button
                onClick={() => copyToClipboard(JSON.stringify(data.metadata, null, 2))}
                className="text-gray-600 hover:text-gray-900 transition-colors"
              >
                <Copy size={18} />
              </button>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              <div className="bg-gray-50 rounded-lg p-4">
                <p className="text-sm text-gray-600">Duration</p>
                <p className="text-lg font-semibold">{formatDuration(data.metadata.durationSec)}</p>
              </div>
              <div className="bg-gray-50 rounded-lg p-4">
                <p className="text-sm text-gray-600">Views</p>
                <p className="text-lg font-semibold">{formatNumber(data.metadata.views)}</p>
              </div>
              <div className="bg-gray-50 rounded-lg p-4">
                <p className="text-sm text-gray-600">Likes</p>
                <p className="text-lg font-semibold">{formatNumber(data.metadata.likes)}</p>
              </div>
              <div className="bg-gray-50 rounded-lg p-4">
                <p className="text-sm text-gray-600">Comments</p>
                <p className="text-lg font-semibold">{formatNumber(data.metadata.comments)}</p>
              </div>
              <div className="bg-gray-50 rounded-lg p-4 md:col-span-2">
                <p className="text-sm text-gray-600">Published</p>
                <p className="text-lg font-semibold">
                  {new Date(data.metadata.publishedAt).toLocaleDateString()}
                </p>
              </div>
            </div>

            <div className="mt-4">
              <p className="text-sm text-gray-600 mb-2">Title</p>
              <h3 className="text-lg font-medium text-gray-900 leading-relaxed">
                {data.metadata.title}
              </h3>
            </div>
          </div>

          {/* AI Suggestions */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-gray-900">AI Optimization Suggestions</h2>
              <button
                onClick={() => copyToClipboard(data.aiSuggestions)}
                className="text-gray-600 hover:text-gray-900 transition-colors"
              >
                <Copy size={18} />
              </button>
            </div>
            
            <div className="prose prose-sm max-w-none">
              <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg p-6">
                <pre className="whitespace-pre-wrap font-sans text-gray-800 leading-relaxed">
                  {data.aiSuggestions}
                </pre>
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="flex justify-center">
            <button
              onClick={handleReset}
              className="px-6 py-3 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors duration-200"
            >
              Analyze Another Video
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default YouTubeAnalyzer;