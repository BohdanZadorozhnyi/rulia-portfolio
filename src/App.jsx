import React, { useEffect, useState } from 'react';
import Scene3D from './Scene3D';
import './App.css';
import './index.css';

const translations = {
  en: {
    navWork: 'Work',
    navExpertise: 'Expertise',
    navAbout: 'About',
    navTalk: "Let's Talk",
    heroCrafting: 'Crafting',
    heroMotion: 'Motion',
    heroMoves: 'That Moves',
    heroSubtitle: 'Award-winning motion designer blending 3D depth with ultra-modern minimalist aesthetics. Elevating brands through state-of-the-art cinematic visuals.',
    heroBtnShowreel: 'View Showreel',
    heroBtnExplore: 'Explore Work',
    worksSelect: 'Select',
    worksWorks: 'Works',
    worksDesc: 'A collection of recent cinematic sequences and dynamic interface explorations.',
    worksBtnView: 'View Project',
    worksProjAlpha: 'Project Alpha',
    worksProjQuery: '3D Animation / Compositing',
    expMy: 'My',
    expExpertise: 'Expertise',
    expDesc: 'Specializing in creating high-end, immersive digital experiences tailored to modern brands. Focusing on depth, light, and fluid motion.',
    expItem1: 'After Effects',
    expItem1Desc: 'Motion design, advanced compositing, and visual effects',
    expItem2: 'Blender',
    expItem2Desc: '3D modeling, lighting, materials, and rendering',
    expItem3: 'AI Tools',
    expItem3Desc: 'Generative concepts, Midjourney, Stable Diffusion',
    footReady: 'Ready to',
    footCollab: 'Collaborate?',
    footBtn: 'Start a Project'
  },
  uk: {
    navWork: 'Роботи',
    navExpertise: 'Експертиза',
    navAbout: 'Про мене',
    navTalk: 'Зв\'язатися',
    heroCrafting: 'Створюю',
    heroMotion: 'Рух',
    heroMoves: 'Що Захоплює',
    heroSubtitle: 'Відзначений нагородами моушн-дизайнер, який поєднує 3D-глибину з мінімалістичною естетикою. Підвищуємо впізнаваність брендів завдяки кінематографічним візуальним ефектам.',
    heroBtnShowreel: 'Шоуріл',
    heroBtnExplore: 'Огляд Робіт',
    worksSelect: 'Вибрані',
    worksWorks: 'Роботи',
    worksDesc: 'Колекція нещодавніх кінематографічних послідовностей та досліджень динамічних інтерфейсів.',
    worksBtnView: 'Проєкт',
    worksProjAlpha: 'Проєкт Альфа',
    worksProjQuery: '3D Анімація / Композитинг',
    expMy: 'Моя',
    expExpertise: 'Експертиза',
    expDesc: 'Спеціалізуюсь на створенні висококласних, імерсивних цифрових рішень для сучасних брендів. Основний фокус на глибині, світлі та плавній моториці.',
    expItem1: 'After Effects',
    expItem1Desc: 'Моушн-дизайн, складний композитинг та візуальні ефекти',
    expItem2: 'Blender',
    expItem2Desc: '3D моделювання, освітлення, матеріали та рендеринг',
    expItem3: 'Штучний Інтелект (AI)',
    expItem3Desc: 'Генеративні концепти, Midjourney, Stable Diffusion',
    footReady: 'Готові до',
    footCollab: 'Співпраці?',
    footBtn: 'Почати Проєкт'
  }
};

const projectsData = [
  { id: 1, title: 'Project 05', videoSrc: '/05.mp4', tags: 'Motion / 3D' },
  { id: 2, title: 'Project 08', videoSrc: '/08.mp4', tags: 'Animation / Design' },
  { id: 3, title: '18-03 Color', videoSrc: '/18-03_color.mp4', tags: 'Compositing' },
  { id: 4, title: '22-05 Series', videoSrc: '/22-05_1.mp4', tags: 'Visual Effects' },
  { id: 5, title: 'Concept 9677', videoSrc: '/IMG_9677.MP4', tags: 'Abstract 3D' },
  { id: 6, title: 'Concept 9905', videoSrc: '/IMG_9905.MP4', tags: 'Experimental' }
];

