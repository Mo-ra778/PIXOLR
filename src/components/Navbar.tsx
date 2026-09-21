import React from 'react';
import {
  Sparkles,
  LayoutGrid,
  Image as ImageIcon,
  FolderKanban,
  HelpCircle,
  Moon,
  Sun,
  Languages,
  PlusCircle,
} from 'lucide-react';

interface NavbarProps {
  activeTab: 'home' | 'editor' | 'backgrounds' | 'projects' | 'help';
  setActiveTab: (tab: 'home' | 'editor' | 'backgrounds' | 'projects' | 'help') => void;
  darkMode: boolean;
  setDarkMode: (val: boolean) => void;
  language: 'ar' | 'en';
  setLanguage: (lang: 'ar' | 'en') => void;
  onNewProject: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  setActiveTab,
  darkMode,
  setDarkMode,
  language,
  setLanguage,
  onNewProject,
}) => {
  const isAr = language === 'ar';

  return (
    <header
      id="pixelora-main-navbar"
      className="sticky top-0 z-40 border-b backdrop-blur-md transition-colors duration-200 bg-white/90 dark:bg-[#0F172A]/90 border-slate-200/80 dark:border-slate-800 text-slate-800 dark:text-slate-100 shadow-2xs"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Brand Logo */}
        <div
          onClick={() => setActiveTab('home')}
          className="flex items-center gap-3 cursor-pointer select-none group"
        >
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-[#6C4DFF] via-[#23B5D3] to-[#2DD4BF] p-[2px] shadow-xs group-hover:scale-105 transition-transform duration-200">
            <div className="w-full h-full bg-white dark:bg-[#0F172A] rounded-[10px] flex items-center justify-center">
              <span className="font-extrabold text-xl bg-gradient-to-r from-[#6C4DFF] to-[#23B5D3] bg-clip-text text-transparent">
                P
              </span>
            </div>
          </div>
          <div className="flex flex-col">
            <div className="flex items-center gap-1.5">
              <span className="font-bold text-lg tracking-tight bg-gradient-to-r from-[#6C4DFF] via-[#4B32C3] to-[#23B5D3] bg-clip-text text-transparent">
                Pixelora
              </span>
              <span className="text-xs px-1.5 py-0.5 rounded-full font-medium bg-[#6C4DFF]/10 text-[#6C4DFF] dark:bg-[#6C4DFF]/20 dark:text-[#2DD4BF]">
                بيكسلورا
              </span>
            </div>
            <span className="text-[10px] text-slate-500 dark:text-slate-400 font-medium">
              {isAr ? 'أطلق إبداعك، بكسلًا بعد بكسل' : 'Unleash Creativity, Pixel by Pixel'}
            </span>
          </div>
        </div>

        {/* Navigation Tabs */}
        <nav className="hidden md:flex items-center gap-1 bg-slate-100/90 dark:bg-slate-800/60 p-1 rounded-xl border border-slate-200/80 dark:border-slate-700/50 text-sm font-medium">
          <button
            id="nav-home-btn"
            onClick={() => setActiveTab('home')}
            className={`flex items-center gap-2 px-3 py-1.5 rounded-lg transition-all ${
              activeTab === 'home'
                ? 'bg-white dark:bg-slate-700 text-[#6C4DFF] dark:text-[#2DD4BF] shadow-xs font-semibold border border-slate-200/60 dark:border-transparent'
                : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-200/40 dark:hover:bg-slate-700/40'
            }`}
          >
            <Sparkles className="w-4 h-4" />
            <span>{isAr ? 'الرئيسية' : 'Home'}</span>
          </button>

          <button
            id="nav-editor-btn"
            onClick={() => setActiveTab('editor')}
            className={`flex items-center gap-2 px-3 py-1.5 rounded-lg transition-all ${
              activeTab === 'editor'
                ? 'bg-white dark:bg-slate-700 text-[#6C4DFF] dark:text-[#2DD4BF] shadow-xs font-semibold border border-slate-200/60 dark:border-transparent'
                : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-200/40 dark:hover:bg-slate-700/40'
            }`}
          >
            <LayoutGrid className="w-4 h-4" />
            <span>{isAr ? 'المحرر' : 'Editor'}</span>
          </button>

          <button
            id="nav-backgrounds-btn"
            onClick={() => setActiveTab('backgrounds')}
            className={`flex items-center gap-2 px-3 py-1.5 rounded-lg transition-all ${
              activeTab === 'backgrounds'
                ? 'bg-white dark:bg-slate-700 text-[#6C4DFF] dark:text-[#2DD4BF] shadow-xs font-semibold border border-slate-200/60 dark:border-transparent'
                : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-200/40 dark:hover:bg-slate-700/40'
            }`}
          >
            <ImageIcon className="w-4 h-4" />
            <span>{isAr ? 'مكتبة الخلفيات' : 'Backgrounds'}</span>
          </button>

          <button
            id="nav-projects-btn"
            onClick={() => setActiveTab('projects')}
            className={`flex items-center gap-2 px-3 py-1.5 rounded-lg transition-all ${
              activeTab === 'projects'
                ? 'bg-white dark:bg-slate-700 text-[#6C4DFF] dark:text-[#2DD4BF] shadow-xs font-semibold border border-slate-200/60 dark:border-transparent'
                : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-200/40 dark:hover:bg-slate-700/40'
            }`}
          >
            <FolderKanban className="w-4 h-4" />
            <span>{isAr ? 'المشاريع المحفوظة' : 'Projects'}</span>
          </button>

          <button
            id="nav-help-btn"
            onClick={() => setActiveTab('help')}
            className={`flex items-center gap-2 px-3 py-1.5 rounded-lg transition-all ${
              activeTab === 'help'
                ? 'bg-white dark:bg-slate-700 text-[#6C4DFF] dark:text-[#2DD4BF] shadow-xs font-semibold border border-slate-200/60 dark:border-transparent'
                : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-200/40 dark:hover:bg-slate-700/40'
            }`}
          >
            <HelpCircle className="w-4 h-4" />
            <span>{isAr ? 'المساعدة' : 'Help'}</span>
          </button>
        </nav>

        {/* Action Controls & Toggles */}
        <div className="flex items-center gap-2">
          {/* New Design Button */}
          <button
            id="navbar-new-project-btn"
            onClick={onNewProject}
            className="flex items-center gap-1.5 px-3.5 py-1.5 text-sm font-semibold rounded-xl text-white bg-gradient-to-r from-[#6C4DFF] to-[#4B32C3] hover:from-[#5A3EE0] hover:to-[#3E25B0] shadow-xs transition-all active:scale-95"
          >
            <PlusCircle className="w-4 h-4" />
            <span>{isAr ? 'تصميم جديد' : 'New Project'}</span>
          </button>

          {/* Dark / Light Toggle */}
          <button
            id="theme-toggle-btn"
            onClick={() => setDarkMode(!darkMode)}
            className="p-2 rounded-xl text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 border border-transparent hover:border-slate-200 dark:hover:border-slate-700 transition-colors"
            title={darkMode ? (isAr ? 'الوضع الفاتح' : 'Light Mode') : (isAr ? 'الوضع الداكن' : 'Dark Mode')}
          >
            {darkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-slate-700" />}
          </button>

          {/* Language Toggle */}
          <button
            id="language-toggle-btn"
            onClick={() => setLanguage(language === 'ar' ? 'en' : 'ar')}
            className="px-2.5 py-1.5 rounded-xl text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 border border-slate-200/80 dark:border-slate-700 transition-colors flex items-center gap-1.5 text-xs font-bold"
            title={isAr ? 'تبديل للإنجليزية' : 'Switch to Arabic'}
          >
            <Languages className="w-3.5 h-3.5 text-[#23B5D3]" />
            <span>{language.toUpperCase()}</span>
          </button>
        </div>
      </div>
    </header>
  );
};
