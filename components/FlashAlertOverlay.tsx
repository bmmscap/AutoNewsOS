import React, { useEffect, useState } from 'react';
import { FlashAlert } from '../types';
import { AlertTriangle, X, Radio } from 'lucide-react';

interface FlashAlertOverlayProps {
  alert: FlashAlert | null;
  onDismiss: () => void;
}

const FlashAlertOverlay: React.FC<FlashAlertOverlayProps> = ({ alert, onDismiss }) => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (alert?.active) {
      setVisible(true);
      // Auto dismiss info alerts, keep critical ones
      if (alert.level === 'info') {
        const timer = setTimeout(() => {
          setVisible(false);
          setTimeout(onDismiss, 300);
        }, 5000);
        return () => clearTimeout(timer);
      }
    } else {
      setVisible(false);
    }
  }, [alert, onDismiss]);

  if (!alert && !visible) return null;

  const getColors = () => {
    switch (alert?.level) {
      case 'critical': return 'bg-red-600 border-red-400 text-white shadow-[0_0_50px_rgba(220,38,38,0.5)]';
      case 'warning': return 'bg-amber-500 border-amber-300 text-black shadow-[0_0_50px_rgba(245,158,11,0.5)]';
      default: return 'bg-blue-600 border-blue-400 text-white';
    }
  };

  return (
    <div 
      className={`fixed top-20 left-1/2 transform -translate-x-1/2 z-[100] transition-all duration-500 ease-out ${
        visible ? 'translate-y-0 opacity-100 scale-100' : '-translate-y-24 opacity-0 scale-95'
      }`}
    >
      <div className={`min-w-[500px] max-w-2xl border-2 rounded-lg p-4 flex items-center gap-4 ${getColors()}`}>
        <div className={`p-3 rounded-full bg-black/20 ${alert?.level === 'critical' ? 'animate-pulse' : ''}`}>
           {alert?.level === 'critical' ? <Radio size={24} /> : <AlertTriangle size={24} />}
        </div>
        
        <div className="flex-1">
          <div className="flex justify-between items-start">
             <h3 className="font-black uppercase tracking-widest text-sm mb-1 opacity-80">
                System Flash: {alert?.level}
             </h3>
             <span className="text-[10px] font-mono opacity-70">{alert?.source}</span>
          </div>
          <p className="text-xl font-bold leading-tight font-mono">
             {alert?.message}
          </p>
        </div>

        <button 
          onClick={() => { setVisible(false); setTimeout(onDismiss, 300); }}
          className="p-2 hover:bg-black/20 rounded transition-colors"
        >
          <X size={20} />
        </button>
      </div>
    </div>
  );
};

export default FlashAlertOverlay;