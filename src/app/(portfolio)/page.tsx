// app/(portfolio)/page.tsx
'use client';

import { useEffect, useRef, useState } from 'react';
import { ArrowRight, Code, Palette, Zap, Star, ExternalLink, Github, Sparkles } from 'lucide-react';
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

export default function HomePage() {
  const heroRef = useRef(null);
  const servicesRef = useRef(null);
  const projectsRef = useRef(null);
  const statsRef = useRef(null);
  const ctaRef = useRef(null);
  const [featuredProjects, setFeaturedProjects] = useState<Project[]>([]);

  useEffect(() => {
    fetchFeaturedProjects();
  }, []);

  const fetchFeaturedProjects = async () => {
    try {
      const res = await fetch('/api/projects');
      if (res.ok) {
        const data = await res.json();
        setFeaturedProjects(data.filter((p: Project) => p.featured).slice(0, 3));
      }
    } catch (error) {
      console.error('Error fetching projects:', error);
    }
  };

  useEffect(() => {
    // Hero animations
    const ctx = gsap.context(() => {
      // Floating animation for hero badge
      gsap.to('.hero-badge', {
        y: -10,
        duration: 2,
        repeat: -1,
        yoyo: true,
        ease: 'power1.inOut',
      });

      gsap.from('.hero-title', {
        y: 50,
        opacity: 0,
        duration: 1,
        delay: 0.3,
        ease: 'power3.out',
      });

      gsap.from('.hero-subtitle', {
        y: 30,
        opacity: 0,
        duration: 1,
        delay: 0.5,
        ease: 'power3.out',
      });

      gsap.from('.hero-cta', {
        y: 30,
        opacity: 0,
        duration: 1,
        delay: 0.7,
        ease: 'power3.out',
      });

      gsap.from('.hero-stats', {
        y: 30,
        opacity: 0,
        duration: 1,
        delay: 0.9,
        ease: 'power3.out',
      });

      // Stats animation
      gsap.from('.stat-item', {
        scrollTrigger: {
          trigger: statsRef.current,
          start: 'top 80%',
        },
        scale: 0.8,
        opacity: 0,
        duration: 0.6,
        stagger: 0.2,
        ease: 'back.out(1.7)',
      });

      // Services animation
      gsap.from('.service-card', {
        scrollTrigger: {
          trigger: servicesRef.current,
          start: 'top 80%',
        },
        y: 50,
        opacity: 0,
        duration: 0.8,
        stagger: 0.2,
        ease: 'power3.out',
      });

      // Projects animation
      gsap.from('.project-card', {
        scrollTrigger: {
          trigger: projectsRef.current,
          start: 'top 80%',
        },
        y: 60,
        opacity: 0,
        duration: 0.8,
        stagger: 0.2,
        ease: 'power3.out',
      });

      // CTA animation
      gsap.from('.cta-section', {
        scrollTrigger: {
          trigger: ctaRef.current,
          start: 'top 80%',
        },
        scale: 0.95,
        opacity: 0,
        duration: 1,
        ease: 'power3.out',
      });
    }, heroRef);

    return () => ctx.revert();
  }, [featuredProjects]);

  const services = [
  {
    icon: Code,
    title: 'Custom Web Solutions',
    description: 'I design and develop tailored web platforms that solve complex business problems, streamline operations, and create measurable impact.',
    color: 'from-blue-600 to-cyan-600',
  },
  {
    icon: Palette,
    title: 'Conversion-Focused UI/UX',
    description: 'Beyond aesthetics, I craft user experiences that increase engagement, boost conversions, and align with your brand’s strategy.',
    color: 'from-purple-600 to-pink-600',
  },
  {
    icon: Zap,
    title: 'Scalability & Performance',
    description: 'I build systems optimized for speed, security, and future growth — ensuring your business can handle demand at scale.',
    color: 'from-yellow-600 to-orange-600',
  },
  {
    icon: Zap,
    title: 'Business Process Automation',
    description: 'I create smart web applications and dashboards that cut costs, save time, and give business owners full control over their operations.',
    color: 'from-green-600 to-emerald-600',
  },
];


  const stats = [
    { label: 'Years Experience', value: '5+' },
    { label: 'Projects Completed', value: '50+' },
    { label: 'Happy Clients', value: '30+' },
    { label: 'Code Commits', value: '10K+' },
  ];

  return (
    <div ref={heroRef}>
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8 overflow-hidden">
        {/* Animated background elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-20 left-10 w-72 h-72 bg-[#4A90E2] rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob"></div>
          <div className="absolute top-40 right-10 w-72 h-72 bg-purple-400 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-2000"></div>
          <div className="absolute -bottom-8 left-1/2 w-72 h-72 bg-pink-400 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-4000"></div>
        </div>

        <div className="relative max-w-5xl mx-auto text-center">
          {/* Badge */}
          <div className="hero-badge inline-flex items-center gap-2 bg-white px-4 py-2 rounded-full shadow-lg mb-8 border border-gray-200">
            <Sparkles className="text-[#4A90E2]" size={18} />
            <span className="text-sm font-semibold text-[#2E2E2E]">Available for freelance work</span>
          </div>

          <h1 className="hero-title text-5xl sm:text-6xl lg:text-8xl font-bold text-[#2E2E2E] mb-6 leading-tight">
            Hey, I'm <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#4A90E2] to-purple-600">Your Name</span>
          </h1>
          <p className="hero-subtitle text-xl sm:text-2xl lg:text-3xl text-gray-600 mb-10 max-w-3xl mx-auto leading-relaxed">
            A passionate <span className="font-semibold text-[#4A90E2]">Full-Stack Developer</span> crafting beautiful digital experiences that make a real impact.
          </p>
          <div className="hero-cta flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
            <a
              href="/projects"
              className="group flex items-center gap-2 bg-[#4A90E2] text-white px-8 py-4 rounded-xl text-lg font-medium hover:bg-[#3A7BC8] transition-all hover:scale-105 shadow-lg hover:shadow-xl"
            >
              View My Work
              <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </a>
            <a
              href="/contact"
              className="flex items-center gap-2 bg-white border-2 border-[#2E2E2E] text-[#2E2E2E] px-8 py-4 rounded-xl text-lg font-medium hover:bg-[#2E2E2E] hover:text-white transition-all shadow-lg"
            >
              Get In Touch
            </a>
          </div>

          {/* Stats */}
          <div className="hero-stats grid grid-cols-2 lg:grid-cols-4 gap-6 max-w-4xl mx-auto">
            {stats.map((stat, index) => (
              <div key={index} className="stat-item bg-white p-6 rounded-2xl shadow-lg border border-gray-100">
                <div className="text-3xl lg:text-4xl font-bold text-[#4A90E2] mb-2">{stat.value}</div>
                <div className="text-sm text-gray-600 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      {/* Services Section */}
<section ref={servicesRef} className="py-20 px-4 sm:px-6 lg:px-8 bg-white"> 
  <div className="max-w-7xl mx-auto">
    <div className="text-center mb-16">
      <h2 className="text-4xl sm:text-5xl font-bold text-[#2E2E2E] mb-4">
        What I Do Best
      </h2>
      <p className="text-xl text-gray-600 max-w-2xl mx-auto">
        Specialized in building modern web applications with cutting-edge technologies
      </p>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
      {services.map((service, index) => {
        const Icon = service.icon;
        return (
          <div
            key={index}
            className="service-card group bg-gradient-to-br from-white to-gray-50 p-8 rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-3 border border-gray-100"
          >
            <div className={`w-16 h-16 bg-gradient-to-br ${service.color} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
              <Icon className="text-white" size={32} />
            </div>
            <h3 className="text-2xl font-bold text-[#2E2E2E] mb-4">
              {service.title}
            </h3>
            <p className="text-gray-600 leading-relaxed">
              {service.description}
            </p>
          </div>
        );
      })}
    </div>
  </div>
</section>

      {/* Featured Projects Section */}
      {featuredProjects.length > 0 && (
        <section ref={projectsRef} className="py-20 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <div className="flex items-center justify-between mb-12">
              <div>
                <h2 className="text-4xl sm:text-5xl font-bold text-[#2E2E2E] mb-4">
                  Featured Projects
                </h2>
                <p className="text-xl text-gray-600">
                  Check out some of my recent work
                </p>
              </div>
              <a
                href="/projects"
                className="hidden md:flex items-center gap-2 text-[#4A90E2] font-semibold hover:gap-3 transition-all"
              >
                View All
                <ArrowRight size={20} />
              </a>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-8">
              {featuredProjects.map((project) => (
                <a
                  key={project.id}
                  href={`/projects/${project.slug}`}
                  className="project-card group bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2"
                >
                  {/* Thumbnail */}
                  <div className="relative h-56 overflow-hidden bg-gradient-to-br from-[#4A90E2] to-purple-600">
                    <img
                      src={project.thumbnail}
                      alt={project.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                    <div className="absolute top-4 right-4 bg-[#4A90E2] text-white px-3 py-1 rounded-full text-xs font-medium flex items-center gap-1">
                      <Star size={12} fill="white" />
                      Featured
                    </div>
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
                    <div className="flex items-center gap-4 text-sm">
                      {project.liveUrl && (
                        <span className="flex items-center gap-1 text-[#4A90E2] font-medium">
                          <ExternalLink size={16} />
                          Live Demo
                        </span>
                      )}
                      {project.githubUrl && (
                        <span className="flex items-center gap-1 text-[#2E2E2E] font-medium">
                          <Github size={16} />
                          Code
                        </span>
                      )}
                    </div>
                  </div>
                </a>
              ))}
            </div>

            <div className="text-center md:hidden">
              <a
                href="/projects"
                className="inline-flex items-center gap-2 text-[#4A90E2] font-semibold hover:gap-3 transition-all"
              >
                View All Projects
                <ArrowRight size={20} />
              </a>
            </div>
          </div>
        </section>
      )}

      {/* Stats Section */}
      <section ref={statsRef} className="py-20 px-4 sm:px-6 lg:px-8 bg-[#2E2E2E]">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Trusted by Clients Worldwide
          </h2>
          <p className="text-xl text-gray-300 mb-12">
            Delivering quality work with proven results
          </p>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="stat-item">
                <div className="text-5xl lg:text-6xl font-bold text-[#4A90E2] mb-2">{stat.value}</div>
                <div className="text-lg text-gray-300 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section ref={ctaRef} className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          <div className="cta-section relative bg-gradient-to-br from-[#4A90E2] to-purple-600 rounded-3xl p-12 lg:p-16 text-center overflow-hidden">
            {/* Decorative elements */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2"></div>
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-white/10 rounded-full translate-y-1/2 -translate-x-1/2"></div>
            
            <div className="relative z-10">
              <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4">
                Ready to Start Your Project?
              </h2>
              <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
                Let's collaborate and bring your ideas to life with cutting-edge technology
              </p>
              <a
                href="/contact"
                className="inline-flex items-center gap-2 bg-white text-[#4A90E2] px-8 py-4 rounded-xl text-lg font-bold hover:bg-gray-100 transition-all hover:scale-105 shadow-xl"
              >
                Let's Talk
                <ArrowRight size={20} />
              </a>
            </div>
          </div>
        </div>
      </section>

      <style jsx>{`
        @keyframes blob {
          0% { transform: translate(0px, 0px) scale(1); }
          33% { transform: translate(30px, -50px) scale(1.1); }
          66% { transform: translate(-20px, 20px) scale(0.9); }
          100% { transform: translate(0px, 0px) scale(1); }
        }
        .animate-blob {
          animation: blob 7s infinite;
        }
        .animation-delay-2000 {
          animation-delay: 2s;
        }
        .animation-delay-4000 {
          animation-delay: 4s;
        }
      `}</style>
    </div>
  );
}