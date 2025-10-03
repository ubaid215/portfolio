// app/(portfolio)/projects/[slug]/page.tsx
'use client';

import { useEffect, useRef, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { ArrowLeft, ExternalLink, Github, Loader2 } from 'lucide-react';
import { gsap } from 'gsap';

interface Project {
  id: string;
  title: string;
  slug: string;
  description: string;
  thumbnail: string;
  technologies: string[];
  liveUrl?: string;
  githubUrl?: string;
  caseStudy?: {
    overview: string;
    challenge: string;
    solution: string;
    results: string;
  };
}

export default function ProjectDetailPage() {
  const params = useParams();
  const router = useRouter();
  const [project, setProject] = useState<Project | null>(null);
  const [loading, setLoading] = useState(true);
  const contentRef = useRef(null);

  useEffect(() => {
    fetchProject();
  }, [params.slug]);

  useEffect(() => {
    if (project) {
      const ctx = gsap.context(() => {
        gsap.from('.project-header', {
          y: 50,
          opacity: 0,
          duration: 1,
          ease: 'power3.out',
        });

        gsap.from('.project-image', {
          scale: 0.95,
          opacity: 0,
          duration: 1,
          delay: 0.2,
          ease: 'power3.out',
        });

        gsap.from('.case-section', {
          y: 30,
          opacity: 0,
          duration: 0.8,
          stagger: 0.2,
          delay: 0.4,
          ease: 'power3.out',
        });
      }, contentRef);

      return () => ctx.revert();
    }
  }, [project]);

  const fetchProject = async () => {
    try {
      const res = await fetch(`/api/projects/${params.slug}`);
      if (res.ok) {
        const data = await res.json();
        setProject(data);
      } else {
        router.push('/projects');
      }
    } catch (error) {
      console.error('Error fetching project:', error);
      router.push('/projects');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="animate-spin text-[#4A90E2]" size={48} />
      </div>
    );
  }

  if (!project) return null;

  return (
    <div ref={contentRef} className="min-h-screen py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        {/* Back Button */}
        <button
          onClick={() => router.back()}
          className="flex items-center gap-2 text-[#2E2E2E] hover:text-[#4A90E2] mb-8 transition-colors"
        >
          <ArrowLeft size={20} />
          <span className="font-medium">Back to Projects</span>
        </button>

        {/* Header */}
        <div className="project-header mb-12">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-[#2E2E2E] mb-4">
            {project.title}
          </h1>
          <p className="text-xl text-gray-600 mb-6">
            {project.description}
          </p>

          {/* Technologies */}
          <div className="flex flex-wrap gap-2 mb-6">
            {project.technologies.map((tech) => (
              <span
                key={tech}
                className="bg-[#4A90E2] text-white px-4 py-2 rounded-full text-sm font-medium"
              >
                {tech}
              </span>
            ))}
          </div>

          {/* Links */}
          <div className="flex flex-wrap gap-4">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 bg-[#4A90E2] text-white px-6 py-3 rounded-lg font-medium hover:bg-[#3A7BC8] transition-all hover:scale-105"
              >
                <ExternalLink size={20} />
                View Live
              </a>
            )}
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 border-2 border-[#2E2E2E] text-[#2E2E2E] px-6 py-3 rounded-lg font-medium hover:bg-[#2E2E2E] hover:text-white transition-all"
              >
                <Github size={20} />
                View Code
              </a>
            )}
          </div>
        </div>

        {/* Project Image */}
        <div className="project-image mb-16">
          <img
            src={project.thumbnail}
            alt={project.title}
            className="w-full h-auto rounded-2xl shadow-2xl"
          />
        </div>

        {/* Case Study */}
        {project.caseStudy && (
          <div className="space-y-12">
            {project.caseStudy.overview && (
              <div className="case-section">
                <h2 className="text-3xl font-bold text-[#2E2E2E] mb-4">Overview</h2>
                <p className="text-lg text-gray-700 leading-relaxed">
                  {project.caseStudy.overview}
                </p>
              </div>
            )}

            {project.caseStudy.challenge && (
              <div className="case-section bg-white p-8 rounded-2xl shadow-lg">
                <h2 className="text-3xl font-bold text-[#2E2E2E] mb-4">The Challenge</h2>
                <p className="text-lg text-gray-700 leading-relaxed">
                  {project.caseStudy.challenge}
                </p>
              </div>
            )}

            {project.caseStudy.solution && (
              <div className="case-section">
                <h2 className="text-3xl font-bold text-[#2E2E2E] mb-4">The Solution</h2>
                <p className="text-lg text-gray-700 leading-relaxed">
                  {project.caseStudy.solution}
                </p>
              </div>
            )}

            {project.caseStudy.results && (
              <div className="case-section bg-[#4A90E2] p-8 rounded-2xl text-white">
                <h2 className="text-3xl font-bold mb-4">Results</h2>
                <p className="text-lg leading-relaxed opacity-95">
                  {project.caseStudy.results}
                </p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}