function App() {
  const [scrolled, setScrolled] = useState(false);
  const [scrollY, setScrollY] = useState(0);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [cursorHovered, setCursorHovered] = useState(false);
  const [language, setLanguage] = useState('en');
  const [theme, setTheme] = useState('dark');
  const [selectedVideo, setSelectedVideo] = useState(null);

  const t = translations[language];

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  // Toggle body class and native cursor when modal is open
  useEffect(() => {
    if (selectedVideo) {
      document.body.classList.add('modal-open');
    } else {
      document.body.classList.remove('modal-open');
    }
  }, [selectedVideo]);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
      setScrollY(window.scrollY);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({
        x: e.clientX,
        y: e.clientY
      });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // Intersection Observer for fade-in elements
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    }, { threshold: 0.1 });

    document.querySelectorAll('.fade-in-section').forEach(el => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <div className="app-wrapper">
      {/* Custom Cursor - Hides when modal is open */}
      {!selectedVideo && (
        <div
          className={`custom-cursor glass ${cursorHovered ? 'hovered' : ''}`}
          style={{
            left: `${mousePosition.x}px`,
            top: `${mousePosition.y}px`
          }}
        ></div>
      )}

      {/* Background Decorators with Parallax Effect */}
      <div className="bg-glow glow-1" style={{ transform: `translateY(${scrollY * 0.5}px)` }}></div>
      <div className="bg-glow glow-2" style={{ transform: `translateY(${scrollY * -0.3}px)` }}></div>
      <div className="bg-glow glow-3" style={{ transform: `translateY(${scrollY * 0.2}px)` }}></div>

      {/* Navigation */}
      <nav className={`navbar ${scrolled ? 'nav-scrolled' : ''}`}>
        <div className="container nav-container">
          <a href="#" className="brand" onMouseEnter={() => setCursorHovered(true)} onMouseLeave={() => setCursorHovered(false)}>
            <span className="text-accent">R</span>ulia
          </a>
          <ul className="nav-links">
            <li><a href="#work" onMouseEnter={() => setCursorHovered(true)} onMouseLeave={() => setCursorHovered(false)}>{t.navWork}</a></li>
            <li><a href="#expertise" onMouseEnter={() => setCursorHovered(true)} onMouseLeave={() => setCursorHovered(false)}>{t.navExpertise}</a></li>
            <li><a href="#about" onMouseEnter={() => setCursorHovered(true)} onMouseLeave={() => setCursorHovered(false)}>{t.navAbout}</a></li>
          </ul>
          <div className="nav-actions" style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
            <button
              onClick={() => setLanguage(lang => lang === 'en' ? 'uk' : 'en')}
              className="lang-toggle"
              style={{ background: 'transparent', border: 'none', color: 'var(--text-secondary)', cursor: 'none', fontWeight: 600, fontSize: '0.875rem' }}
              onMouseEnter={() => setCursorHovered(true)}
              onMouseLeave={() => setCursorHovered(false)}
            >
              {language === 'en' ? 'UK' : 'EN'}
            </button>
            <button
              onClick={() => setTheme(t => t === 'dark' ? 'light' : 'dark')}
              className="theme-toggle"
              style={{ background: 'transparent', border: 'none', color: 'var(--text-secondary)', cursor: 'none', fontWeight: 600, fontSize: '0.875rem' }}
              onMouseEnter={() => setCursorHovered(true)}
              onMouseLeave={() => setCursorHovered(false)}
            >
              {theme === 'dark' ? '☀' : '☾'}
            </button>
            <a href="https://t.me/rulia1" target="_blank" rel="noopener noreferrer" className="btn btn-primary nav-btn" onMouseEnter={() => setCursorHovered(true)} onMouseLeave={() => setCursorHovered(false)}>{t.navTalk}</a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <header className="hero section">
        <div className="container hero-container" style={{ transform: `translateY(${scrollY * 0.15}px)` }}>
          <div className="hero-content">
            <h1 className="animate-fade-up">
              {t.heroCrafting} <span className="text-accent">{t.heroMotion}</span> <br />
              {t.heroMoves}
            </h1>
            <p className="animate-fade-up stagger-1 hero-subtitle">
              {t.heroSubtitle}
            </p>
            <div className="hero-actions animate-fade-up stagger-2">
              <a href="#work" className="btn btn-primary" onMouseEnter={() => setCursorHovered(true)} onMouseLeave={() => setCursorHovered(false)}>{t.heroBtnShowreel}</a>
              <a href="#about" className="btn btn-outline" onMouseEnter={() => setCursorHovered(true)} onMouseLeave={() => setCursorHovered(false)}>{t.heroBtnExplore}</a>
            </div>
          </div>

          <div className="hero-video-wrapper animate-fade-up stagger-3" onMouseEnter={() => setCursorHovered(true)} onMouseLeave={() => setCursorHovered(false)}>
            <div className="hero-video-container glass" style={{ transform: `translateY(${scrollY * 0.05}px) rotateY(-15deg) rotateX(5deg)` }}>
              <div className="play-button-overlay">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <polygon points="5 3 19 12 5 21 5 3"></polygon>
                </svg>
              </div>
              <Scene3D theme={theme} />
              <div className="video-shimmer"></div>
            </div>
          </div>
        </div>
      </header>

      {/* Selected Works Grid */}
      <section id="work" className="portfolio section fade-in-section">
        <div className="container">
          <div className="section-header">
            <h2>{t.worksSelect} <span className="text-accent">{t.worksWorks}</span></h2>
            <p>{t.worksDesc}</p>
          </div>

          <div className="portfolio-grid">
            {projectsData.map((project) => (
              <div key={project.id} className="portfolio-card glass glass-card">
                <div
                  className="card-image-wrap"
                  onClick={() => setSelectedVideo(project.videoSrc)}
                  onMouseEnter={() => setCursorHovered(true)}
                  onMouseLeave={() => setCursorHovered(false)}
                  style={{ cursor: 'none' }}
                >
                  <video
                    src={project.videoSrc}
                    className="card-video"
                    autoPlay
                    loop
                    muted
                    playsInline
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                  />
                  <div className="card-overlay">
                    <span className="view-project">{t.worksBtnView}</span>
                  </div>
                </div>
                <div className="card-content">
                  <h3>{project.title}</h3>
                  <p>{project.tags}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Expertise / Services */}
      <section id="expertise" className="expertise section fade-in-section">
        <div className="container">
          <div className="expertise-grid">
            <div className="expertise-text">
              <h2>{t.expMy} <span className="text-accent">{t.expExpertise}</span></h2>
              <p>{t.expDesc}</p>

              <ul className="expertise-list">
                <li className="glass">
                  <h4>{t.expItem1}</h4>
                  <p>{t.expItem1Desc}</p>
                </li>
                <li className="glass">
                  <h4>{t.expItem2}</h4>
                  <p>{t.expItem2Desc}</p>
                </li>
                <li className="glass">
                  <h4>{t.expItem3}</h4>
                  <p>{t.expItem3Desc}</p>
                </li>
              </ul>
            </div>

            <div className="expertise-visual glass glass-card">
              <div className="abstract-shape-container">
                <div className="abstract-shape shape-1"></div>
                <div className="abstract-shape shape-2"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer id="contact" className="footer section fade-in-section">
        <div className="container footer-container glass">
          <div className="footer-top">
            <h2>{t.footReady} <br /><span className="text-accent">{t.footCollab}</span></h2>
            <a href="https://t.me/rulia1" target="_blank" rel="noopener noreferrer" className="btn btn-primary mt-4" onMouseEnter={() => setCursorHovered(true)} onMouseLeave={() => setCursorHovered(false)}>{t.footBtn}</a>
          </div>
          <div className="footer-bottom">
            <p className="brand"><span className="text-accent">R</span>ulia &copy; {new Date().getFullYear()}</p>
            <div className="social-links">
              <a href="#" onMouseEnter={() => setCursorHovered(true)} onMouseLeave={() => setCursorHovered(false)}>Twitter</a>
              <a href="#" onMouseEnter={() => setCursorHovered(true)} onMouseLeave={() => setCursorHovered(false)}>Instagram</a>
              <a href="#" onMouseEnter={() => setCursorHovered(true)} onMouseLeave={() => setCursorHovered(false)}>LinkedIn</a>
              <a href="#" onMouseEnter={() => setCursorHovered(true)} onMouseLeave={() => setCursorHovered(false)}>Behance</a>
            </div>
          </div>
        </div>
      </footer>

      {/* Video Modal */}
      {selectedVideo && (
        <div className="video-modal glass" onClick={() => setSelectedVideo(null)}>
          <button className="close-modal" onClick={() => setSelectedVideo(null)} onMouseEnter={() => setCursorHovered(true)} onMouseLeave={() => setCursorHovered(false)}>×</button>
          <div className="video-modal-content" onClick={(e) => e.stopPropagation()}>
            <video src={selectedVideo} controls autoPlay className="full-video" />
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
