import React, { useState, useMemo } from 'react';
import {
  Search,
  Sparkles,
  ShoppingBag,
  Square,
  Crown,
  Trees,
  Palette,
  Cpu,
  Share2,
  Upload,
  Check,
  ArrowRight,
} from 'lucide-react';
import { BACKGROUND_CATEGORIES, BACKGROUND_TEMPLATES } from '../../data/backgrounds';
import { BackgroundTemplate } from '../../types';

interface BackgroundsPageProps {
  onSelectBackground: (template: BackgroundTemplate) => void;
  onCustomBackgroundUpload: (file: File) => void;
  language: 'ar' | 'en';
  darkMode: boolean;
}

export const BackgroundsPage: React.FC<BackgroundsPageProps> = ({
  onSelectBackground,
  onCustomBackgroundUpload,
  language,
  darkMode,
}) => {
  const isAr = language === 'ar';
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [appliedId, setAppliedId] = useState<string | null>(null);

  const getCategoryIcon = (iconName: string) => {
    switch (iconName) {
      case 'ShoppingBag':
        return <ShoppingBag className="w-4 h-4" />;
      case 'Sparkles':
        return <Sparkles className="w-4 h-4" />;
      case 'Square':
        return <Square className="w-4 h-4" />;
      case 'Crown':
        return <Crown className="w-4 h-4" />;
      case 'Trees':
        return <Trees className="w-4 h-4" />;
      case 'Palette':
        return <Palette className="w-4 h-4" />;
      case 'Cpu':
        return <Cpu className="w-4 h-4" />;
      case 'Share2':
        return <Share2 className="w-4 h-4" />;
      default:
        return <Sparkles className="w-4 h-4" />;
    }
  };

  const filteredTemplates = useMemo(() => {
    return BACKGROUND_TEMPLATES.filter((tpl) => {
      const matchCat = selectedCategory === 'all' || tpl.category === selectedCategory;
      const matchQuery =
        !searchQuery ||
        tpl.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        tpl.description.toLowerCase().includes(searchQuery.toLowerCase());
      return matchCat && matchQuery;
    });
  }, [selectedCategory, searchQuery]);

  const handleApply = (tpl: BackgroundTemplate) => {
    setAppliedId(tpl.id);
    onSelectBackground(tpl);
    setTimeout(() => setAppliedId(null), 2000);
  };

  return (
    <div id="pixelora-backgrounds-page" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-900 dark:text-white flex items-center gap-2">
            <Sparkles className="w-6 h-6 text-[#6C4DFF] dark:text-[#2DD4BF]" />
            <span>{isAr ? 'مكتبة الخلفيات الجاهزة' : 'Backgrounds Library'}</span>
          </h1>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
            {isAr
              ? 'اختر خلفية مميزة لمنتجاتك، تصاميمك، أو منشوراتك وطبقها مباشرة في المحرر'
              : 'Choose premium backgrounds for your products and apply them directly to the editor'}
          </p>
        </div>

        {/* Upload Custom BG */}
        <label className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl font-semibold text-sm text-white bg-gradient-to-r from-[#6C4DFF] to-[#23B5D3] hover:opacity-90 cursor-pointer shadow-xs transition-all active:scale-95">
          <Upload className="w-4 h-4" />
          <span>{isAr ? 'رفع خلفية خاصة' : 'Upload Custom BG'}</span>
          <input
            type="file"
            accept="image/*"
            className="hidden"
            onChange={(e) => {
              if (e.target.files?.[0]) {
                onCustomBackgroundUpload(e.target.files[0]);
              }
            }}
          />
        </label>
      </div>

      {/* Filter and Search Bar */}
      <div className="flex flex-col sm:flex-row items-center gap-3 mb-6">
        {/* Search input */}
        <div className="relative w-full sm:w-80">
          <Search className="w-4 h-4 absolute top-3.5 right-3.5 text-gray-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={isAr ? 'ابحث عن خلفية (رخام، خشب، استوديو...)' : 'Search background...'}
            className="w-full pl-4 pr-10 py-2.5 rounded-xl text-sm border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-hidden focus:border-[#6C4DFF]"
          />
        </div>

        {/* Categories scroll / pill row */}
        <div className="flex items-center gap-1.5 overflow-x-auto w-full pb-2 sm:pb-0 scrollbar-none">
          <button
            onClick={() => setSelectedCategory('all')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all ${
              selectedCategory === 'all'
                ? 'bg-[#6C4DFF] text-white shadow-xs'
                : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
            }`}
          >
            {isAr ? 'الكل' : 'All'}
          </button>

          {BACKGROUND_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all ${
                selectedCategory === cat.id
                  ? 'bg-[#6C4DFF] text-white shadow-xs'
                  : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
              }`}
            >
              {getCategoryIcon(cat.icon)}
              <span>{isAr ? cat.nameAr : cat.nameEn}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Templates Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {filteredTemplates.map((template) => {
          const isApplied = appliedId === template.id;

          return (
            <div
              key={template.id}
              className="group rounded-2xl overflow-hidden border border-gray-200 dark:border-gray-700/80 bg-white dark:bg-gray-800/80 shadow-xs hover:shadow-md transition-all duration-200 flex flex-col justify-between"
            >
              {/* Preview Area */}
              <div
                className="aspect-4/3 w-full relative overflow-hidden bg-gray-100 dark:bg-gray-900"
                style={
                  template.type === 'gradient' || template.type === 'color'
                    ? { background: template.value }
                    : undefined
                }
              >
                {template.type === 'image' && (
                  <img
                    src={template.thumbnail}
                    alt={template.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                )}

                <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center p-4">
                  <button
                    onClick={() => handleApply(template)}
                    className="px-4 py-2 rounded-xl text-xs font-bold text-white bg-[#6C4DFF] hover:bg-[#5A3EE0] shadow-md flex items-center gap-1.5 transition-transform active:scale-95"
                  >
                    {isApplied ? <Check className="w-4 h-4 text-[#2DD4BF]" /> : <Sparkles className="w-4 h-4" />}
                    <span>{isApplied ? (isAr ? 'تم التطبيق!' : 'Applied!') : isAr ? 'استخدم في المحرر' : 'Use in Editor'}</span>
                  </button>
                </div>
              </div>

              {/* Card Footer */}
              <div className="p-4">
                <div className="flex items-center justify-between text-xs text-gray-500 dark:text-gray-400 mb-1">
                  <span className="font-semibold text-[#6C4DFF] dark:text-[#2DD4BF]">
                    {BACKGROUND_CATEGORIES.find((c) => c.id === template.category)?.[isAr ? 'nameAr' : 'nameEn']}
                  </span>
                  <span className="capitalize">{template.type}</span>
                </div>

                <h3 className="text-sm font-bold text-gray-900 dark:text-white mb-1 truncate">
                  {template.name}
                </h3>
                <p className="text-xs text-gray-500 dark:text-gray-400 line-clamp-2 leading-relaxed">
                  {template.description}
                </p>

                <div className="mt-3 pt-3 border-t border-gray-100 dark:border-gray-700/60 flex items-center justify-between">
                  <button
                    onClick={() => handleApply(template)}
                    className="text-xs font-bold text-[#6C4DFF] dark:text-[#2DD4BF] hover:underline flex items-center gap-1"
                  >
                    <span>{isAr ? 'تطبيق على اللوحة' : 'Apply to Canvas'}</span>
                    <ArrowRight className={`w-3 h-3 ${isAr ? 'rotate-180' : ''}`} />
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
