import React, { useEffect, useState } from 'react';




const Projects = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const projects = [
    {
      id: 1,
      title: "EduPortal - Learning Management System",
      description: "Developed a responsive React.js front-end for an LMS platform enabling students and faculty to access course content, track progress, and manage assignments. Integrated RESTful APIs with Axios and TanStack Query for real-time data fetching, caching, and state management. Built role-based dashboards for students, faculty, and admins with personalized views and analytics.",
      technologies: ["React.js", "Axios", "TanStack Query", "JWT", "REST APIs", "Responsive Design"],
      image: "📚",
      liveUrl: "#",
      githubUrl: "#",
      featured: true,
      color: "#1890ff"
    },
    {
      id: 2,
      title: "VolvoFleet Dashboard",
      description: "Built a React.js fleet management dashboard for Volvo vehicles, enabling monitoring of vehicle location, maintenance schedules, and usage analytics. Implemented nested routes with Outlet for sections like Vehicles, Drivers, Trips, and Reports. Integrated interactive charts using Recharts and applied performance optimizations including lazy loading, React.memo, and Suspense.",
      technologies: ["React.js", "React Router", "Recharts", "Performance Optimization", "Tailwind CSS"],
      image: "🚛",
      liveUrl: "#",
      githubUrl: "#",
      featured: true,
      color: "#52c41a"
    },
    {
      id: 3,
      title: "MediTrack - Healthcare System",
      description: "Built a responsive React.js application for patients to book appointments, view medical history, and track prescriptions. Implemented SEO best practices, mobile-first design, and accessibility guidelines to improve usability across devices. Designed smooth UX with loading spinners, skeleton screens, and error boundaries.",
      technologies: ["React.js", "SEO", "Mobile-first Design", "Accessibility", "UX Design"],
      image: "🏥",
      liveUrl: "#",
      githubUrl: "#",
      featured: false,
      color: "#722ed1"
    },
    {
      id: 4,
      title: "Flipkart Clone - E-commerce App",
      description: "Built a Flipkart-inspired e-commerce web application using React.js and Tailwind CSS, with a fully responsive, mobile-first design ensuring seamless experience across devices. Implemented dynamic product catalog with category-based navigation, search auto-suggestions, and dropdown menus. Enhanced user experience with smooth animations (Framer Motion), loading states, and error boundaries.",
      technologies: ["React.js", "Tailwind CSS", "Framer Motion", "REST APIs", "Context API"],
      image: "🛒",
      liveUrl: "#",
      githubUrl: "#",
      featured: false,
      color: "#fa8c16"
    },
    {
      id: 5,
      title: "TravelMate - Travel Booking Portal",
      description: "Developed an in-house travel booking portal with React.js, implementing responsive design and modern web development practices. Built for HCL internal use with focus on user experience and booking management.",
      technologies: ["React.js", "Responsive Design", "Web Development", "Travel API"],
      image: "✈️",
      liveUrl: "#",
      githubUrl: "#",
      featured: false,
      color: "#13c2c2"
    }
  ];

  return (
    <section className="py-20 bg-white w-full" id="projects">
      <div className="max-w-6xl mx-auto px-8">
        <div className={`text-center mb-16 ${isVisible ? 'fade-in-up' : 'opacity-0'}`}>
          <h2 className="section-title">
            <span className="mr-3 text-primary">🚀</span>
            Featured Projects
          </h2>
          <p className="section-subtitle">
            Here are some of the projects I've worked on at HCL Tech and personal projects. Each project represents 
            unique challenges and showcases different aspects of my frontend development skills.
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 justify-items-center">
          {projects.map((project, index) => (
            <div 
              key={project.id}
              className={`card-hover bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 ${isVisible ? 'flip-in' : 'opacity-0'} w-full max-w-sm`}
              style={{ 
                animationDelay: `${index * 200}ms`,
                borderRadius: '16px',
                boxShadow: '0 8px 32px rgba(0,0,0,0.1)',
                border: project.featured ? `2px solid ${project.color}` : '1px solid #f0f0f0'
              }}
            >
              <div className="relative h-48 bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center">
                <div 
                  className="text-6xl mb-4"
                  style={{ color: project.color }}
                >
                  {project.image}
                </div>
                {project.featured && (
                  <div 
                    className="absolute top-4 right-4 px-3 py-1 rounded-full text-xs font-bold text-white"
                    style={{ backgroundColor: project.color }}
                  >
                    <span className="mr-1">⭐</span>
                    Featured
                  </div>
                )}
              </div>
              
              <div className="p-6">
                <h3 className="text-xl font-semibold text-gray-800 mb-3 text-center">
                  {project.title}
                </h3>
                
                <p className="text-gray-600 mb-4 leading-relaxed text-center">
                  {project.description}
                </p>
                
                <div className="mb-4">
                  <div className="flex flex-wrap gap-2 justify-center">
                    {project.technologies.map((tech, techIndex) => (
                      <span 
                        key={techIndex}
                        className="px-3 py-1 bg-blue-100 text-blue-700 text-sm rounded-full"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
                
                <div className="flex gap-3">
                  <a 
                    href={project.liveUrl}
                    className="flex-1 bg-primary text-gray-900 text-center py-2 px-4 rounded-lg font-medium hover:bg-yellow-300 transition-colors duration-200"
                  >
                    Live Demo
                  </a>
                  <a 
                    href={project.githubUrl}
                    className="flex-1 bg-gray-800 text-white text-center py-2 px-4 rounded-lg font-medium hover:bg-gray-700 transition-colors duration-200"
                  >
                    GitHub
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        <div className={`mt-16 text-center ${isVisible ? 'fade-in-up' : 'opacity-0'}`} style={{ animationDelay: '1000ms' }}>
          <div className="glass-effect border-0 shadow-lg inline-block px-8 py-4 rounded-full">
            <div className="flex items-center gap-4">
              <span className="text-2xl">📁</span>
              <a 
                href="https://github.com/mariavalery" 
                target="_blank" 
                rel="noopener noreferrer"
                className="bg-gray-800 text-white px-6 py-2 rounded-full font-medium hover:bg-gray-700 transition-colors duration-200"
              >
                View More on GitHub
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;
