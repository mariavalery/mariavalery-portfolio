import React, { useEffect, useState } from 'react';

const Skills = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const skillCategories = [
    {
      title: "Frontend Technologies",
      icon: "💻",
      color: "#1890ff",
      skills: [
        { name: "React", level: 95, color: "#1890ff" },
        { name: "JavaScript (ES6+)", level: 90, color: "#fadb14" },
        { name: "HTML5", level: 95, color: "#52c41a" },
        { name: "CSS3", level: 90, color: "#722ed1" },
        { name: "Tailwind CSS", level: 85, color: "#13c2c2" },
        { name: "Bootstrap", level: 80, color: "#eb2f96" },
        { name: "Responsive Web", level: 95, color: "#fa8c16" },
        { name: "Front-end", level: 90, color: "#a0d911" },
      ]
    },
    {
      title: "Backend & APIs",
      icon: "🔌",
      color: "#52c41a",
      skills: [
        { name: "Node.js", level: 75, color: "#52c41a" },
        { name: "Express.js", level: 70, color: "#1890ff" },
        { name: "RESTful APIs", level: 85, color: "#722ed1" },
        { name: "Axios", level: 80, color: "#13c2c2" },
        { name: "JWT", level: 85, color: "#fa8c16" },
        { name: "API", level: 90, color: "#eb2f96" },
      ]
    },
    {
      title: "Databases & Cloud",
      icon: "☁️",
      color: "#722ed1",
      skills: [
        { name: "MongoDB", level: 70, color: "#52c41a" },
        { name: "MySQL", level: 65, color: "#1890ff" },
        { name: "Microsoft Azure", level: 60, color: "#722ed1" },
        { name: "Azure", level: 60, color: "#13c2c2" },
      ]
    },
    {
      title: "Development Tools",
      icon: "🛠️",
      color: "#fa8c16",
      skills: [
        { name: "Git", level: 85, color: "#fa8c16" },
        { name: "GitHub", level: 90, color: "#1890ff" },
        { name: "Jest", level: 70, color: "#52c41a" },
        { name: "Babel", level: 65, color: "#722ed1" },
        { name: "Jira", level: 75, color: "#13c2c2" },
      ]
    },
    {
      title: "Libraries & Frameworks",
      icon: "🚀",
      color: "#13c2c2",
      skills: [
        { name: "React Router", level: 90, color: "#1890ff" },
        { name: "TanStack Query", level: 70, color: "#52c41a" },
        { name: "Recharts", level: 75, color: "#722ed1" },
        { name: "Framer Motion", level: 65, color: "#13c2c2" },
        { name: "Context API", level: 85, color: "#fa8c16" },
      ]
    },
    {
      title: "Design & UX",
      icon: "🎨",
      color: "#eb2f96",
      skills: [
        { name: "Figma", level: 70, color: "#eb2f96" },
        { name: "Mobile-First Design", level: 85, color: "#1890ff" },
        { name: "Accessibility", level: 75, color: "#52c41a" },
        { name: "SEO", level: 80, color: "#722ed1" },
        { name: "UX Design", level: 75, color: "#13c2c2" },
      ]
    },
    {
      title: "Programming Languages",
      icon: "🔷",
      color: "#a0d911",
      skills: [
        { name: "Java", level: 50, color: "#fa8c16" },
        { name: "TypeScript", level: 75, color: "#1890ff" },
      ]
    },
    {
      title: "Performance & Testing",
      icon: "⚡",
      color: "#fa8c16",
      skills: [
        { name: "Performance Optimization", level: 80, color: "#fa8c16" },
        { name: "Code Splitting", level: 75, color: "#1890ff" },
        { name: "Lazy Loading", level: 70, color: "#52c41a" },
        { name: "Agile/Scrum", level: 80, color: "#722ed1" },
      ]
    }
  ];

  return (
    <section className="py-24 bg-gray-50 w-full" id="skills">
      <div className="max-w-6xl mx-auto px-8">
        <div className={`text-center mb-20 ${isVisible ? 'fade-in-up' : 'opacity-0'}`}>
          <h2 className="section-title mb-6">
            <span className="mr-3 text-primary">🚀</span>
            Skills & Technologies
          </h2>
          <p className="section-subtitle mb-8">
            Here are the technologies and skills I've been working with during my 2+ years at HCL Tech
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 justify-items-center">
          {skillCategories.map((category, categoryIndex) => (
            <div 
              key={categoryIndex}
              className={`card-hover bg-white rounded-xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 ${isVisible ? 'scale-in' : 'opacity-0'} w-full max-w-sm`}
              style={{ 
                animationDelay: `${categoryIndex * 150}ms`,
                borderRadius: '16px',
                boxShadow: '0 4px 20px rgba(0,0,0,0.1)'
              }}
            >
              <div className="text-center mb-8">
                <div 
                  className="w-20 h-20 rounded-full flex items-center justify-center text-3xl mb-6 mx-auto"
                  style={{ backgroundColor: `${category.color}20`, color: category.color }}
                >
                  {category.icon}
                </div>
                <h3 className="text-xl font-semibold text-gray-800 mb-0" style={{ color: category.color }}>
                  {category.title}
                </h3>
              </div>
              
              <div className="space-y-4">
                {category.skills.map((skill, skillIndex) => (
                  <div key={skillIndex} className="w-full">
                    <div className="flex justify-between items-center mb-3">
                      <span className="text-sm font-medium text-gray-700">{skill.name}</span>
                      <span className="text-xs text-gray-500">{skill.level}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-3">
                      <div 
                        className="h-3 rounded-full transition-all duration-1000 ease-out"
                        style={{ 
                          width: `${skill.level}%`,
                          backgroundColor: skill.color
                        }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
        
        <div className={`mt-20 text-center ${isVisible ? 'fade-in-up' : 'opacity-0'}`} style={{ animationDelay: '1200ms' }}>
          <div className="glass-effect border-0 shadow-lg inline-block px-10 py-6 rounded-full">
            <div className="flex items-center gap-6">
              <span className="text-3xl">🚀</span>
              <span className="text-gray-700 font-medium text-lg">
                Continuously expanding my skill set with new technologies and best practices!
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
