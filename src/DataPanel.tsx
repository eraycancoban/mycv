import React, { useState } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Github } from 'lucide-react'; // Added Github icon
import type { Variants } from 'framer-motion';
import type { CategoryID, Language } from './App';
import './DataPanel.css';

interface DataPanelProps {
  selectedCategory: CategoryID;
  lang: Language;
}

const DataPanel: React.FC<DataPanelProps> = ({ selectedCategory, lang }) => {
  const [expandedProject, setExpandedProject] = useState<string | null>(null);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const panelVariants: Variants = {
    hidden: { opacity: 0, x: 20, filter: 'blur(5px)' },
    visible: { 
      opacity: 1, 
      x: 0, 
      filter: 'blur(0px)',
      transition: { duration: 0.4, ease: "easeOut" }
    },
    exit: { 
      opacity: 0, 
      x: -20, 
      filter: 'blur(5px)', 
      transition: { duration: 0.2 } 
    }
  };

  const t = {
    SYSTEM_INFO: lang === 'tr' ? 'Hakkımda // System_Info' : 'About // System_Info',
    TECH_STACK: lang === 'tr' ? 'Yetkinlikler // Tech_Stack' : 'Skills // Tech_Stack',
    PROJECT_LOGS: lang === 'tr' ? 'Portfolyo // Project_Logs' : 'Portfolio // Project_Logs',
    OPERATIONAL_HISTORY: lang === 'tr' ? 'İş Deneyimi // Op_History' : 'Experience // Op_History',
    ACADEMIC_RECORD: lang === 'tr' ? 'Eğitim // Academic_Record' : 'Education // Academic_Record',
  };

  const renderContent = () => {
    switch (selectedCategory) {
      case 'SYSTEM_INFO':
        return (
          <div className="text-jetbrains">
            <h2 className="title-orbitron">{t.SYSTEM_INFO}</h2>
            <div className="spec-card">
              <p><strong>{lang === 'tr' ? 'İsim/Unvan:' : 'Name/Title:'}</strong> Eraycan Çoban – Information Systems Engineer</p>
              <p><strong>{lang === 'tr' ? 'Özet:' : 'Summary:'}</strong> {lang === 'tr' ? 'Backend geliştirme ve Yapay Zeka odaklı, ölçeklenebilir çözümler üreten mühendis.' : 'Information Systems Engineer focused on Backend development and scalable AI solutions.'}</p>
              <p><strong>{lang === 'tr' ? 'Lokasyon:' : 'Location:'}</strong> {lang === 'tr' ? 'İstanbul, Türkiye' : 'Istanbul, Turkey'}</p>
            </div>
            <div className="spec-card">
              <p><strong>[ Comm-Link ]</strong></p>
              <p> GitHub: github.com/eraycancoban</p>
              <p> LinkedIn: linkedin.com/in/eraycancoban</p>
              <p> Email: eraycancoban@gmail.com</p>
            </div>
          </div>
        );

      case 'TECH_STACK':
        return (
          <div className="text-jetbrains">
            <h2 className="title-orbitron">{t.TECH_STACK}</h2>
            <div className="spec-card tech-bar-container">
              <span className="tech-bar-title">Backend Engine:</span> Node.js, PHP, Python (AI/ML), MySQL, Neo4j
            </div>
            <div className="spec-card tech-bar-container">
              <span className="tech-bar-title">AI Logic:</span> Time Series Forecasting, Predictive Modeling
            </div>
            <div className="spec-card tech-bar-container">
              <span className="tech-bar-title">Mobility:</span> Flutter, React, Firebase
            </div>
            <div className="spec-card tech-bar-container">
              <span className="tech-bar-title">Infrastructure:</span> Docker, AWS, Git
            </div>
          </div>
        );

      case 'PROJECT_LOGS': {
        const projects = [
          {
            id: 'biletlik',
            title: 'BILETLIK',
            shortDesc: lang === 'tr' ? 'Bilet satış sitesi.' : 'Ticket Sale Site.',
            longDesc: lang === 'tr' ? 'React, Node.js ve MySQL kullanılarak geliştirilmiş otobüs bilet satış platformu.' : 'Bus ticket sales platform developed using React, Node.js, and MySQL.',
            tech: ['React', 'Node.js', 'MySQL'],
            github: 'https://github.com/kagantemizkan/biletlik-react-app',
            image: 'https://i.imgur.com/Wr8Mjlv.jpeg'
          },
          {
            id: 'kou',
            title: 'KOU SYLLABUS',
            shortDesc: lang === 'tr' ? 'Welsh-Powell algoritması tabanlı otomatik ders programı sistemi.' : 'Automated curriculum scheduling system based on Welsh-Powell algorithm.',
            longDesc: lang === 'tr' ? 'React, Node.js ve MySQL ile geliştirilmiş full-stack uygulama. Üniversite bölümlerinin çakışmayan ders programları üretmesini sağlamak için Graph Coloring algoritmaları kullanır.' : 'Full-stack application developed with React, Node.js, and MySQL. Uses Graph Coloring algorithms to ensure university departments generate non-overlapping course schedules.',
            tech: ['React', 'Node.js', 'MySQL', 'Express', 'Graph Theory'],
            github: 'https://github.com/kagantemizkan/kou-syllabus',
            image: 'https://i.imgur.com/dj0ckIz.png'
          },
          {
            id: 'kouturizm',
            title: 'KOU TURIZM',
            shortDesc: lang === 'tr' ? 'Otobüs bileti rezervasyon sistemi.' : 'Bus ticket booking system.',
            longDesc: lang === 'tr' ? 'PHP, MySQL ve React kullanılarak geliştirilmiş otobüs bilet otomasyonu ve yönetim paneli.' : 'Bus ticket automation and management panel developed using PHP, MySQL, and React.',
            tech: ['PHP', 'MySQL', 'React'],
            github: 'https://github.com/kagantemizkan/kocaeli-turizm',
            image: 'https://i.imgur.com/KUxSnYY.jpeg'
          },
          {
            id: 'ifridge',
            title: 'IFRIDGE',
            shortDesc: lang === 'tr' ? 'Yapay zeka entegreli yemek tarifi ve envanter yönetim uygulaması.' : 'Item list and recipe application.',
            longDesc: lang === 'tr' ? 'Flutter ve Firebase kullanılarak geliştirildi. Makine öğrenmesi ile kullanıcıların sahip olduğu malzemelere göre tarif önerir.' : 'Developed using Flutter and Firebase. Uses machine learning to suggest recipes based on ingredients the user has.',
            tech: ['Flutter', 'Firebase', 'Machine Learning', 'Dart'],
            github: 'https://github.com/eraycancoban/ifridge?tab=readme-ov-file',
            image: 'https://imgur.com/VXr7LiY.png'
          },
          {
            id: 'ai',
            title: 'AI ANALYSIS',
            shortDesc: lang === 'tr' ? 'Gelecek trendleri için zaman serisi tahminleme modelleri.' : 'Time series forecasting models for future trends.',
            longDesc: lang === 'tr' ? 'Python ve scikit-learn kullanarak finansal ve meteorolojik veriler üzerinde ARIMA ve LSTM modelleri geliştirilmiştir.' : 'ARIMA and LSTM models developed on financial and meteorological data using Python and scikit-learn.',
            tech: ['Python', 'TensorFlow', 'scikit-learn', 'Pandas'],
            github: 'https://github.com/eraycancoban'
          }
        ];

        return (
          <div className="text-jetbrains">
            <h2 className="title-orbitron">{t.PROJECT_LOGS}</h2>
            {projects.map((proj) => {
              const isExpanded = expandedProject === proj.id;
              
              return (
                <motion.div
                  layout
                  key={proj.id}
                  onClick={() => setExpandedProject(isExpanded ? null : proj.id)}
                  className={`spec-card interactive-card ${isExpanded ? 'expanded' : ''}`}
                  initial={{ borderRadius: 8 }}
                >
                  <motion.h3 layout="position" className="tech-bar-title text-lg">
                    {proj.title}
                  </motion.h3>
                  
                  <motion.p layout="position" style={{ margin: 0 }}>
                    {proj.shortDesc}
                  </motion.p>

                  <AnimatePresence>
                    {isExpanded && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.3 }}
                        style={{ overflow: 'hidden', marginTop: '1rem' }}
                      >
                        {proj.image && (
                          <motion.div 
                            className="project-image-container" 
                            style={{ margin: '1rem 0', borderRadius: '8px', overflow: 'hidden', border: '1px solid var(--border)', display: 'flex', justifyContent: 'center' }}
                          >
                            <img 
                              src={proj.image} 
                              alt={`${proj.title} Preview`} 
                              style={{ height: '200px', width: 'auto', objectFit: 'contain', cursor: 'zoom-in' }} 
                              onClick={(e) => {
                                e.stopPropagation();
                                setSelectedImage(proj.image || null);
                              }}
                            />
                          </motion.div>
                        )}
                        <p style={{ color: 'var(--text-secondary)' }}>{proj.longDesc}</p>
                        
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '1.5rem' }}>
                          <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                            {proj.tech.map((t) => (
                              <span key={t} className="tech-badge">{t}</span>
                            ))}
                          </div>
                          
                          {proj.github && (
                            <a 
                              href={proj.github} 
                              target="_blank" 
                              rel="noopener noreferrer"
                              className="cyber-btn icon-btn"
                              style={{ padding: '0.4rem 0.8rem', fontSize: '0.8rem' }}
                              onClick={(e) => e.stopPropagation()} // Prevent card toggle on link click
                            >
                              <Github size={16} /> GitHub
                            </a>
                          )}
                        </div>
                        
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </div>
        );
      }

      case 'OPERATIONAL_HISTORY':
        return (
          <div className="text-jetbrains">
            <h2 className="title-orbitron">{t.OPERATIONAL_HISTORY}</h2>
            <div className="spec-card">
              <h3 className="tech-bar-title">Carrefoursa</h3>
              <p><strong>{lang === 'tr' ? 'Pozisyon:' : 'Role:'}</strong> {lang === 'tr' ? 'Uzun Dönem BT Stajyeri' : 'Long-term IT Intern'}</p>
              <p><strong>{lang === 'tr' ? 'Tarih:' : 'Date:'}</strong> {lang === 'tr' ? 'Şubat 2025 - Temmuz 2025' : 'Feb 2025 - Jul 2025'}</p>
              <p><strong>{lang === 'tr' ? 'Görevler:' : 'Tasks:'}</strong> {lang === 'tr' ? 'Kurumsal BT operasyonları, backend bakımı ve sistem optimizasyonu.' : 'Corporate IT operations, backend maintenance and system optimization.'}</p>
            </div>
          </div>
        );

      case 'ACADEMIC_RECORD':
        return (
          <div className="text-jetbrains">
            <h2 className="title-orbitron">{t.ACADEMIC_RECORD}</h2>
            <div className="spec-card">
              <p><strong>{lang === 'tr' ? 'Lisans:' : 'Bachelor\'s:'}</strong> Kocaeli Üniversitesi, Bilişim Sistemleri Mühendisliği (2022-2025)</p>
            </div>
            <div className="spec-card">
              <p><strong>{lang === 'tr' ? 'Dil:' : 'Language:'}</strong> {lang === 'tr' ? 'Almanca Hazırlık' : 'German Prep'} (2019-2020)</p>
            </div>
            <div className="spec-card border-l-yellow-400">
              <p className="text-yellow-400" style={{ color: '#fbbf24' }}><strong>[ {lang === 'tr' ? 'Öne Çıkan Başarı' : 'Highlight'} ]</strong></p>
              <p>{lang === 'tr' ? 'TÜBİTAK 2209-A Ulusal Proje Desteği Sahibi.' : 'TÜBİTAK 2209-A National Project Grant Recipient.'}</p>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="panel-container">
      <AnimatePresence mode="wait">
        <motion.div
          key={selectedCategory}
          variants={panelVariants}
          initial="hidden"
          animate="visible"
          exit="exit"
        >
          {renderContent()}
        </motion.div>
      </AnimatePresence>

      {createPortal(
        <AnimatePresence>
          {selectedImage && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedImage(null)}
              style={{
                position: 'fixed',
                top: 0,
                left: 0,
                width: '100vw',
                height: '100vh',
                backgroundColor: 'rgba(0, 0, 0, 0.85)',
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                zIndex: 99999,
                cursor: 'zoom-out'
              }}
            >
              <motion.img
                initial={{ scale: 0.8 }}
                animate={{ scale: 1 }}
                exit={{ scale: 0.8 }}
                src={selectedImage}
                alt="Enlarged preview"
                style={{
                  maxWidth: '90vw',
                  maxHeight: '90vh',
                  objectFit: 'contain',
                  borderRadius: '8px',
                  boxShadow: '0 0 30px rgba(0,255,255,0.1)'
                }}
                onClick={(e) => e.stopPropagation()}
              />
            </motion.div>
          )}
        </AnimatePresence>,
        document.body
      )}
    </div>
  );
};

export default DataPanel;