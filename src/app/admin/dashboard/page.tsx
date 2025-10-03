// app/admin/dashboard/page.tsx
'use client';

import { useState, useEffect } from 'react';
import { FolderKanban, Star, Eye, TrendingUp } from 'lucide-react';

export default function Dashboard() {
  const [stats, setStats] = useState({
    totalProjects: 0,
    featuredProjects: 0,
    totalViews: 0,
    loading: true,
  });

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const token = localStorage.getItem('adminToken');
      const res = await fetch('/api/admin/projects', {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (res.ok) {
        const projects = await res.json();
        setStats({
          totalProjects: projects.length,
          featuredProjects: projects.filter((p: any) => p.featured).length,
          totalViews: projects.length * 42, // Mock data
          loading: false,
        });
      }
    } catch (error) {
      console.error('Error fetching stats:', error);
      setStats((prev) => ({ ...prev, loading: false }));
    }
  };

  const statCards = [
    {
      title: 'Total Projects',
      value: stats.totalProjects,
      icon: FolderKanban,
      color: 'bg-blue-500',
    },
    {
      title: 'Featured',
      value: stats.featuredProjects,
      icon: Star,
      color: 'bg-yellow-500',
    },
    {
      title: 'Total Views',
      value: stats.totalViews,
      icon: Eye,
      color: 'bg-green-500',
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl lg:text-3xl font-bold text-[#2E2E2E]">Dashboard</h1>
        <p className="text-sm text-gray-500 mt-1">Welcome back to your admin panel</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {statCards.map((stat) => {
          const Icon = stat.icon;
          return (
            <div
              key={stat.title}
              className="bg-white rounded-xl shadow-sm p-4 lg:p-5 border border-gray-100"
            >
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-xs text-gray-500 font-medium">{stat.title}</p>
                  <p className="text-2xl lg:text-3xl font-bold text-[#2E2E2E] mt-1.5">
                    {stats.loading ? '...' : stat.value}
                  </p>
                </div>
                <div className={`${stat.color} w-10 h-10 rounded-lg flex items-center justify-center`}>
                  <Icon className="text-white" size={20} />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Quick Actions */}
      <div className="bg-white rounded-xl shadow-sm p-4 lg:p-6 border border-gray-100">
        <h2 className="text-lg font-semibold text-[#2E2E2E] mb-4">Quick Actions</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <a
            href="/admin/projects/add"
            className="flex items-center gap-3 p-3 rounded-lg border-2 border-dashed border-[#4A90E2] hover:bg-blue-50 transition-colors group"
          >
            <div className="w-10 h-10 bg-[#4A90E2] rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform">
              <FolderKanban className="text-white" size={20} />
            </div>
            <div>
              <p className="text-sm font-semibold text-[#2E2E2E]">Add New Project</p>
              <p className="text-xs text-gray-500">Create a new portfolio item</p>
            </div>
          </a>

          <a
            href="/admin/projects"
            className="flex items-center gap-3 p-3 rounded-lg border-2 border-gray-200 hover:border-[#4A90E2] hover:bg-blue-50 transition-colors group"
          >
            <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center group-hover:bg-[#4A90E2] transition-colors">
              <TrendingUp className="text-gray-600 group-hover:text-white transition-colors" size={20} />
            </div>
            <div>
              <p className="text-sm font-semibold text-[#2E2E2E]">Manage Projects</p>
              <p className="text-xs text-gray-500">View and edit all projects</p>
            </div>
          </a>
        </div>
      </div>
    </div>
  );
}