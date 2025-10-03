// app/(portfolio)/about/page.tsx
'use client';

import { useEffect, useRef } from 'react';
import { Code2, Database, Layout, Server, Smartphone, Zap } from 'lucide-react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function AboutPage() {
  const pageRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.about-header', {
        y: 50,
        opacity: 0,
        duration: 1,
        ease: 'power3.out',
      });

      gsap.from('.about-image', {
        scale: 0.95,
        opacity: 0,
        duration: 1,
        delay: 0.2,
        ease: 'power3.out',
      });

      gsap.from('.skill-card', {
        scrollTrigger: {
          trigger: '.skills-section',
          start: 'top 80%',
        },
        y: 50,
        opacity: 0,
        duration: 0.8,
        stagger: 0.15,
        ease: 'power3.out',
      });

      gsap.from('.timeline-item', {
        scrollTrigger: {
          trigger: '.timeline-section',
          start: 'top 80%',
        },
        x: -50,
        opacity: 0,
        duration: 0.8,
        stagger: 0.2,
        ease: 'power3.out',
      });
    }, pageRef);

    return () => ctx.revert();
  }, []);

  const skills = [
    { icon: Code2, name: 'Frontend', items: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS'] },
    { icon: Server, name: 'Backend', items: ['Node.js', 'Express', 'PostgreSQL', 'Prisma'] },
    { icon: Database, name: 'Database', items: ['PostgreSQL', 'MongoDB', 'Redis', 'Supabase'] },
    { icon: Layout, name: 'Design', items: ['Figma', 'UI/UX', 'Responsive Design', 'GSAP'] },
    { icon: Zap, name: 'Tools', items: ['Git', 'Docker', 'AWS', 'Vercel'] },
    { icon: Smartphone, name: 'Mobile', items: ['React Native', 'Expo', 'PWA', 'Responsive'] },
  ];

  const timeline = [
    {
      year: '2024',
      title: 'Senior Full Stack Developer',
      company: 'Tech Company',
      description: 'Leading development of scalable web applications and mentoring junior developers.',
    },
    {
      year: '2022',
      title: 'Full Stack Developer',
      company: 'Startup Inc',
      description: 'Built and maintained multiple client projects using modern web technologies.',
    },
    {
      year: '2020',
      title: 'Frontend Developer',
      company: 'Digital Agency',
      description: 'Created responsive websites and interactive user interfaces.',
    },
  ];

  return (
    <div ref={pageRef} className="min-h-screen py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="about-header text-center mb-16">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-[#2E2E2E] mb-6">
            About Me
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            I'm a passionate full-stack developer with a love for creating beautiful, 
            functional, and user-friendly applications.
          </p>
        </div>

        {/* Profile Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-20">
          <div className="about-image">
            <div className="bg-gradient-to-br from-[#4A90E2] to-[#2E2E2E] rounded-3xl p-1">
              <img
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&h=800&fit=crop"
                alt="Profile"
                className="w-full h-auto rounded-3xl"
              />
            </div>
          </div>

          <div className="flex flex-col justify-center">
            <h2 className="text-3xl font-bold text-[#2E2E2E] mb-4">
              Hello, I'm a Developer
            </h2>
            <p className="text-lg text-gray-700 mb-4 leading-relaxed">
              With over 5 years of experience in web development, I specialize in building 
              modern, scalable applications using cutting-edge technologies.
            </p>
            <p className="text-lg text-gray-700 mb-6 leading-relaxed">
              I'm passionate about clean code, user experience, and continuous learning. 
              When I'm not coding, you can find me exploring new technologies or contributing 
              to open-source projects.
            </p>
            <div className="flex flex-wrap gap-4">
              <a
                href="/contact"
                className="inline-flex items-center bg-[#4A90E2] text-white px-6 py-3 rounded-lg font-medium hover:bg-[#3A7BC8] transition-all hover:scale-105"
              >
                Get In Touch
              </a>
              <a
                href="/resume.pdf"
                className="inline-flex items-center border-2 border-[#2E2E2E] text-[#2E2E2E] px-6 py-3 rounded-lg font-medium hover:bg-[#2E2E2E] hover:text-white transition-all"
              >
                Download CV
              </a>
            </div>
          </div>
        </div>

        {/* Skills Section */}
        <div className="skills-section mb-20">
          <h2 className="text-3xl sm:text-4xl font-bold text-[#2E2E2E] mb-12 text-center">
            Skills & Expertise
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {skills.map((skill, index) => {
              const Icon = skill.icon;
              return (
                <div
                  key={index}
                  className="skill-card bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all hover:-translate-y-2"
                >
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-12 h-12 bg-[#4A90E2] rounded-lg flex items-center justify-center">
                      <Icon className="text-white" size={24} />
                    </div>
                    <h3 className="text-xl font-bold text-[#2E2E2E]">{skill.name}</h3>
                  </div>
                  <ul className="space-y-2">
                    {skill.items.map((item, i) => (
                      <li key={i} className="text-gray-600 flex items-center gap-2">
                        <span className="w-1.5 h-1.5 bg-[#4A90E2] rounded-full"></span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>

        {/* Experience Timeline */}
        <div className="timeline-section">
          <h2 className="text-3xl sm:text-4xl font-bold text-[#2E2E2E] mb-12 text-center">
            Experience
          </h2>
          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-[#4A90E2] hidden lg:block"></div>

            <div className="space-y-8">
              {timeline.map((item, index) => (
                <div key={index} className="timeline-item relative pl-0 lg:pl-20">
                  {/* Timeline Dot */}
                  <div className="absolute left-6 top-0 w-4 h-4 bg-[#4A90E2] rounded-full hidden lg:block"></div>

                  <div className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all">
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-3">
                      <h3 className="text-2xl font-bold text-[#2E2E2E]">{item.title}</h3>
                      <span className="text-[#4A90E2] font-semibold">{item.year}</span>
                    </div>
                    <p className="text-lg font-medium text-gray-600 mb-2">{item.company}</p>
                    <p className="text-gray-700 leading-relaxed">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}