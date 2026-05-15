import React, { useState, useEffect } from 'react';
import { Menu, X, ExternalLink, Github } from 'lucide-react';
import profileImg from './assets/profile.jpeg';

export default function Portfolio() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const projects = [
    {
      title: 'Movie Zone',
      description: 'Dynamic movie search app with real-time filtering and TMDB API integration. Responsive design with live movie cards.',
      tech: ['JavaScript', 'REST API', 'Responsive Design'],
      github: 'https://github.com/haneen562',
      icon: '🎬'
    },
    {
      title: 'Just For Her',
      description: 'E-commerce site for beauty brand featuring product listings, shopping cart, and checkout flow. Focus on UX and brand consistency.',
      tech: ['HTML', 'CSS', 'Flexbox', 'Grid'],
      icon: '🛍️'
    },
    {
      title: 'Auth System',
      description: 'Responsive authentication interface with real-time form validation and Local Storage for session persistence.',
      tech: ['React', 'Form Validation', 'Local Storage'],
      github: 'https://github.com/haneen562',
      icon: '🔐'
    },
    {
      title: 'Bootstrap Website',
      description: 'Multi-section responsive website using Bootstrap grid system, components, and utility classes for rapid development.',
      tech: ['Bootstrap', 'Responsive', 'Components'],
      icon: '🎨'
    },
    {
      title: 'Kasper Portfolio',
      description: 'Fully responsive personal portfolio with custom CSS animations, smooth scrolling, and mobile-first design approach.',
      tech: ['CSS', 'Animations', 'Mobile-First'],
      icon: '✨'
    }
  ];

  const skills = [
    { category: 'Languages', items: ['JavaScript (ES6+)', 'HTML5', 'CSS3'] },
    { category: 'Frameworks & Libraries', items: ['React.js', 'Bootstrap', 'Tailwind CSS'] },
    { category: 'Tools & Platforms', items: ['Git', 'GitHub', 'VS Code', 'Vercel', 'Netlify'] },
    { category: 'Concepts', items: ['Responsive Design', 'React Router', 'Context API', 'REST APIs', 'Form Validation'] }
  ];

  const scrollToSection = (section) => {
    setActiveSection(section);
    setIsMenuOpen(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-slate-50 to-slate-100">
      {/* Navigation */}
      <nav className={`fixed w-full top-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-white shadow-md' : 'bg-transparent'}`}>
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex-shrink-0">
              <span className="text-2xl font-bold text-slate-800">HN</span>
            </div>
            
            {/* Desktop Menu */}
            <div className="hidden md:flex gap-8">
              {['home', 'projects', 'skills', 'contact'].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item)}
                  className={`capitalize transition-colors duration-300 ${
                    activeSection === item
                      ? 'text-slate-800 font-semibold'
                      : 'text-slate-600 hover:text-slate-800'
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden text-slate-800"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

          {/* Mobile Menu */}
          {isMenuOpen && (
            <div className="md:hidden pb-4 space-y-2 bg-white rounded-lg shadow-lg">
              {['home', 'projects', 'skills', 'contact'].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item)}
                  className="block w-full text-left px-4 py-2 text-slate-600 hover:bg-slate-100"
                >
                  {item.charAt(0).toUpperCase() + item.slice(1)}
                </button>
              ))}
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <div className="mb-8 animate-fade-in">
            <div className="w-40 h-40 mx-auto mb-6 rounded-full overflow-hidden shadow-lg border-4 border-slate-200">
              <img 
                src="src/assets/profile.jpeg" 
                alt="Haneen Nasser" 
                className="w-full h-full object-cover"
              />
            </div>
          </div>
          <h1 className="text-5xl md:text-6xl font-bold text-slate-900 mb-4 leading-tight">
            Haneen Nasser
          </h1>
          <p className="text-2xl text-slate-700 mb-4">Front-End Developer</p>
          <p className="text-xl text-slate-600 mb-8 max-w-2xl mx-auto leading-relaxed">
            React specialist with hands-on experience building responsive web applications, APIs integration, and modern UI patterns. Currently pursuing B.Sc. in Computer Science and AI at Cairo University.
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <a
              href="mailto:haneennasser425@gmail.com"
              className="px-8 py-3 bg-slate-800 text-white rounded-lg hover:bg-slate-900 transition-colors duration-300 font-medium"
            >
              Get In Touch
            </a>
            <a
              href="https://github.com/haneen562"
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-3 border-2 border-slate-800 text-slate-800 rounded-lg hover:bg-slate-100 transition-colors duration-300 font-medium"
            >
              GitHub Profile
            </a>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-slate-900 mb-4 text-center">Featured Projects</h2>
          <p className="text-slate-600 text-center mb-12 max-w-2xl mx-auto">
            A selection of projects showcasing my skills in frontend development, UI design, and modern web technologies.
          </p>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project, idx) => (
              <div
                key={idx}
                className="group bg-slate-50 rounded-lg border border-slate-200 overflow-hidden hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
              >
                <div className="h-40 bg-gradient-to-br from-slate-200 to-slate-300 flex items-center justify-center text-6xl group-hover:scale-110 transition-transform duration-300">
                  {project.icon}
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-slate-900 mb-2">{project.title}</h3>
                  <p className="text-slate-600 mb-4 text-sm leading-relaxed">{project.description}</p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tech.map((t, i) => (
                      <span key={i} className="text-xs px-3 py-1 bg-slate-200 text-slate-700 rounded-full">
                        {t}
                      </span>
                    ))}
                  </div>
                  <div className="flex gap-3">
                    {project.link && (
                      <a href={project.link} className="flex items-center gap-2 text-slate-700 hover:text-slate-900 font-medium text-sm">
                        <ExternalLink size={16} /> Live
                      </a>
                    )}
                    {project.github && (
                      <a href={project.github} className="flex items-center gap-2 text-slate-700 hover:text-slate-900 font-medium text-sm">
                        <Github size={16} /> Code
                      </a>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-slate-50">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold text-slate-900 mb-12 text-center">Technical Skills</h2>
          
          <div className="grid md:grid-cols-2 gap-8">
            {skills.map((skillGroup, idx) => (
              <div key={idx} className="bg-white rounded-lg p-8 border border-slate-200">
                <h3 className="text-lg font-bold text-slate-900 mb-4">{skillGroup.category}</h3>
                <div className="flex flex-wrap gap-3">
                  {skillGroup.items.map((skill, i) => (
                    <div key={i} className="px-4 py-2 bg-slate-100 text-slate-700 rounded-lg text-sm font-medium">
                      {skill}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold text-slate-900 mb-12 text-center">Experience</h2>
          
          <div className="space-y-8">
            <div className="border-l-4 border-slate-800 pl-8 py-4">
              <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-3">
                <div>
                  <h3 className="text-2xl font-bold text-slate-900">Front-End Development Intern</h3>
                  <p className="text-slate-600 font-medium">Intern Intelligence</p>
                </div>
                <span className="text-slate-500 font-medium mt-2 md:mt-0">2024 · 4 Weeks</span>
              </div>
              <ul className="text-slate-700 space-y-2 text-sm">
                <li>• Built and deployed 5+ responsive multi-page interfaces using HTML5, CSS3, and vanilla JavaScript</li>
                <li>• Applied React.js and Bootstrap in real-world tasks with component-based development</li>
                <li>• Participated in structured code reviews with peers improving code quality and best practices</li>
                <li>• Delivered all tasks on schedule across structured training program</li>
              </ul>
            </div>

            <div className="border-l-4 border-slate-800 pl-8 py-4">
              <h3 className="text-2xl font-bold text-slate-900 mb-3">Education</h3>
              <p className="text-slate-700 font-medium mb-1">B.Sc. Computer Science and Artificial Intelligence</p>
              <p className="text-slate-600">Cairo University · Expected Graduation: June 2026</p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-slate-900 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-4">Let's Work Together</h2>
          <p className="text-slate-300 text-lg mb-8 max-w-2xl mx-auto">
            I'm always interested in hearing about new projects and opportunities. Feel free to reach out!
          </p>
          
          <div className="flex gap-4 justify-center flex-wrap mb-8">
            <a 
              href="mailto:haneennasser425@gmail.com" 
              className="px-8 py-3 bg-white text-slate-900 rounded-lg hover:bg-slate-100 transition-colors duration-300 font-medium"
            >
              Email Me
            </a>
            <a 
              href="https://www.linkedin.com/in/haneen-nasser-9337442b3/?lipi=urn%3Ali%3Apage%3Ad_flagship3_feed%3BH9EfiWRjTBKfgzIey58C%2FQ%3D%3D" 
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-3 border-2 border-white text-white rounded-lg hover:bg-white hover:text-slate-900 transition-colors duration-300 font-medium"
            >
              LinkedIn
            </a>
            <a 
              href="https://github.com/haneen562"
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-3 border-2 border-white text-white rounded-lg hover:bg-white hover:text-slate-900 transition-colors duration-300 font-medium"
            >
              GitHub
            </a>
          </div>

          <div className="border-t border-slate-700 pt-8">
            <p className="text-slate-400">
              © 2024 Haneen Nasser. Crafted with React, Tailwind CSS, and dedication.
            </p>
          </div>
        </div>
      </section>

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in {
          animation: fadeIn 0.6s ease-out;
        }
      `}</style>
    </div>
  );
}
