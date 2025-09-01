import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

const Experience = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const experience = [
    {
      id: 1,
      type: "work",
      title: "Analyst",
      company: "HCL Tech, Chennai",
      period: "Jan 2022 - April 2024",
      description: "Developed multiple React.js applications for various client projects, focusing on responsive design, performance optimization, and user experience enhancement.",
      technologies: ["React.js", "JavaScript", "Tailwind CSS", "REST APIs", "JWT", "Git", "Agile"],
      icon: "💼",
      projects: [
        {
          name: "EduPortal (Learning Management System)",
          description: "Developed a responsive React.js front-end for an LMS platform enabling students and faculty to access course content, track progress, and manage assignments. Integrated RESTful APIs with Axios and TanStack Query for real-time data fetching, caching, and state management. Built role-based dashboards for students, faculty, and admins with personalized views and analytics. Implemented JWT authentication & authorization, ensuring secure user sessions across the platform.",
          tech: ["React.js", "Axios", "TanStack Query", "JWT", "REST APIs"]
        },
        {
          name: "MediTrack (Healthcare Appointment & Records System)",
          description: "Built a responsive React.js application for patients to book appointments, view medical history, and track prescriptions. Implemented SEO best practices, mobile-first design, and accessibility guidelines to improve usability across devices. Designed smooth UX with loading spinners, skeleton screens, and error boundaries for better user experience.",
          tech: ["React.js", "SEO", "Mobile-first Design", "Accessibility", "UX Design"]
        },
        {
          name: "TravelMate (Online Travel Booking Portal)",
          description: "Developed an in-house travel booking portal with React.js, implementing responsive design and modern web development practices.",
          tech: ["React.js", "Responsive Design", "Web Development"]
        },
        {
          name: "VolvoFleet Dashboard",
          description: "Built a React.js fleet management dashboard for Volvo vehicles, enabling monitoring of vehicle location, maintenance schedules, and usage analytics. Implemented nested routes with Outlet for sections like Vehicles, Drivers, Trips, and Reports. Used dynamic route parameters to render detailed vehicle information. Integrated interactive charts using Recharts and applied performance optimizations including lazy loading, React.memo, and Suspense.",
          tech: ["React.js", "React Router", "Recharts", "Performance Optimization", "Tailwind CSS"]
        }
      ]
    }
  ];

  const education = [
    {
      id: 1,
      type: "education",
      title: "Bachelor of Mechatronics Engineering",
      company: "Sri Krishna College Of Engineering And Technology",
      period: "2014 - 2018",
      description: "Graduated with honors. Focused on web development, software engineering, and computer science fundamentals.",
      technologies: ["Computer Science", "Web Development", "Software Engineering"],
      icon: "🎓"
    }
  ];

  const personalProjects = [
    {
      id: 1,
      type: "project",
      title: "Flipkart Clone",
      company: "Personal Project",
      period: "2025",
      description: "Built a Flipkart-inspired e-commerce web application using React.js and Tailwind CSS, with a fully responsive, mobile-first design ensuring seamless experience across devices. Implemented dynamic product catalog with category-based navigation, search auto-suggestions, and dropdown menus. Enhanced user experience with smooth animations (Framer Motion), loading states, and error boundaries. Applied performance optimization techniques such as code splitting, lazy loading, and memoization. Integrated RESTful APIs and managed global state using React Hooks & Context API.",
      technologies: ["React.js", "Tailwind CSS", "Framer Motion", "Context API", "Performance Optimization"],
      icon: "🛒"
    },
    {
      id: 2,
      type: "project",
      title: "Swiggy Clone",
      company: "Personal Project",
      period: "2024",
      description: "Built a Flipkart-inspired e-commerce web application using React.js and Tailwind CSS, with a fully responsive, mobile-first design ensuring seamless experience across devices. Implemented dynamic product catalog with category-based navigation, search auto-suggestions, and dropdown menus. Enhanced user experience with smooth animations (Framer Motion), loading states, and error boundaries. Applied performance optimization techniques such as code splitting, lazy loading, and memoization. Integrated RESTful APIs and managed global state using React Hooks & Context API.",
      technologies: ["React.js", "Tailwind CSS", "Framer Motion", "REST APIs", "Context API", "Performance Optimization"],
      icon: "🛒"
    },
    {
      id: 3,
      type: "project",
      title: "Weather App",
      company: "Personal Project",
      period: "2024",
      description: "Built a Flipkart-inspired e-commerce web application using React.js and Tailwind CSS, with a fully responsive, mobile-first design ensuring seamless experience across devices. Implemented dynamic product catalog with category-based navigation, search auto-suggestions, and dropdown menus. Enhanced user experience with smooth animations (Framer Motion), loading states, and error boundaries. Applied performance optimization techniques such as code splitting, lazy loading, and memoization. Integrated RESTful APIs and managed global state using React Hooks & Context API.",
      technologies: ["React.js", "Tailwind CSS", "REST APIs"],
      icon: "🛒"
    }
  ];

  const allItems = [...experience, ...personalProjects, ...education].sort((a, b) => {
    const aDate = new Date(a.period.split(' - ')[0]);
    const bDate = new Date(b.period.split(' - ')[0]);
    return bDate - aDate;
  });

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-secondary to-accent text-white py-16 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <div className={`${isVisible ? 'fade-in-up' : 'opacity-0'}`}>
            <h1 className="text-5xl lg:text-6xl font-bold mb-6">
              <span className="mr-4">📈</span>
              Experience & Education
            </h1>
            <p className="text-xl text-gray-200 max-w-3xl mx-auto mb-8">
              My journey in frontend development, from education to professional experience at HCL Tech
            </p>
            <Link 
              to="/" 
              className="inline-flex items-center gap-2 bg-primary text-gray-900 px-6 py-3 rounded-full font-semibold hover:bg-yellow-300 transition-all duration-200"
            >
              <span>←</span>
              Back to Home
            </Link>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-secondary to-accent transform -translate-x-1/2"></div>
            
            <div className="space-y-16">
              {allItems.map((item, index) => (
                <div 
                  key={item.id}
                  className={`relative flex items-start gap-8 animate-fade-in-up justify-center ${isVisible ? 'fade-in-up' : 'opacity-0'}`}
                  style={{ animationDelay: `${index * 200}ms` }}
                >
                  {/* Timeline dot */}
                  <div className="relative z-10 flex-shrink-0 w-16 h-16 bg-white border-4 border-primary rounded-full flex items-center justify-center shadow-lg">
                    <span className="text-2xl">{item.icon}</span>
                  </div>
                  
                  {/* Content */}
                  <div className="flex-1 bg-white rounded-xl p-8 shadow-lg hover:shadow-xl transition-shadow duration-300 max-w-2xl">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h3 className="text-2xl font-semibold text-gray-800 mb-2">
                          {item.title}
                        </h3>
                        <p className="text-xl text-primary font-medium mb-2">
                          {item.company}
                        </p>
                        <p className="text-gray-500 text-sm">
                          {item.period}
                        </p>
                      </div>
                    </div>
                    
                    <p className="text-gray-600 mb-6 leading-relaxed">
                      {item.description}
                    </p>

                    {/* Project details for work experience */}
                    {item.projects && (
                      <div className="mb-6">
                        <h4 className="font-semibold text-gray-800 mb-4 text-lg">Key Projects:</h4>
                        <div className="space-y-4">
                          {item.projects.map((project, projectIndex) => (
                            <div key={projectIndex} className="bg-gray-50 p-6 rounded-lg border-l-4 border-primary">
                              <h5 className="font-medium text-gray-800 mb-3 text-lg">{project.name}</h5>
                              <p className="text-gray-600 text-sm mb-4 leading-relaxed">{project.description}</p>
                              <div className="flex flex-wrap gap-2">
                                {project.tech.map((tech, techIndex) => (
                                  <span 
                                    key={techIndex}
                                    className="px-3 py-1 bg-blue-100 text-blue-700 text-xs rounded-full font-medium"
                                  >
                                    {tech}
                                  </span>
                                ))}
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                    
                    <div className="mb-4">
                      <div className="flex flex-wrap gap-2 justify-center">
                        {item?.technologies?.map((tech, techIndex) => (
                          <span 
                            key={techIndex}
                            className={`px-3 py-1 text-sm rounded-full font-medium ${
                              item.type === 'work' 
                                ? 'bg-blue-100 text-blue-700' 
                                : item.type === 'project'
                                ? 'bg-purple-100 text-purple-700'
                                : 'bg-green-100 text-green-700'
                            }`}
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                    
                    {/* Type badge */}
                    <div className="text-center">
                      <span className={`inline-block px-4 py-2 text-sm font-medium rounded-full ${
                        item.type === 'work' 
                          ? 'bg-blue-500 text-white' 
                          : item.type === 'project'
                          ? 'bg-purple-500 text-white'
                          : 'bg-green-500 text-white'
                      }`}>
                        {item.type === 'work' ? 'Work Experience' : item.type === 'project' ? 'Personal Project' : 'Education'}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          <div className={`mt-20 text-center ${isVisible ? 'fade-in-up' : 'opacity-0'}`} style={{ animationDelay: '1200ms' }}>
            <div className="glass-effect border-0 shadow-lg inline-block px-8 py-6 rounded-full">
              <div className="flex items-center gap-4">
                <span className="text-3xl">📈</span>
                <span className="text-gray-700 font-medium text-lg">
                  Continuously growing and learning new technologies!
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Experience;
