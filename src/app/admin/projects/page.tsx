// app/admin/projects/page.tsx
'use client';

import { useState, useEffect } from 'react';
import { Plus, Pencil, Trash2, Star, ExternalLink, Loader2 } from 'lucide-react';
import { useRouter } from 'next/navigation';

interface Project {
  id: string;
  title: string;
  slug: string;
  description: string;
  thumbnail: string;
  technologies: string[];
  featured: boolean;
  liveUrl?: string;
  githubUrl?: string;
}

export default function ProjectsPage() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const router = useRouter();

  useEffect(() => {
    fetchProjects();
  }, []);

  const fetchProjects = async () => {
    try {
      const token = localStorage.getItem('adminToken');
      const res = await fetch('/api/admin/projects', {
        headers: { Authorization:` Bearer ${token}` },
      });

      if (res.ok) {
        const data = await res.json();
        setProjects(data);
      }
    } catch (error) {
      console.error('Error fetching projects:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this project?')) return;

    setDeleteId(id);
    try {
      const token = localStorage.getItem('adminToken');
      const res = await fetch(`/api/admin/projects/${id}`, {
        method: 'DELETE',
        headers: { Authorization:` Bearer ${token}` },
      });

      if (res.ok) {
        setProjects(projects.filter((p) => p.id !== id));
      }
    } catch (error) {
      console.error('Error deleting project:', error);
    } finally {
      setDeleteId(null);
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
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl lg:text-3xl font-bold text-[#2E2E2E]">Projects</h1>
          <p className="text-sm text-gray-500 mt-1">{projects.length} total projects</p>
        </div>
        <button
          onClick={() => router.push('/admin/projects/add')}
          className="flex items-center justify-center gap-2 bg-[#4A90E2] text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-[#3A7BC8] transition-colors"
        >
          <Plus size={18} />
          Add Project
        </button>
      </div>

      {/* Projects Grid */}
      {projects.length === 0 ? (
        <div className="bg-white rounded-xl shadow-sm p-8 lg:p-12 text-center border border-gray-100">
          <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Plus className="text-gray-400" size={28} />
          </div>
          <h3 className="text-lg font-semibold text-[#2E2E2E] mb-2">No projects yet</h3>
          <p className="text-sm text-gray-500 mb-6">Get started by creating your first project</p>
          <button
            onClick={() => router.push('/admin/projects/add')}
            className="inline-flex items-center gap-2 bg-[#4A90E2] text-white px-5 py-2.5 rounded-lg text-sm font-medium hover:bg-[#3A7BC8] transition-colors"
          >
            <Plus size={18} />
            Create Project
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {projects.map((project) => (
            <div
              key={project.id}
              className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-shadow"
            >
              {/* Thumbnail */}
              <div className="relative h-40 bg-gray-100">
                <img
                  src={project.thumbnail}
                  alt={project.title}
                  className="w-full h-full object-cover"
                />
                {project.featured && (
                  <div className="absolute top-2 right-2 bg-yellow-500 text-white px-2 py-1 rounded-md text-xs font-medium flex items-center gap-1">
                    <Star size={12} fill="white" />
                    Featured
                  </div>
                )}
              </div>

              {/* Content */}
              <div className="p-4">
                <h3 className="text-lg font-semibold text-[#2E2E2E] mb-1">{project.title}</h3>
                <p className="text-xs text-gray-500 line-clamp-2 mb-3">{project.description}</p>

                {/* Technologies */}
                <div className="flex flex-wrap gap-1.5 mb-3">
                  {project.technologies.slice(0, 3).map((tech) => (
                    <span
                      key={tech}
                      className="bg-[#F4F4F4] text-[#2E2E2E] px-2 py-0.5 rounded text-xs font-medium"
                    >
                      {tech}
                    </span>
                  ))}
                  {project.technologies.length > 3 && (
                    <span className="text-xs text-gray-500 px-2 py-0.5">
                      +{project.technologies.length - 3}
                    </span>
                  )}
                </div>

                {/* Actions */}
                <div className="flex items-center gap-2">
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1 text-xs text-[#4A90E2] hover:underline"
                    >
                      <ExternalLink size={14} />
                      Live
                    </a>
                  )}
                  <div className="ml-auto flex items-center gap-2">
                    <button
                      onClick={() => router.push(`/admin/projects/edit/${project.id}`)}
                      className="p-2 text-[#4A90E2] hover:bg-blue-50 rounded-lg transition-colors"
                    >
                      <Pencil size={16} />
                    </button>
                    <button
                      onClick={() => handleDelete(project.id)}
                      disabled={deleteId === project.id}
                      className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors disabled:opacity-50"
                    >
                      {deleteId === project.id ? (
                        <Loader2 size={16} className="animate-spin" />
                      ) : (
                        <Trash2 size={16} />
                      )}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}