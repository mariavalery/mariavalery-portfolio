import React, { useState, useEffect } from 'react';

const Contact = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [loading, setLoading] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const socialLinks = [
    {
      name: 'GitHub',
      url: 'https://github.com/mariavalery',
      icon: '📁',
      color: '#333',
      hoverColor: '#000'
    },
    {
      name: 'LinkedIn',
      url: 'https://linkedin.com/in/mariavalery',
      icon: '💼',
      color: '#0077b5',
      hoverColor: '#005885'
    },
    {
      name: 'Email',
      url: 'mailto:valeryleon2107@gmail.com',
      icon: '✉️',
      color: '#ea4335',
      hoverColor: '#d32f2f'
    }
  ];

  const contactInfo = [
    {
      icon: '📍',
      title: 'Location',
      value: 'Chennai, India',
      color: '#52c41a'
    },
    {
      icon: '✉️',
      title: 'Email',
      value: 'valeryleon2107@gmail.com',
      color: '#1890ff',
      link: 'mailto:valeryleon2107@gmail.com'
    },
    {
      icon: '📱',
      title: 'Phone',
      value: '+91-9994207617',
      color: '#722ed1'
    }
  ];

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    // Simulate form submission
    setTimeout(() => {
      setLoading(false);
      setSubmitStatus('success');
      setFormData({ name: '', email: '', subject: '', message: '' });
      
      // Reset status after 3 seconds
      setTimeout(() => setSubmitStatus(null), 3000);
    }, 2000);
  };

  return (
    <section className="py-20 bg-white w-full" id="contact">
      <div className="max-w-6xl mx-auto px-8">
        <div className={`text-center mb-16 ${isVisible ? 'fade-in-up' : 'opacity-0'}`}>
          <h2 className="section-title">
            <span className="mr-3 text-primary">📧</span>
            Get In Touch
          </h2>
          <p className="section-subtitle">
            I'm always interested in hearing about new opportunities and exciting projects. 
            Feel free to reach out if you'd like to connect!
          </p>
        </div>
        
        <div className="grid lg:grid-cols-2 gap-16 justify-items-center">
          {/* Contact Information */}
          <div className={`${isVisible ? 'fade-in-left' : 'opacity-0'} max-w-md`}>
            <div className="card-hover bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300" style={{ borderRadius: '16px', boxShadow: '0 8px 32px rgba(0,0,0,0.1)' }}>
              <h3 className="text-2xl font-semibold text-gray-800 mb-8 text-center">
                Let's Connect
              </h3>
              
              <div className="space-y-6 mb-8">
                {contactInfo.map((info, index) => (
                  <div key={index} className="flex items-center gap-4 p-4 bg-gray-50 rounded-lg">
                    <div 
                      className="w-12 h-12 rounded-full flex items-center justify-center text-xl"
                      style={{ backgroundColor: `${info.color}20`, color: info.color }}
                    >
                      {info.icon}
                    </div>
                    <div>
                      <h4 className="font-medium text-gray-800">{info.title}</h4>
                      {info.link ? (
                        <a 
                          href={info.link}
                          className="text-primary hover:text-yellow-600 transition-colors duration-200"
                        >
                          {info.value}
                        </a>
                      ) : (
                        <p className="text-gray-600">{info.value}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              <div className="border-t pt-6">
                <h4 className="text-lg font-medium text-gray-800 mb-4 text-center">Follow Me</h4>
                <div className="flex gap-4 justify-center">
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
          </div>
          
         
        </div>
      </div>
    </section>
  );
};

export default Contact;
