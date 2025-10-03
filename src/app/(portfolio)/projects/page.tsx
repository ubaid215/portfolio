// app/(portfolio)/projects/page.tsx
'use client';

import { useEffect, useRef, useState } from 'react';
import { ExternalLink, Github, Star } from 'lucide-react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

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
  const [filter, setFilter] = useState<'all' | 'featured'>('all');
  const projectsRef = useRef(null);

  useEffect(() => {
    fetchProjects();
  }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.page-title', {
        y: 50,
        opacity: 0,
        duration: 1,
        ease: 'power3.out',
      });

      gsap.from('.filter-btn', {
        y: 30,
        opacity: 0,
        duration: 0.8,
        delay: 0.2,
        stagger: 0.1,
        ease: 'power3.out',
      });

      gsap.from('.project-card', {
        scrollTrigger: {
          trigger: projectsRef.current,
          start: 'top 80%',
        },
        y: 50,
        opacity: 0,
        duration: 0.8,
        stagger: 0.15,
        ease: 'power3.out',
      });
    }, projectsRef);

    return () => ctx.revert();
  }, [projects]);

  const fetchProjects = async () => {
    try {
      const res = await fetch('/api/projects');
      if (res.ok) {
        const data = await res.json();
        setProjects(data);
      }
    } catch (error) {
      console.error('Error fetching projects:', error);
    }
  };

  const filteredProjects = filter === 'featured' 
    ? projects.filter(p => p.featured) 
    : projects;

  return (
    <div ref={projectsRef} className="min-h-screen py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="page-title text-4xl sm:text-5xl lg:text-6xl font-bold text-[#2E2E2E] mb-4">
            My Projects
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            A showcase of my recent work and side projects
          </p>
        </div>

        {/* Filters */}
        <div className="flex justify-center gap-4 mb-12">
          <button
            onClick={() => setFilter('all')}
            className={`filter-btn px-6 py-2 rounded-lg text-sm font-medium transition-all ${
              filter === 'all'
                ? 'bg-[#4A90E2] text-white'
                : 'bg-white text-[#2E2E2E] hover:bg-gray-100'
            }`}
          >
            All Projects
          </button>
          <button
            onClick={() => setFilter('featured')}
            className={`filter-btn px-6 py-2 rounded-lg text-sm font-medium transition-all ${
              filter === 'featured'
                ? 'bg-[#4A90E2] text-white'
                : 'bg-white text-[#2E2E2E] hover:bg-gray-100'
            }`}
          >
            Featured
          </button>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project) => (
            <a
              key={project.id}
              href={`/projects/${project.slug}`}
              className="project-card group bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2"
            >
              {/* Thumbnail */}
              <div className="relative h-56 overflow-hidden bg-gray-200">
                <img
                  src={project.thumbnail}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                {project.featured && (
                  <div className="absolute top-4 right-4 bg-[#4A90E2] text-white px-3 py-1 rounded-full text-xs font-medium flex items-center gap-1">
                    <Star size={12} fill="white" />
                    Featured
                  </div>
                )}
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="text-2xl font-bold text-[#2E2E2E] mb-2 group-hover:text-[#4A90E2] transition-colors">
                  {project.title}
                </h3>
                <p className="text-gray-600 mb-4 line-clamp-2">
                  {project.description}
                </p>

                {/* Technologies */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.technologies.slice(0, 3).map((tech) => (
                    <span
                      key={tech}
                      className="bg-[#F4F4F4] text-[#2E2E2E] px-3 py-1 rounded-full text-xs font-medium"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Links */}
                <div className="flex items-center gap-4">
                  {project.liveUrl && (
                    <span className="flex items-center gap-1 text-[#4A90E2] text-sm font-medium">
                      <ExternalLink size={16} />
                      Live Demo
                    </span>
                  )}
                  {project.githubUrl && (
                    <span className="flex items-center gap-1 text-[#2E2E2E] text-sm font-medium">
                      <Github size={16} />
                      Code
                    </span>
                  )}
                </div>
              </div>
            </a>
          ))}
        </div>

        {filteredProjects.length === 0 && (
          <div className="text-center py-20">
            <p className="text-xl text-gray-500">No projects found</p>
          </div>
        )}
      </div>
    </div>
  );
}