import React, { useState } from 'react';
import { Home, User, Wrench, Phone, Linkedin, Github, Mail, Code, Terminal, BookOpen, Database } from 'lucide-react';
import './Header.css';
import { PiSignature } from "react-icons/pi";

const skills = [
  { name: 'HTML', icon: <Code size={40} /> },
  { name: 'CSS', icon: <Code size={40} /> },
  { name: 'Bootstrap', icon: <Wrench size={40} /> },
  { name: 'ReactJS', icon: <Terminal size={40} /> },
  { name: 'JavaScript', icon: <Terminal size={40} /> },
  { name: 'Java', icon: <BookOpen size={40} /> },
  { name: 'MySQL', icon: <Database size={40} /> },
];

const contactInfo = {
  email: 'your.email@example.com',
  linkedin: 'https://www.linkedin.com/in/your-profile',
  github: 'https://github.com/your-profile',
};

// Main App component for the portfolio
const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // Function to scroll to a section
  const scrollToSection = (sectionId) => {
    const section = document.getElementById(sectionId);
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
      setIsMenuOpen(false); // Close menu after clicking a link
    }
  };

  return (
    <>
      {/* Header and Navbar */}
      <nav className="bg-gray-900 text-white fixed top-0 w-full z-50 shadow-lg">
        <div className="container mx-auto px-4 py-3 flex justify-between items-center">
          {/* <a href="#home" className="text-xl font-bold rounded-lg px-2 py-1 hover:bg-gray-700 transition-colors"> */}
           <PiSignature  className='sign' />
          {/* </a> */}
          
          {/* Mobile menu button */}
          <div className="md:hidden">
            <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="p-2 rounded-lg text-gray-400 hover:text-white hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-white">
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16m-7 6h7" />
              </svg>
            </button>
          </div>

          {/* Desktop navigation links
          <div className="hidden md:flex items-center space-x-4">
            <a onClick={() => scrollToSection('home')} className="flex items-center p-2 rounded-lg hover:bg-gray-700 transition-colors cursor-pointer">
              <Home className="mr-2" size={18} /> Home
            </a>
            <a onClick={() => scrollToSection('about')} className="flex items-center p-2 rounded-lg hover:bg-gray-700 transition-colors cursor-pointer">
              <User className="mr-2" size={18} /> About
            </a>
            <a onClick={() => scrollToSection('skills')} className="flex items-center p-2 rounded-lg hover:bg-gray-700 transition-colors cursor-pointer">
              <Wrench className="mr-2" size={18} /> Skills
            </a>
            <a onClick={() => scrollToSection('contact')} className="flex items-center p-2 rounded-lg hover:bg-gray-700 transition-colors cursor-pointer">
              <Phone className="mr-2" size={18} /> Contact
            </a>
            <a href={contactInfo.linkedin} target="_blank" rel="noopener noreferrer" className="p-2 rounded-lg hover:bg-gray-700 transition-colors">
              <Linkedin size={20} />
            </a>
            <a href={contactInfo.github} target="_blank" rel="noopener noreferrer" className="p-2 rounded-lg hover:bg-gray-700 transition-colors">
              <Github size={20} />
            </a>
          </div>
        </div> */}
        </div>

        {/* Mobile menu (conditional rendering) */}
        {isMenuOpen && (
          <div className="md:hidden bg-gray-800 transition-all duration-300 ease-in-out">
            <a onClick={() => scrollToSection('home')} className="block py-2 px-4 text-sm hover:bg-gray-700 transition-colors cursor-pointer">
              <Home className="inline mr-2" size={16} /> Home
            </a>
            <a onClick={() => scrollToSection('about')} className="block py-2 px-4 text-sm hover:bg-gray-700 transition-colors cursor-pointer">
              <User className="inline mr-2" size={16} /> About
            </a>
            <a onClick={() => scrollToSection('skills')} className="block py-2 px-4 text-sm hover:bg-gray-700 transition-colors cursor-pointer">
              <Wrench className="inline mr-2" size={16} /> Skills
            </a>
            <a onClick={() => scrollToSection('contact')} className="block py-2 px-4 text-sm hover:bg-gray-700 transition-colors cursor-pointer">
              <Phone className="inline mr-2" size={16} /> Contact
            </a>
            <div className="flex justify-center py-2 space-x-4 border-t border-gray-700">
              <a href={contactInfo.linkedin} target="_blank" rel="noopener noreferrer" className="p-2 rounded-lg hover:bg-gray-700 transition-colors">
                <Linkedin size={20} />
              </a>
              <a href={contactInfo.github} target="_blank" rel="noopener noreferrer" className="p-2 rounded-lg hover:bg-gray-700 transition-colors">
                <Github size={20} />
              </a>
            </div>
          </div>
        )}
      </nav>

      {/* Main content sections */}
      <main className="pt-20">
        {/* Home Section (Hero) */}
        <section id="home" className="bg-gradient-to-br from-blue-500 to-purple-600 text-white min-h-screen flex items-center justify-center">
          <div className="container mx-auto text-center p-8">
            <div className="relative inline-block mb-8">
              <img
                src="https://placehold.co/200x200/cccccc/000000?text=Profile"
                alt="Logashree Soundhararajan"
                className="rounded-full w-48 h-48 object-cover border-4 border-white shadow-xl"
              />
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold mb-4 animate-fadeIn">
              Logashree Soundhararajan
            </h1>
            <p className="text-xl sm:text-2xl font-light opacity-90 mb-8 animate-fadeIn-delay">
              Java FullStack Developer
            </p>
          </div>
        </section>

        {/* About Section */}
        <section id="about" className="py-20 bg-gray-100">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-800 mb-8">About Me</h2>
            <p className="max-w-3xl mx-auto text-lg text-gray-700 leading-relaxed">
              I am a passionate and dedicated Java FullStack Developer with a strong foundation in building dynamic and responsive web applications. With a focus on clean code and efficient solutions, I enjoy tackling complex challenges and continuously learning new technologies. My expertise spans both front-end development using modern frameworks like React and back-end services with Java, allowing me to create seamless, end-to-end experiences. I am committed to delivering high-quality, scalable, and user-centric software.
            </p>
          </div>
        </section>

        {/* Skills Section */}
        <section id="skills" className="py-20 bg-white">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-800 mb-12">My Skills</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-6">
              {skills.map((skill, index) => (
                <div key={index} className="flex flex-col items-center p-6 bg-gray-50 rounded-lg shadow-md transition-transform transform hover:scale-105">
                  <div className="text-blue-600 mb-4">
                    {skill.icon}
                  </div>
                  <h5 className="text-lg font-semibold text-gray-700">{skill.name}</h5>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="py-20 bg-gray-100">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-800 mb-12">Contact</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
              <div className="p-6 bg-white rounded-lg shadow-md transition-transform transform hover:scale-105">
                <a href={`mailto:${contactInfo.email}`} className="flex flex-col items-center">
                  <div className="text-purple-600 mb-4">
                    <Mail size={40} />
                  </div>
                  <h5 className="text-xl font-semibold text-gray-700">Email</h5>
                  <p className="text-gray-500 mt-1">{contactInfo.email}</p>
                </a>
              </div>
              <div className="p-6 bg-white rounded-lg shadow-md transition-transform transform hover:scale-105">
                <a href={contactInfo.linkedin} target="_blank" rel="noopener noreferrer" className="flex flex-col items-center">
                  <div className="text-blue-600 mb-4">
                    <Linkedin size={40} />
                  </div>
                  <h5 className="text-xl font-semibold text-gray-700">LinkedIn</h5>
                  <p className="text-gray-500 mt-1">Your LinkedIn Profile</p>
                </a>
              </div>
              <div className="p-6 bg-white rounded-lg shadow-md transition-transform transform hover:scale-105">
                <a href={contactInfo.github} target="_blank" rel="noopener noreferrer" className="flex flex-col items-center">
                  <div className="text-gray-800 mb-4">
                    <Github size={40} />
                  </div>
                  <h5 className="text-xl font-semibold text-gray-700">GitHub</h5>
                  <p className="text-gray-500 mt-1">your-github-profile</p>
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-gray-900 text-white text-center py-6">
        <p className="text-sm">
          &copy; {new Date().getFullYear()} Logashree Soundhararajan. All Rights Reserved.
        </p>
      </footer>
    </>
  );
};

export default Header;
