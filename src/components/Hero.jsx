import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import myphoto from '../assets/MARIA 1.jpg';

const Hero = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const socialLinks = [
    { icon: '📁', url: 'https://github.com/mariavalery', color: '#333' },
    { icon: '💼', url: 'https://linkedin.com/in/mariavalery', color: '#0077b5' },
    { icon: '✉️', url: 'mailto:valeryleon2107@gmail.com', color: '#ea4335' }
  ];

  return (
    <section className="min-h-screen flex items-center bg-gradient-to-br from-secondary to-accent text-white py-16 px-4 relative overflow-hidden" id="about">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-20 w-32 h-32 bg-white/10 rounded-full float"></div>
        <div className="absolute top-40 right-32 w-24 h-24 bg-white/5 rounded-full float" style={{ animationDelay: '1s' }}></div>
        <div className="absolute bottom-32 left-32 w-16 h-16 bg-white/15 rounded-full float" style={{ animationDelay: '2s' }}></div>
        <div className="absolute bottom-20 right-20 w-20 h-20 bg-white/8 rounded-full float" style={{ animationDelay: '0.5s' }}></div>
      </div>

      <div className="max-w-6xl mx-auto px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Content */}
          <div className={`text-center lg:text-left ${isVisible ? 'fade-in-left' : 'opacity-0'}`}>
            <div className="space-y-10">
              <div className="space-y-6">
                <h1 className="text-5xl lg:text-6xl font-bold mb-6 leading-tight">
                  Hi, I'm{' '}
                  <span className="gradient-text font-bold">Maria Valery</span>
                </h1>
                <h2 className="text-2xl lg:text-3xl font-normal mb-8 text-gray-200">
                  <span className="mr-2">💻</span>
                  Frontend Developer
                </h2>
              </div>

              <p className="text-lg leading-relaxed text-gray-100 max-w-2xl mx-auto lg:mx-0 mb-10">
                Frontend Developer with over 2 years of experience in creating responsive, high-performance web
                applications utilizing React.js, JavaScript, and Tailwind CSS. Demonstrated expertise in integrating REST APIs
                and optimizing UI performance to enhance user experiences. Committed to writing clean code and
                implementing scalable solutions while actively pursuing continuous learning opportunities.
              </p>

              <div className="flex gap-6 flex-wrap justify-center lg:justify-start mb-12">
                <a 
                  href="#projects" 
                  className="btn btn-primary flex items-center gap-3 px-8 py-4"
                >
                  <span>🚀</span>
                  View My Work
                </a>
                <Link 
                  to="/experience" 
                  className="btn btn-secondary flex items-center gap-3 px-8 py-4"
                >
                  <span>📈</span>
                  View Experience
                </Link>
                <a 
                  href="#contact" 
                  className="btn btn-secondary flex items-center gap-3 px-8 py-4"
                >
                  <span>📧</span>
                  Get In Touch
                </a>
              </div>

              <div className="flex justify-center lg:justify-start space-x-6">
                {socialLinks.map((social, index) => (
                  <a
                    key={index}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-14 h-14 rounded-full flex items-center justify-center text-xl transition-all duration-300 hover:scale-110 pulse-glow"
                    style={{ 
                      backgroundColor: `${social.color}20`,
                      color: social.color,
                      border: `2px solid ${social.color}40`
                    }}
                  >
                    {social.icon}
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Profile Image */}
          <div className="flex justify-center">
            <div className={`${isVisible ? 'bounce-in' : 'opacity-0'}`}>
              <div className="relative">
                <div className="w-80 h-80 rounded-full overflow-hidden border-4 border-white/30 shadow-2xl glass-effect">
                  <img 
                    src={myphoto} 
                    alt="Maria Valery" 
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="absolute -bottom-4 -right-4 w-20 h-20 bg-primary rounded-full flex items-center justify-center shadow-lg">
                  <span className="text-2xl">❤️</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2">
          <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center">
            <div className="w-1 h-3 bg-white/60 rounded-full mt-2 animate-bounce"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
