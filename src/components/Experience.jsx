import React from 'react';

const Experience = () => {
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
    <section className="py-20 bg-gray-50 w-full" id="experience">
      <div className="max-w-4xl mx-auto px-8">
        <h2 className="section-title">Experience & Education</h2>
        <p className="section-subtitle">
          My journey in frontend development, from education to professional experience at HCL Tech
        </p>
        
        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gray-300 transform -translate-x-1/2"></div>
          
          <div className="space-y-12">
            {allItems.map((item, index) => (
              <div 
                key={item.id}
                className={`relative flex items-start gap-8 animate-fade-in-up justify-center`}
                style={{ animationDelay: `${index * 200}ms` }}
              >
                {/* Timeline dot */}
                <div className="relative z-10 flex-shrink-0 w-16 h-16 bg-white border-4 border-primary rounded-full flex items-center justify-center shadow-lg">
                  <span className="text-2xl">{item.icon}</span>
                </div>
                
                {/* Content */}
                <div className="flex-1 bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-300 max-w-2xl">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h3 className="text-xl font-semibold text-gray-800">
                        {item.title}
                      </h3>
                      <p className="text-lg text-primary font-medium">
                        {item.company}
                      </p>
                    </div>
                    <span className="text-sm text-gray-500 bg-gray-100 px-3 py-1 rounded-full">
                      {item.period}
                    </span>
                  </div>
                  
                  <p className="text-gray-600 mb-4 leading-relaxed">
                    {item.description}
                  </p>

                  {/* Project details for work experience */}
                  {item.projects && (
                    <div className="mb-4">
                      <h4 className="font-semibold text-gray-800 mb-3">Key Projects:</h4>
                      <div className="space-y-4">
                        {item.projects.map((project, projectIndex) => (
                          <div key={projectIndex} className="bg-gray-50 p-4 rounded-lg">
                            <h5 className="font-medium text-gray-800 mb-2">{project.name}</h5>
                            <p className="text-gray-600 text-sm mb-3">{project.description}</p>
                            <div className="flex flex-wrap gap-2">
                              {project.tech.map((tech, techIndex) => (
                                <span 
                                  key={techIndex}
                                  className="px-2 py-1 bg-blue-100 text-blue-700 text-xs rounded-full"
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
                          className={`px-3 py-1 text-sm rounded-full ${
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
                  <div className="mt-4 text-center">
                    <span className={`inline-block px-3 py-1 text-xs font-medium rounded-full ${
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
        
        <div className="mt-16 text-center">
          <div className="inline-flex items-center gap-4 bg-white px-8 py-4 rounded-full shadow-lg">
            <span className="text-2xl">📈</span>
            <span className="text-gray-700 font-medium">
              Continuously growing and learning new technologies!
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
