// app/admin/projects/edit/[id]/page.tsx
'use client';

import { useState, useEffect } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { ArrowLeft, Loader2, Plus, X } from 'lucide-react';

export default function EditProjectPage() {
  const router = useRouter();
  const params = useParams();
  const projectId = params.id as string;
  
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [tech, setTech] = useState('');
  
  const [formData, setFormData] = useState({
    title: '',
    slug: '',
    description: '',
    thumbnail: '',
    technologies: [] as string[],
    liveUrl: '',
    githubUrl: '',
    featured: false,
    order: 0,
  });

  const [caseStudy, setCaseStudy] = useState({
    overview: '',
    challenge: '',
    solution: '',
    results: '',
  });

  useEffect(() => {
    fetchProject();
  }, [projectId]);

  const fetchProject = async () => {
    try {
      const token = localStorage.getItem('adminToken');
      const res = await fetch(`/api/admin/projects/${projectId}`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      if (res.ok) {
        const project = await res.json();
        setFormData({
          title: project.title,
          slug: project.slug,
          description: project.description,
          thumbnail: project.thumbnail,
          technologies: project.technologies,
          liveUrl: project.liveUrl || '',
          githubUrl: project.githubUrl || '',
          featured: project.featured,
          order: project.order,
        });

        if (project.caseStudy) {
          setCaseStudy({
            overview: project.caseStudy.overview || '',
            challenge: project.caseStudy.challenge || '',
            solution: project.caseStudy.solution || '',
            results: project.caseStudy.results || '',
          });
        }
      }
    } catch (error) {
      console.error('Error fetching project:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target;
    const checked = (e.target as HTMLInputElement).checked;
    
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  const handleCaseStudyChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setCaseStudy((prev) => ({ ...prev, [name]: value }));
  };

  const addTechnology = () => {
    if (tech.trim() && !formData.technologies.includes(tech.trim())) {
      setFormData((prev) => ({
        ...prev,
        technologies: [...prev.technologies, tech.trim()],
      }));
      setTech('');
    }
  };

  const removeTechnology = (techToRemove: string) => {
    setFormData((prev) => ({
      ...prev,
      technologies: prev.technologies.filter((t) => t !== techToRemove),
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);

    try {
      const token = localStorage.getItem('adminToken');
      const payload = {
        ...formData,
        caseStudy: caseStudy.overview ? caseStudy : undefined,
      };

      const res = await fetch(`/api/admin/projects/${projectId}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(payload),
      });

      if (res.ok) {
        router.push('/admin/projects');
      } else {
        alert('Failed to update project');
      }
    } catch (error) {
      console.error('Error updating project:', error);
      alert('An error occurred');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <Loader2 className="animate-spin text-[#4A90E2]" size={32} />
      </div>
    );
  }

  return (
    <div className="max-w-4xl space-y-6">
      {/* Header */}
      <div className="flex items-center gap-3">
        <button
          onClick={() => router.back()}
          className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
        >
          <ArrowLeft size={20} className="text-[#2E2E2E]" />
        </button>
        <div>
          <h1 className="text-2xl lg:text-3xl font-bold text-[#2E2E2E]">Edit Project</h1>
          <p className="text-sm text-gray-500 mt-0.5">Update project information</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Basic Info */}
        <div className="bg-white rounded-xl shadow-sm p-4 lg:p-6 border border-gray-100 space-y-4">
          <h2 className="text-lg font-semibold text-[#2E2E2E]">Basic Information</h2>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-[#2E2E2E] mb-1.5">
                Project Title *
              </label>
              <input
                type="text"
                name="title"
                value={formData.title}
                onChange={handleChange}
                className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#4A90E2]"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-[#2E2E2E] mb-1.5">
                Slug *
              </label>
              <input
                type="text"
                name="slug"
                value={formData.slug}
                onChange={handleChange}
                className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#4A90E2]"
                required
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-[#2E2E2E] mb-1.5">
              Description *
            </label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              rows={3}
              className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#4A90E2]"
              required
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-[#2E2E2E] mb-1.5">
              Thumbnail URL *
            </label>
            <input
              type="url"
              name="thumbnail"
              value={formData.thumbnail}
              onChange={handleChange}
              className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#4A90E2]"
              required
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-[#2E2E2E] mb-1.5">
              Technologies
            </label>
            <div className="flex gap-2 mb-2">
              <input
                type="text"
                value={tech}
                onChange={(e) => setTech(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addTechnology())}
                className="flex-1 px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#4A90E2]"
                placeholder="e.g. React, Node.js"
              />
              <button
                type="button"
                onClick={addTechnology}
                className="px-3 py-2 bg-[#4A90E2] text-white rounded-lg hover:bg-[#3A7BC8] transition-colors"
              >
                <Plus size={18} />
              </button>
            </div>
            <div className="flex flex-wrap gap-2">
              {formData.technologies.map((t) => (
                <span
                  key={t}
                  className="inline-flex items-center gap-1 bg-[#F4F4F4] text-[#2E2E2E] px-2.5 py-1 rounded-md text-xs font-medium"
                >
                  {t}
                  <button
                    type="button"
                    onClick={() => removeTechnology(t)}
                    className="hover:text-red-500"
                  >
                    <X size={14} />
                  </button>
                </span>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-[#2E2E2E] mb-1.5">
                Live URL
              </label>
              <input
                type="url"
                name="liveUrl"
                value={formData.liveUrl}
                onChange={handleChange}
                className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#4A90E2]"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-[#2E2E2E] mb-1.5">
                GitHub URL
              </label>
              <input
                type="url"
                name="githubUrl"
                value={formData.githubUrl}
                onChange={handleChange}
                className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#4A90E2]"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-[#2E2E2E] mb-1.5">
                Order
              </label>
              <input
                type="number"
                name="order"
                value={formData.order}
                onChange={handleChange}
                className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#4A90E2]"
              />
            </div>

            <div className="flex items-center pt-6">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  name="featured"
                  checked={formData.featured}
                  onChange={handleChange}
                  className="w-4 h-4 text-[#4A90E2] border-gray-300 rounded focus:ring-[#4A90E2]"
                />
                <span className="text-sm font-medium text-[#2E2E2E]">Featured Project</span>
              </label>
            </div>
          </div>
        </div>

        {/* Case Study */}
        <div className="bg-white rounded-xl shadow-sm p-4 lg:p-6 border border-gray-100 space-y-4">
          <h2 className="text-lg font-semibold text-[#2E2E2E]">Case Study (Optional)</h2>

          <div>
            <label className="block text-xs font-medium text-[#2E2E2E] mb-1.5">
              Overview
            </label>
            <textarea
              name="overview"
              value={caseStudy.overview}
              onChange={handleCaseStudyChange}
              rows={3}
              className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#4A90E2]"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-[#2E2E2E] mb-1.5">
              Challenge
            </label>
            <textarea
              name="challenge"
              value={caseStudy.challenge}
              onChange={handleCaseStudyChange}
              rows={3}
              className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#4A90E2]"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-[#2E2E2E] mb-1.5">
              Solution
            </label>
            <textarea
              name="solution"
              value={caseStudy.solution}
              onChange={handleCaseStudyChange}
              rows={3}
              className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#4A90E2]"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-[#2E2E2E] mb-1.5">
              Results
            </label>
            <textarea
              name="results"
              value={caseStudy.results}
              onChange={handleCaseStudyChange}
              rows={3}
              className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#4A90E2]"
            />
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-3">
          <button
            type="submit"
            disabled={saving}
            className="flex items-center gap-2 bg-[#4A90E2] text-white px-5 py-2.5 rounded-lg text-sm font-medium hover:bg-[#3A7BC8] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {saving ? (
              <>
                <Loader2 size={18} className="animate-spin" />
                Saving...
              </>
            ) : (
              'Save Changes'
            )}
          </button>
          <button
            type="button"
            onClick={() => router.back()}
            className="px-5 py-2.5 border border-gray-300 text-[#2E2E2E] rounded-lg text-sm font-medium hover:bg-gray-50 transition-colors"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}