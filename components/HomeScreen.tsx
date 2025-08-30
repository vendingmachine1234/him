import React, { useState, useRef, useEffect } from 'react';
import BottomNavBar from './BottomNavBar';
import SearchIcon from './icons/SearchIcon';
import AbacaIcon from './icons/AbacaIcon';
import PinaIcon from './icons/PinaIcon';
import TranslateIcon from './icons/TranslateIcon';
import { useLanguage } from '../contexts/LanguageContext';
import { searchableGrades } from '../data/searchData';

interface HomeScreenProps {
  onOpenCamera: () => void;
  error: string | null;
  isLoading: boolean;
  onSearchFocus: () => void;
  onSeeAll: () => void;
}

const HomeScreen: React.FC<HomeScreenProps> = ({ onOpenCamera, error, isLoading, onSearchFocus, onSeeAll }) => {
  const { language, setLanguage, t } = useLanguage();
  const [showLanguageDropdown, setShowLanguageDropdown] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setShowLanguageDropdown(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [dropdownRef]);


  return (
    <div className="w-full h-full flex flex-col bg-gray-900">
      
      <main className="flex-grow flex flex-col items-center p-6 text-center pb-32 overflow-y-auto">
        {error && (
          <div className="bg-red-900 border border-red-600 text-red-200 px-4 py-3 rounded-lg relative mb-6 w-full max-w-sm" role="alert">
            <strong className="font-bold">{t('errorTitle')} </strong>
            <span className="block sm:inline">{error}</span>
          </div>
        )}

        {isLoading ? (
            <div className="flex flex-col items-center justify-center h-full">
                 <div className="w-16 h-16 border-4 border-dashed rounded-full animate-spin border-green-500 mb-6"></div>
                <h2 className="text-2xl font-semibold text-gray-100 animate-pulse">{t('loadingModel')}</h2>
                <p className="text-gray-400 mt-2 max-w-sm">
                    {t('loadingModelDesc')}
                </p>
            </div>
        ) : (
            <>
                <div className="w-full max-w-sm sticky top-[-24px] bg-gray-900 z-10 pt-6 mb-6">
                  <div className="w-full mb-4 text-left flex justify-between items-center">
                    <h1 className="text-4xl font-bold text-green-400">Linya</h1>
                     <div className="relative" ref={dropdownRef}>
                      <button 
                        onClick={() => setShowLanguageDropdown(!showLanguageDropdown)}
                        className="flex items-center space-x-2 text-gray-400 hover:text-white transition-colors p-2 rounded-md bg-gray-800/50 hover:bg-gray-700/50"
                        aria-haspopup="true"
                        aria-expanded={showLanguageDropdown}
                        aria-label="Select language"
                      >
                        <TranslateIcon className="w-5 h-5" />
                      </button>
                      {showLanguageDropdown && (
                        <div className="absolute top-full right-0 mt-2 w-36 bg-gray-800 border border-gray-700 rounded-lg shadow-lg z-20 animate-fade-in-sm">
                          <style>{`
                            @keyframes fade-in-sm {
                              from { opacity: 0; transform: translateY(-5px); }
                              to { opacity: 1; transform: translateY(0); }
                            }
                            .animate-fade-in-sm { animation: fade-in-sm 0.2s ease-out; }
                          `}</style>
                          <ul>
                            <li>
                              <button 
                                onClick={() => { setLanguage('en'); setShowLanguageDropdown(false); }}
                                className={`w-full text-left px-4 py-2 ${language === 'en' ? 'text-green-400 font-semibold' : 'text-white'} hover:bg-gray-700 rounded-t-lg`}
                              >
                                {t('english')}
                              </button>
                            </li>
                            <li>
                              <button 
                                onClick={() => { setLanguage('tl'); setShowLanguageDropdown(false); }}
                                className={`w-full text-left px-4 py-2 ${language === 'tl' ? 'text-green-400 font-semibold' : 'text-white'} hover:bg-gray-700 rounded-b-lg`}
                              >
                                {t('tagalog')}
                              </button>
                            </li>
                          </ul>
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="w-full">
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                        <SearchIcon className="w-5 h-5 text-gray-400" />
                      </div>
                      <input
                        type="text"
                        placeholder={t('searchPlaceholder')}
                        className="w-full bg-gray-800 border border-gray-700 rounded-full py-3 pl-11 pr-4 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-colors"
                        aria-label="Search"
                        onFocus={onSearchFocus}
                      />
                    </div>
                  </div>
                </div>

                <div className="w-full max-w-sm grid grid-cols-2 gap-4">
                  <button 
                    onClick={onOpenCamera}
                    className="bg-gradient-to-br from-gray-800 to-gray-900 p-4 rounded-xl border border-green-500/30 flex flex-col items-start justify-between text-left group hover:border-green-500/60 transition-all duration-300 transform active:scale-95 focus:outline-none focus:ring-2 focus:ring-green-500 h-32"
                    aria-label="Open Abaca Scanner"
                  >
                    <div className="bg-green-500/10 p-3 rounded-full border border-green-500/20 shadow-inner shadow-black/20 group-hover:bg-green-500/20 transition-colors">
                      <AbacaIcon className="w-5 h-5 text-green-400" />
                    </div>
                    <div>
                      <h2 className="font-semibold text-white">{t('abacaScanner')}</h2>
                      <p className="text-xs text-gray-400 mt-1">{t('scanAbacaFiber')}</p>
                    </div>
                  </button>

                  <div className="bg-gradient-to-br from-gray-800 to-gray-900 p-4 rounded-xl border border-gray-700/50 flex flex-col items-start justify-between text-left group opacity-60 cursor-not-allowed h-32">
                     <div className="bg-gray-700/20 p-3 rounded-full border border-gray-600/30">
                      <PinaIcon className="w-5 h-5 text-gray-500" />
                    </div>
                    <div>
                      <h2 className="font-semibold text-gray-400">{t('pinaScanner')}</h2>
                      <p className="text-xs text-gray-500 mt-1">{t('comingSoon')}</p>
                    </div>
                  </div>
                </div>

                {/* Abaca Grades Section */}
                <div className="w-full max-w-sm mt-8 mb-4">
                  <div className="flex justify-between items-center">
                    <h2 className="text-xl font-bold text-white">{t('abacaGrades')}</h2>
                    <button onClick={onSeeAll} className="text-sm font-semibold text-green-400 hover:text-green-300 transition-colors">{t('seeAll')}</button>
                  </div>
                </div>

                <div className="w-full max-w-sm">
                  <div className="flex space-x-4 overflow-x-auto pb-4 no-scrollbar">
                    {searchableGrades.map(grade => (
                      <div key={grade.id} className="relative flex-shrink-0 w-32 h-40 rounded-xl overflow-hidden group cursor-pointer transform transition-transform active:scale-95 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-900 focus:ring-green-500">
                        <img src={grade.imageUrl} alt={t(grade.nameKey)} className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110" />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
                        <div className="absolute bottom-0 left-0 p-3">
                          <h3 className="text-white font-semibold text-sm">{t(grade.nameKey)}</h3>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

            </>
        )}
      </main>

      <BottomNavBar onOpenCamera={onOpenCamera} disabled={isLoading} />
    </div>
  );
};

export default HomeScreen;