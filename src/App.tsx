import { useState, useEffect } from 'react';
import { Download, Linkedin, Globe, Moon, Sun, Github } from 'lucide-react'; // Need lucide-react
import Roller from './Roller'
import DataPanel from './DataPanel'
import cvEng from './assets/EraycanCobanCVEng.pdf';
import cvTr from './assets/EraycanCobanTr.pdf';
import './App.css'

export type Language = 'en' | 'tr';
export type Theme = 'light' | 'dark';
export type CategoryID = 'SYSTEM_INFO' | 'TECH_STACK' | 'PROJECT_LOGS' | 'OPERATIONAL_HISTORY' | 'ACADEMIC_RECORD';

const getInitialTheme = (): Theme => {
  if (typeof window !== 'undefined' && window.matchMedia('(prefers-color-scheme: dark)').matches) {
    return 'dark';
  }
  return 'light';
};

const getInitialLang = (): Language => {
  if (typeof navigator !== 'undefined' && navigator.language.toLowerCase().startsWith('tr')) {
    return 'tr';
  }
  return 'en';
};

function App() {
  const [theme, setTheme] = useState<Theme>(getInitialTheme);
  const [lang, setLang] = useState<Language>(getInitialLang);
  const [selectedCategory, setSelectedCategory] = useState<CategoryID>('SYSTEM_INFO');

  // Theme Sync
  useEffect(() => {
    document.documentElement.className = theme;
  }, [theme]);

  const toggleTheme = () => setTheme(prev => prev === 'light' ? 'dark' : 'light');
  const toggleLang = () => setLang(prev => prev === 'tr' ? 'en' : 'tr');

  return (
    <div className={`app-wrapper ${theme}`}>
      <nav className="cyber-nav">
        <div className="nav-group">
          <button onClick={toggleLang} className="cyber-btn icon-btn" title="Toggle Language">
            <Globe size={18} /> {lang.toUpperCase()}
          </button>
          <button onClick={toggleTheme} className="cyber-btn icon-btn" title="Toggle Theme">
            {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
          </button>
        </div>
        <div className="nav-group">
          <a href="https://github.com/eraycancoban" target="_blank" rel="noopener noreferrer" className="cyber-btn icon-btn">
            <Github size={18} />
          </a>
          <a href="https://www.linkedin.com/in/eraycan-%C3%A7oban-a17460200/" target="_blank" rel="noopener noreferrer" className="cyber-btn icon-btn">
            <Linkedin size={18} />
          </a>
          <a href={lang === 'en' ? cvEng : cvTr} download={lang === 'en' ? "Eraycan_Coban_CV_Eng.pdf" : "Eraycan_Coban_CV_Tr.pdf"} className="cyber-btn icon-btn outline">
            <Download size={18} /> {lang === 'tr' ? 'CV İNDİR' : 'GET CV'}
          </a>
        </div>
      </nav>

      <main className="main-content">
        <Roller 
          selectedCategory={selectedCategory} 
          onSelectCategory={setSelectedCategory} 
        />
        <DataPanel 
          selectedCategory={selectedCategory} 
          lang={lang}
        />
      </main>
    </div>
  )
}

export default App;
