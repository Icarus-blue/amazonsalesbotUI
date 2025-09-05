import React, { useEffect, useState } from 'react';
import { Activity, Users, TrendingUp, MessageSquare, Video, Link } from 'lucide-react';
import { apiClient } from '../utils/api';

const Dashboard: React.FC = () => {
  const [isOnline, setIsOnline] = useState(false);

  useEffect(() => {
    const checkHealth = async () => {
      try {
        await apiClient.healthCheck();
        setIsOnline(true);
      } catch (error) {
        setIsOnline(false);
      }
    };

    checkHealth();
    const interval = setInterval(checkHealth, 30000); // Check every 30 seconds

    return () => clearInterval(interval);
  }, []);

  const stats = [
    {
      title: 'Backend Status',
      value: isOnline ? 'Online' : 'Offline',
      icon: Activity,
      color: isOnline ? 'text-green-600' : 'text-red-600',
      bgColor: isOnline ? 'bg-green-100' : 'bg-red-100',
    },
    {
      title: 'AI Assistant',
      value: 'Ready',
      icon: MessageSquare,
      color: 'text-blue-600',
      bgColor: 'bg-blue-100',
    },
    {
      title: 'YouTube Analysis',
      value: 'Active',
      icon: Video,
      color: 'text-purple-600',
      bgColor: 'bg-purple-100',
    },
    {
      title: 'URL Shortener',
      value: 'Available',
      icon: Link,
      color: 'text-orange-600',
      bgColor: 'bg-orange-100',
    },
  ];

  const features = [
    {
      title: 'YouTube Video Analysis',
      description: 'Get AI-powered insights on your YouTube Shorts performance, including hook strength, pacing, and optimization suggestions.',
      icon: Video,
      color: 'purple',
    },
    {
      title: 'AI Shopping Assistant',
      description: 'Chat with VPREME, your intelligent shopping assistant that helps find products and provides personalized recommendations.',
      icon: MessageSquare,
      color: 'blue',
    },
    {
      title: 'Product Search',
      description: 'Search Amazon products with intelligent filtering and comparison features (PAAPI integration ready).',
      icon: TrendingUp,
      color: 'green',
    },
    {
      title: 'URL Management',
      description: 'Shorten URLs using Bitly integration for better link management and tracking.',
      icon: Link,
      color: 'orange',
    },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-purple-600 to-blue-600 rounded-xl p-6 text-white">
        <h1 className="text-3xl font-bold mb-2">Welcome to VPREME</h1>
        <p className="text-purple-100">Your AI-powered Amazon sales assistant dashboard</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div key={index} className="bg-white rounded-lg p-6 shadow-sm border border-gray-100">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 text-sm font-medium">{stat.title}</p>
                  <p className={`text-2xl font-bold ${stat.color}`}>{stat.value}</p>
                </div>
                <div className={`p-3 rounded-lg ${stat.bgColor}`}>
                  <Icon size={24} className={stat.color} />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Features Overview */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <h2 className="text-xl font-bold text-gray-900 mb-6">Available Features</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            const colorClasses = {
              purple: 'text-purple-600 bg-purple-100',
              blue: 'text-blue-600 bg-blue-100',
              green: 'text-green-600 bg-green-100',
              orange: 'text-orange-600 bg-orange-100',
            };

            return (
              <div key={index} className="flex items-start space-x-4">
                <div className={`p-3 rounded-lg ${colorClasses[feature.color as keyof typeof colorClasses]}`}>
                  <Icon size={24} />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-1">{feature.title}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{feature.description}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Quick Actions */}
      <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl p-6 border border-gray-200">
        <h2 className="text-xl font-bold text-gray-900 mb-4">Quick Start</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="text-center">
            <div className="bg-white rounded-lg p-4 shadow-sm">
              <Video className="mx-auto text-purple-600 mb-2" size={32} />
              <p className="font-medium">Analyze a YouTube video to get optimization tips</p>
            </div>
          </div>
          <div className="text-center">
            <div className="bg-white rounded-lg p-4 shadow-sm">
              <MessageSquare className="mx-auto text-blue-600 mb-2" size={32} />
              <p className="font-medium">Chat with VPREME for shopping assistance</p>
            </div>
          </div>
          <div className="text-center">
            <div className="bg-white rounded-lg p-4 shadow-sm">
              <Link className="mx-auto text-orange-600 mb-2" size={32} />
              <p className="font-medium">Shorten URLs for better link management</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;