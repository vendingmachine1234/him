import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';

interface HelpViewProps {
  onClose: () => void;
}

const HelpView: React.FC<HelpViewProps> = ({ onClose }) => {
  const goodExampleImage = 'images/good_example.jpg';
  const { t } = useLanguage();
  return (
    <div className="absolute inset-0 bg-gray-900 z-50 flex flex-col animate-fade-in">
       <style>{`
          @keyframes fade-in {
            from { opacity: 0; }
            to { opacity: 1; }
          }
          .animate-fade-in {
            animation: fade-in 0.3s ease-in-out;
          }
        `}</style>
      <div className="flex-grow overflow-y-auto p-6">
        <header className="flex-shrink-0 text-center mb-6">
          <h1 className="text-3xl font-bold text-green-400">{t('helpTitle')}</h1>
          <p className="text-gray-400 mt-1">{t('helpSubtitle')}</p>
        </header>

        <main className="flex flex-col items-center space-y-6">
          <div className="w-full max-w-sm">
            <p className="text-center text-white mb-2 font-semibold">{t('goodExample')}</p>
            <img 
              src={goodExampleImage}
              alt="Properly captured abaca fiber"
              className="w-full rounded-lg border-2 border-green-500 shadow-lg"
            />
          </div>
          
          <div className="w-full max-w-sm bg-gray-800 p-5 rounded-lg border border-gray-700 text-left">
            <h2 className="text-lg font-semibold text-white mb-3">{t('keyTips')}</h2>
            <ul className="space-y-3">
              <li className="flex items-start">
                <span className="text-green-400 mr-3 mt-1">✓</span>
                <span className="text-gray-300">
                  <strong>{t('tip_lighting_title')}</strong> {t('tip_lighting_desc')}
                </span>
              </li>
              <li className="flex items-start">
                <span className="text-green-400 mr-3 mt-1">✓</span>
                <span className="text-gray-300">
                  <strong>{t('tip_focus_title')}</strong> {t('tip_focus_desc')}
                </span>
              </li>
              <li className="flex items-start">
                <span className="text-green-400 mr-3 mt-1">✓</span>
                <span className="text-gray-300">
                  <strong>{t('tip_frame_title')}</strong> {t('tip_frame_desc')}
                </span>
              </li>
            </ul>
          </div>
        </main>
      </div>

      <footer className="flex-shrink-0 p-6 border-t border-gray-800 bg-gray-900">
        <button
          onClick={onClose}
          className="w-full bg-green-500 text-white font-bold py-4 rounded-lg hover:bg-green-600 transition-colors duration-300"
        >
          {t('continue')}
        </button>
      </footer>
    </div>
  );
};

export default HelpView;