import React, { useState, useEffect } from 'react';
import Lenis from '@studio-freight/lenis';
import feather from 'feather-icons';

// Smooth Scroll Setup (Lenis)
function useLenis() {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      direction: 'vertical',
      gestureDirection: 'vertical',
      smooth: true,
      mouseMultiplier: 1,
      smoothTouch: false,
      touchMultiplier: 2,
      infinite: false,
    });

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, []);
}

// Reveal Animation Hook
function useReveal() {
  useEffect(() => {
    const observerOptions = {
      root: null,
      rootMargin: '0px',
      threshold: 0.15
    };

    const observer = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-revealed');
          observer.unobserve(entry.target);
        }
      });
    }, observerOptions);

    document.querySelectorAll('.reveal-up, .reveal-fade, .reveal-left, .reveal-right').forEach((el) => {
      observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);
}

function NavBar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="container nav-inner">
        <a href="#hero" className="nav-logo">Maisha.</a>
        <div className="nav-links">
          <a href="#about" className="nav-link">About</a>
          <a href="#expertise" className="nav-link">Expertise</a>
          <a href="#projects" className="nav-link">Work</a>
          <a href="#contact" className="nav-link">Contact</a>
        </div>
      </div>
    </nav>
  );
}

function HeroSection() {
  return (
    <section id="hero" className="section hero">
      <div className="hero-background"></div>
      <div className="container hero-content">
        <div className="hero-text-box reveal-up">
          <h1 className="hero-title">
            Hi, I’m Maisha Rahman.
          </h1>
          <p className="hero-role">
            Computer Science & Engineering Student.
          </p>
          <div className="hero-actions">
            <a href="#projects" className="btn btn-primary">View Case Studies</a>
            <a href="#contact" className="btn btn-outline">Contact Me</a>
          </div>
        </div>
      </div>
    </section>
  );
}

function AboutSection() {
  return (
    <section id="about" className="section about">
      <div className="container about-container">
        <div className="about-content reveal-up">
          <h2 className="section-heading">About Me</h2>
          <div className="about-text-container">
            <p className="about-text">
              I am a Computer Science and Engineering student with a strong interest in Machine Learning and software development. My approach to technology is structured, analytical, and detail-oriented.
            </p>
            <p className="about-text">
              I focus on building efficient systems, writing clean code, and solving real world problems through intelligent solutions. I believe that simplicity, clarity, and precision define great engineering.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function ExpertiseSection() {
  const expertise = [
    {
      title: "Machine Learning",
      icon: "cpu",
      skills: ["Model development", "Data preprocessing", "Evaluation strategies"]
    },
    {
      title: "Software Development",
      icon: "code",
      skills: ["Structured coding", "Algorithm design", "Problem solving"]
    },
    {
      title: "Web Technologies",
      icon: "layout",
      skills: ["Front-end structure", "Responsive layouts", "UI precision"]
    }
  ];

  return (
    <section id="expertise" className="section expertise">
      <div className="container">
        <div className="section-header reveal-up">
          <h2 className="section-heading">Core Capabilities</h2>
          <p className="section-subtext">A focused skill set oriented around modern technology frameworks and data science.</p>
        </div>
        <div className="expertise-grid">
          {expertise.map((item, index) => (
            <div key={index} className="expertise-card reveal-up" style={{ transitionDelay: `${index * 0.1}s` }}>
              <div className="expertise-icon"><i data-feather={item.icon}></i></div>
              <h3 className="expertise-category">{item.title}</h3>
              <ul className="expertise-skills">
                {item.skills.map((skill, i) => (
                  <li key={i}>{skill}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ProjectsSection() {
  const projects = [
    {
      title: "Misinformation Detection System",
      description: "An intelligent classification model engineered to detect misinformation with high precision using Natural Language Processing.",
      tech: ["Python", "Scikit-learn", "TF-IDF"]
    },
    {
      title: "Scalable Task Architecture",
      description: "A high-performance RESTful API built for fast, structured data processing at scale.",
      tech: ["Node.js", "Express", "MongoDB"]
    },
    {
      title: "Advanced Vision Analyzer",
      description: "A multi-layered neural network implementing state-of-the-art computer vision to analyze and abstract visual data.",
      tech: ["TensorFlow", "Keras", "OpenCV"]
    }
  ];

  return (
    <section id="projects" className="section projects">
      <div className="container">
        <div className="section-header reveal-up">
          <h2 className="section-heading">Selected Projects</h2>
        </div>
        <div className="projects-grid">
          {projects.map((project, index) => (
            <div key={index} className="project-card reveal-up">
              <div className="project-content">
                <h3 className="project-title">{project.title}</h3>
                <p className="project-desc">{project.description}</p>
                <div className="project-tech-list">
                  {project.tech.map((t, i) => <span key={i} className="tech-badge">{t}</span>)}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function AcademicSection() {
  return (
    <section id="academic" className="section academic">
      <div className="container">
        <div className="academic-box reveal-fade">
          <h2 className="section-heading centered">Research & Academic</h2>
          <p className="academic-text">
            My academic work focuses on the practical application of machine learning models for text classification. I have explored and compared multiple algorithms, carefully evaluating their performance to understand strengths, limitations, and real-world applicability.
          </p>
        </div>
      </div>
    </section>
  );
}

function ContactSection() {
  return (
    <section id="contact" className="section contact">
      <div className="container">
        <div className="contact-wrapper reveal-up">
          <div className="contact-info">
            <h2 className="section-heading">Get in Touch</h2>
            <p className="contact-subtext">If you would like to discuss a project, academic collaboration, or just say hi, feel free to send a message.</p>

            <div className="contact-methods">
              <div className="method">
                <i data-feather="mail"></i>
                <span>maisha.mu40@gmail.com</span>
              </div>
              <div className="method">
                <i data-feather="map-pin"></i>
                <span>Sylhet, Bangladesh</span>
              </div>
            </div>
          </div>

          <div className="contact-form-container">
            <form className="contact-form" onSubmit={(e) => { e.preventDefault(); alert('Message sent!'); }}>
              <div className="form-group">
                <label htmlFor="name">Name</label>
                <input type="text" id="name" placeholder="John Doe" required />
              </div>
              <div className="form-group">
                <label htmlFor="email">Email</label>
                <input type="email" id="email" placeholder="john@example.com" required />
              </div>
              <div className="form-group">
                <label htmlFor="message">Message</label>
                <textarea id="message" rows="4" placeholder="How can we work together?" required></textarea>
              </div>
              <button type="submit" className="btn btn-primary full-width">Send Message</button>
            </form>
          </div>
        </div>

        <footer className="footer reveal-fade">
          <div className="footer-content">
            <p className="copyright">&copy; {new Date().getFullYear()} Maisha Rahman. All rights reserved.</p>
            <div className="footer-links">
              <a href="#" className="social-link"><i data-feather="linkedin"></i></a>
              <a href="#" className="social-link"><i data-feather="github"></i></a>
              <a href="#" className="social-link"><i data-feather="twitter"></i></a>
            </div>
          </div>
        </footer>
      </div>
    </section>
  );
}

export default function App() {
  useLenis();
  useReveal();

  // Initialize Feather Icons
  useEffect(() => {
    if (feather) {
      feather.replace();
    }
  });

  return (
    <React.Fragment>
      <NavBar />
      <HeroSection />
      <AboutSection />
      <ExpertiseSection />
      <ProjectsSection />
      <AcademicSection />
      <ContactSection />
    </React.Fragment>
  );
}
