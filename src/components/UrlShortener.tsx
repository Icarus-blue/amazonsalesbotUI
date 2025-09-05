import React, { useState } from 'react';
import { Link, Copy, ExternalLink, Loader2, CheckCircle } from 'lucide-react';
import { useApi } from '../hooks/useApi';
import { apiClient } from '../utils/api';
import { UrlShortenResult } from '../types';

const UrlShortener: React.FC = () => {
  const [url, setUrl] = useState('');
  const [copiedUrl, setCopiedUrl] = useState<string | null>(null);
  const { loading, error, data, execute, reset } = useApi<UrlShortenResult>();

  const handleShorten = async () => {
    if (!url.trim()) return;
    
    try {
      await execute(() => apiClient.shortenUrl(url));
    } catch (err) {
      console.error('URL shortening failed:', err);
    }
  };

  const handleCopy = async (urlToCopy: string) => {
    try {
      await navigator.clipboard.writeText(urlToCopy);
      setCopiedUrl(urlToCopy);
      setTimeout(() => setCopiedUrl(null), 2000);
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  };

  const handleReset = () => {
    setUrl('');
    reset();
    setCopiedUrl(null);
  };

  const isValidUrl = (str: string) => {
    try {
      new URL(str);
      return true;
    } catch {
      return false;
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-orange-600 to-red-600 rounded-xl p-6 text-white">
        <div className="flex items-center mb-4">
          <Link className="mr-3" size={32} />
          <div>
            <h1 className="text-2xl font-bold">URL Shortener</h1>
            <p className="text-orange-100">Create short, trackable links with Bitly integration</p>
          </div>
        </div>
      </div>

      {/* Input Section */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Shorten Your URL</h2>
        
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Enter URL to shorten
            </label>
            <div className="flex space-x-3">
              <input
                type="url"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                placeholder="https://example.com/very-long-url..."
                className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                disabled={loading}
              />
              <button
                onClick={handleShorten}
                disabled={loading || !url.trim() || !isValidUrl(url)}
                className="px-6 py-3 bg-orange-600 text-white rounded-lg hover:bg-orange-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors duration-200 flex items-center space-x-2"
              >
                {loading ? (
                  <>
                    <Loader2 size={20} className="animate-spin" />
                    <span>Shortening...</span>
                  </>
                ) : (
                  <>
                    <Link size={20} />
                    <span>Shorten</span>
                  </>
                )}
              </button>
            </div>
            
            {url && !isValidUrl(url) && (
              <p className="text-red-500 text-sm mt-2">Please enter a valid URL</p>
            )}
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
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-gray-900">Shortened URL</h2>
            <button
              onClick={handleReset}
              className="px-4 py-2 text-gray-600 hover:text-gray-900 transition-colors"
            >
              Create Another
            </button>
          </div>
          
          <div className="space-y-4">
            {/* Original URL */}
            <div className="p-4 bg-gray-50 rounded-lg">
              <p className="text-sm text-gray-600 mb-1">Original URL</p>
              <div className="flex items-center space-x-2">
                <p className="text-gray-900 break-all flex-1">{data.original}</p>
                <button
                  onClick={() => handleCopy(data.original)}
                  className="text-gray-600 hover:text-gray-900 transition-colors"
                >
                  {copiedUrl === data.original ? (
                    <CheckCircle size={18} className="text-green-600" />
                  ) : (
                    <Copy size={18} />
                  )}
                </button>
              </div>
            </div>

            {/* Shortened URL */}
            <div className="p-4 bg-gradient-to-r from-orange-50 to-red-50 rounded-lg border border-orange-200">
              <p className="text-sm text-orange-700 mb-1 font-medium">Shortened URL</p>
              <div className="flex items-center space-x-3">
                <p className="text-orange-900 font-semibold flex-1">{data.short}</p>
                <div className="flex space-x-2">
                  <button
                    onClick={() => handleCopy(data.short)}
                    className="px-3 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700 transition-colors flex items-center space-x-1"
                  >
                    {copiedUrl === data.short ? (
                      <CheckCircle size={16} />
                    ) : (
                      <Copy size={16} />
                    )}
                    <span className="text-sm">Copy</span>
                  </button>
                  <button
                    onClick={() => window.open(data.short, '_blank')}
                    className="px-3 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center space-x-1"
                  >
                    <ExternalLink size={16} />
                    <span className="text-sm">Test</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Stats Preview */}
            <div className="grid grid-cols-3 gap-4">
              <div className="text-center p-3 bg-blue-50 rounded-lg">
                <p className="text-2xl font-bold text-blue-600">0</p>
                <p className="text-sm text-blue-700">Clicks</p>
              </div>
              <div className="text-center p-3 bg-green-50 rounded-lg">
                <p className="text-2xl font-bold text-green-600">100%</p>
                <p className="text-sm text-green-700">Uptime</p>
              </div>
              <div className="text-center p-3 bg-purple-50 rounded-lg">
                <p className="text-2xl font-bold text-purple-600">New</p>
                <p className="text-sm text-purple-700">Status</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Features Info */}
      <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl p-6 border border-gray-200">
        <h3 className="font-semibold text-gray-900 mb-3">URL Shortener Features</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
          <div className="flex items-center space-x-2">
            <CheckCircle size={16} className="text-green-600" />
            <span>Powered by Bitly for reliability</span>
          </div>
          <div className="flex items-center space-x-2">
            <CheckCircle size={16} className="text-green-600" />
            <span>Click tracking and analytics</span>
          </div>
          <div className="flex items-center space-x-2">
            <CheckCircle size={16} className="text-green-600" />
            <span>Custom branded short links</span>
          </div>
          <div className="flex items-center space-x-2">
            <CheckCircle size={16} className="text-green-600" />
            <span>Easy copy and share functionality</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UrlShortener;