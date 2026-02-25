import React, { useState, useEffect } from 'react';
import './Roller.css';
import { User, Database, Code, Briefcase, GraduationCap } from 'lucide-react';
import type { CategoryID } from './App';

const ROLLER_ITEMS: { id: CategoryID; label: string; icon: React.ReactNode }[] = [
  { id: 'SYSTEM_INFO', label: 'SYS_INFO', icon: <User size={20} /> },
  { id: 'TECH_STACK', label: 'TECH_STACK', icon: <Database size={20} /> },
  { id: 'PROJECT_LOGS', label: 'PROJET_LOGS', icon: <Code size={20} /> },
  { id: 'OPERATIONAL_HISTORY', label: 'OP_HISTORY', icon: <Briefcase size={20} /> },
  { id: 'ACADEMIC_RECORD', label: 'ACAD_RECORD', icon: <GraduationCap size={20} /> },
];

const ITEM_COUNT = ROLLER_ITEMS.length;
const THETA = 360 / ITEM_COUNT; // 5 item -> 72 derece
const RADIUS = Math.round((56 / 2) / Math.tan(Math.PI / ITEM_COUNT)) + 20;

interface CyberRollerProps {
  selectedCategory: CategoryID;
  onSelectCategory: (category: CategoryID) => void;
}

const CyberRoller: React.FC<CyberRollerProps> = ({ selectedCategory, onSelectCategory }) => {
  const [rotation, setRotation] = useState(0);

  // Default olarak App.tsx'den gelen secime gore yonelimi baslangicta ayarlayabiliriz
  // ama dinamiktir.
  const activeIndex = ROLLER_ITEMS.findIndex(item => item.id === selectedCategory);

  // Rotasyon değiştiğinde aktif index'i hesapla
  // Rotasyon değiştiğinde App state'ini güncelle
  useEffect(() => {
    const normalizedRotation = rotation % 360;
    let index = Math.round(normalizedRotation / THETA);
    
    if (index <= 0) {
      index = Math.abs(index);
    } else {
      index = ITEM_COUNT - index;
    }
    
    const calculatedIndex = index % ITEM_COUNT;
    const item = ROLLER_ITEMS[calculatedIndex];
    if (item && item.id !== selectedCategory) {
      onSelectCategory(item.id);
    }
  }, [rotation, onSelectCategory, selectedCategory]);

  const rotateUp = () => setRotation(prev => prev + THETA);
  const rotateDown = () => setRotation(prev => prev - THETA);

  // Mouse tekerleği ile kontrol
  const handleWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    if (e.deltaY > 0) rotateDown();
    else rotateUp();
  };

  return (
    <div className="cyber-container">
      {/* 3D Sahne */}
      <div className="scene" onWheel={handleWheel}>
        
        {/* Yanlardaki görsel dekoratif halkalar */}
        <div className="flange left" style={{ transform: 'translateZ(-20px) rotateY(90deg)' }}></div>
        <div className="flange right" style={{ transform: 'translateZ(-20px) rotateY(90deg)' }}></div>

        {/* Dönen Ana Silindir */}
        <div 
          className="roller"
          style={{ transform: `translateZ(-${RADIUS}px) rotateX(${rotation}deg)` }}
        >
          {ROLLER_ITEMS.map((item, i) => {
            const isActive = activeIndex === i;
            // Her bir paneli Z ekseninde itip X ekseninde çeviriyoruz
            const panelTransform = `rotateX(${i * THETA}deg) translateZ(${RADIUS}px)`;

            return (
              <div
                key={item.id}
                className={`roller-panel ${isActive ? 'active' : ''}`}
                style={{ transform: panelTransform }}
              >
                {item.icon}
                <span style={{ marginTop: '4px', fontWeight: isActive ? 'bold' : 'normal' }}>
                  {item.label}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Kontroller */}
      <div className="controls">
        <button className="cyber-btn-local" onClick={rotateUp}>▲ UP</button>
        <button className="cyber-btn-local" onClick={rotateDown}>▼ DOWN</button>
      </div>

      {/* Seçili Öğe Bilgi Çıktısı */}
      <div className="cyber-output">
        <p>Current Selection</p>
        <h2>
          [{ROLLER_ITEMS[activeIndex]?.label}]
        </h2>
      </div>
    </div>
  );
};

export default CyberRoller;