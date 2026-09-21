import React from 'react';
import { Sparkles, Layers, Image as ImageIcon, Heart } from 'lucide-react';

interface FooterProps {
  language: 'ar' | 'en';
  darkMode: boolean;
}

export const Footer: React.FC<FooterProps> = ({ language, darkMode }) => {
  const isAr = language === 'ar';

  return (
    <footer
      id="pixelora-main-footer"
      className="border-t py-8 px-4 transition-colors bg-white dark:bg-[#0f172a] border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400"
    >
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4 text-xs">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5 font-bold text-[#6C4DFF] dark:text-[#2DD4BF]">
            <Sparkles className="w-4 h-4" />
            <span>Pixelora | بيكسلورا</span>
          </div>
          <span className="text-gray-300 dark:text-gray-700">•</span>
          <span>{isAr ? 'أطلق إبداعك، بكسلًا بعد بكسل' : 'Unleash Creativity, Pixel by Pixel'}</span>
        </div>

        <div className="flex items-center gap-6">
          <span className="flex items-center gap-1">
            <Layers className="w-3.5 h-3.5 text-[#23B5D3]" />
            {isAr ? 'محرر طبقات متقدم' : 'Advanced Multi-Layer Engine'}
          </span>
          <span className="flex items-center gap-1">
            <ImageIcon className="w-3.5 h-3.5 text-[#2DD4BF]" />
            {isAr ? 'تصدير عالي الدقة (PNG, JPG, WEBP)' : 'HD Export (PNG, JPG, WEBP)'}
          </span>
        </div>

        <div className="flex items-center gap-1 text-gray-500">
          <span>{isAr ? 'صُنع بكل' : 'Crafted with'}</span>
          <Heart className="w-3.5 h-3.5 text-[#FF6B8A] fill-[#FF6B8A]" />
          <span>{isAr ? 'للمصممين وأصحاب المتاجر الإلكترونية' : 'for creators and e-commerce'}</span>
        </div>
      </div>
    </footer>
  );
};
