import React, { useRef, useState } from 'react';
import {
  UploadCloud,
  Sparkles,
  Scissors,
  Sliders,
  Layers,
  ShoppingBag,
  ArrowRight,
  CheckCircle2,
  FileImage,
  Plus,
} from 'lucide-react';

interface HomePageProps {
  onStartWithImage: (imageUrl: string, name: string) => void;
  onStartWithMultipleImages: (images: { url: string; name: string }[]) => void;
  onStartBlank: (width: number, height: number, name: string) => void;
  onNavigateToTab: (tab: 'editor' | 'backgrounds' | 'projects' | 'help') => void;
  language: 'ar' | 'en';
  darkMode: boolean;
}

export const HomePage: React.FC<HomePageProps> = ({
  onStartWithImage,
  onStartWithMultipleImages,
  onStartBlank,
  onNavigateToTab,
  language,
  darkMode,
}) => {
  const isAr = language === 'ar';
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);

  const handleFiles = (files: FileList | null) => {
    if (!files || files.length === 0) return;
    setIsProcessing(true);

    const imagePromises = Array.from(files).map((file) => {
      return new Promise<{ url: string; name: string }>((resolve) => {
        const reader = new FileReader();
        reader.onload = (e) => {
          resolve({
            url: e.target?.result as string,
            name: file.name.replace(/\.[^/.]+$/, ''),
          });
        };
        reader.readAsDataURL(file);
      });
    });

    Promise.all(imagePromises).then((results) => {
      setIsProcessing(false);
      if (results.length === 1) {
        onStartWithImage(results[0].url, results[0].name);
      } else {
        onStartWithMultipleImages(results);
      }
    });
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    handleFiles(e.dataTransfer.files);
  };

  const sampleQuickStarts = [
    {
      id: 'perfume-sample',
      title: isAr ? 'صورة منتج عطر فاخر' : 'Luxury Perfume Product',
      category: isAr ? 'تجارة إلكترونية' : 'E-Commerce',
      size: '1080 × 1080',
      url: 'https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?auto=format&fit=crop&w=800&q=80',
    },
    {
      id: 'watch-sample',
      title: isAr ? 'ساعة يد كلاسيكية' : 'Classic Wristwatch',
      category: isAr ? 'استوديو' : 'Studio Shot',
      size: '1080 × 1080',
      url: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=80',
    },
    {
      id: 'shoes-sample',
      title: isAr ? 'حذاء رياضي عصري' : 'Modern Sneakers',
      category: isAr ? 'منشور سوشيال' : 'Social Post',
      size: '1080 × 1350',
      url: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=80',
    },
  ];

  return (
    <div id="pixelora-home-page" className="min-h-[calc(100vh-4rem)] flex flex-col justify-between">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 w-full">
        {/* Hero Section */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-bold bg-[#6C4DFF]/10 text-[#6C4DFF] dark:bg-[#6C4DFF]/20 dark:text-[#2DD4BF] mb-4 shadow-2xs">
            <Sparkles className="w-3.5 h-3.5" />
            <span>{isAr ? 'محرر الصور العربي الذكي والمبسط' : 'Smart & Modern Arabic Image Editor'}</span>
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight mb-4 text-slate-900 dark:text-white">
            <span>{isAr ? 'أطلق إبداعك، ' : 'Unleash Your Creativity, '}</span>
            <span className="bg-gradient-to-r from-[#6C4DFF] via-[#23B5D3] to-[#2DD4BF] bg-clip-text text-transparent">
              {isAr ? 'بكسلًا بعد بكسل' : 'Pixel by Pixel'}
            </span>
          </h1>

          <p className="text-base sm:text-lg text-slate-650 dark:text-slate-300 leading-relaxed font-normal">
            {isAr
              ? 'محرر صور متكامل يجمع بين سهولة Canva وقوة أدوات Photoshop الأساسية. صمّم صور منتجات متجرك، أزل الخلفيات، عدّل الألوان، وادمج الطبقات بنقرات سريعة.'
              : 'A complete image editor blending the simplicity of Canva with Photoshop essentials. Perfect for e-commerce, students, and creators.'}
          </p>
        </div>

        {/* Drag & Drop Upload Zone */}
        <div className="max-w-4xl mx-auto mb-12">
          <div
            id="home-dropzone"
            onDragOver={(e) => {
              e.preventDefault();
              setIsDragging(true);
            }}
            onDragLeave={() => setIsDragging(false)}
            onDrop={handleDrop}
            onClick={() => fileInputRef.current?.click()}
            className={`relative rounded-3xl border-2 border-dashed p-8 sm:p-12 text-center cursor-pointer transition-all duration-300 ${
              isDragging
                ? 'border-[#6C4DFF] bg-[#6C4DFF]/5 dark:bg-[#6C4DFF]/10 scale-[1.01]'
                : 'border-slate-300 dark:border-slate-700 bg-white/95 dark:bg-slate-800/60 hover:border-[#6C4DFF] hover:bg-white dark:hover:bg-slate-800 shadow-sm'
            }`}
          >
            <input
              ref={fileInputRef}
              type="file"
              multiple
              accept="image/*"
              className="hidden"
              onChange={(e) => handleFiles(e.target.files)}
            />

            <div className="flex flex-col items-center justify-center gap-4">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-[#6C4DFF] to-[#23B5D3] flex items-center justify-center shadow-md text-white">
                {isProcessing ? (
                  <div className="w-7 h-7 border-3 border-white border-t-transparent rounded-full animate-spin" />
                ) : (
                  <UploadCloud className="w-8 h-8" />
                )}
              </div>

              <div>
                <h3 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white mb-1">
                  {isAr ? 'اسحب وأفلت صورتك هنا، أو انقر للاختيار' : 'Drag and drop your images here, or browse'}
                </h3>
                <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
                  {isAr
                    ? 'يدعم رفع صورة واحدة أو عدة صور معًا (PNG, JPG, WEBP, SVG) حتى 25 ميجابايت'
                    : 'Supports single or multiple images (PNG, JPG, WEBP, SVG) up to 25MB'}
                </p>
              </div>

              <div className="flex flex-wrap items-center justify-center gap-3 mt-2">
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    fileInputRef.current?.click();
                  }}
                  className="px-5 py-2.5 rounded-xl font-bold text-sm text-white bg-gradient-to-r from-[#6C4DFF] to-[#4B32C3] hover:opacity-95 shadow-sm transition-all active:scale-95"
                >
                  {isAr ? 'اختر صورة من جهازك' : 'Browse from Device'}
                </button>

                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onStartBlank(1080, 1080, isAr ? 'تصميم جديد (1080x1080)' : 'New Blank Canvas');
                  }}
                  className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl font-bold text-sm text-slate-750 dark:text-slate-200 bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 dark:hover:bg-slate-600 border border-slate-200/80 dark:border-transparent transition-all active:scale-95 shadow-2xs"
                >
                  <Plus className="w-4 h-4 text-[#2DD4BF]" />
                  <span>{isAr ? 'إنشاء لوحة عمل فارغة' : 'Create Blank Canvas'}</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Sample Presets */}
        <div className="max-w-4xl mx-auto mb-16">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <FileImage className="w-4 h-4 text-[#23B5D3]" />
              <span>{isAr ? 'أو ابدأ مباشرة بنماذج جاهزة للتدريب والتحرير:' : 'Or start immediately with sample images:'}</span>
            </h2>
            <button
              onClick={() => onNavigateToTab('backgrounds')}
              className="text-xs font-bold text-[#6C4DFF] dark:text-[#2DD4BF] hover:underline flex items-center gap-1"
            >
              <span>{isAr ? 'استعراض مكتبة الخلفيات' : 'Browse Backgrounds'}</span>
              <ArrowRight className={`w-3 h-3 ${isAr ? 'rotate-180' : ''}`} />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {sampleQuickStarts.map((sample) => (
              <div
                key={sample.id}
                onClick={() => onStartWithImage(sample.url, sample.title)}
                className="group relative rounded-2xl overflow-hidden border border-slate-200/90 dark:border-slate-700/80 bg-white dark:bg-slate-800/80 shadow-2xs hover:shadow-md cursor-pointer transition-all duration-200 hover:-translate-y-0.5"
              >
                <div className="aspect-4/3 w-full overflow-hidden bg-slate-100 dark:bg-slate-900">
                  <img
                    src={sample.url}
                    alt={sample.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="p-3.5">
                  <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 mb-1">
                    <span className="font-bold text-[#6C4DFF] dark:text-[#2DD4BF]">{sample.category}</span>
                    <span className="font-mono">{sample.size}</span>
                  </div>
                  <h4 className="text-sm font-bold text-slate-900 dark:text-white truncate">
                    {sample.title}
                  </h4>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Key Features Grid */}
        <div className="max-w-6xl mx-auto mb-16">
          <div className="text-center mb-8">
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">
              {isAr ? 'كل ما تحتاجه لتعديل الصور في مكان واحد' : 'Everything You Need to Edit Photos'}
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-400">
              {isAr ? 'أدوات احترافية سريعة ودقيقة مصممة لتسهيل عملك اليومي' : 'Professional, lightning-fast tools designed for your daily workflow'}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Feature 1 */}
            <div className="rounded-2xl p-5 border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-slate-800/60 shadow-2xs">
              <div className="w-10 h-10 rounded-xl bg-[#6C4DFF]/10 text-[#6C4DFF] dark:bg-[#6C4DFF]/20 dark:text-[#2DD4BF] flex items-center justify-center mb-3">
                <Scissors className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-slate-900 dark:text-white mb-1.5">
                {isAr ? 'إزالة الخلفيات الذكية' : 'Smart Background Removal'}
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                {isAr
                  ? 'إزالة آلية بنقرة واحدة، مع فرشاة يدوية لتحديد وعزل المنتجات بدقة متناهية.'
                  : '1-click auto removal or manual mask brush to isolate product details.'}
              </p>
            </div>

            {/* Feature 2 */}
            <div className="rounded-2xl p-5 border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-slate-800/60 shadow-2xs">
              <div className="w-10 h-10 rounded-xl bg-[#23B5D3]/10 text-[#23B5D3] flex items-center justify-center mb-3">
                <Sliders className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-slate-900 dark:text-white mb-1.5">
                {isAr ? 'تحسين الألوان والفلاتر' : 'Color Tuning & Filters'}
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                {isAr
                  ? 'تحكم كامل بالسطوع، التباين، التشبع، الحرارة، والحدة مع فلاتر بصرية جاهزة.'
                  : 'Fine-tune brightness, contrast, saturation, tint, warmth, sharpness and presets.'}
              </p>
            </div>

            {/* Feature 3 */}
            <div className="rounded-2xl p-5 border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-slate-800/60 shadow-2xs">
              <div className="w-10 h-10 rounded-xl bg-[#2DD4BF]/10 text-[#2DD4BF] flex items-center justify-center mb-3">
                <Layers className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-slate-900 dark:text-white mb-1.5">
                {isAr ? 'الطبقات والدمج الحر' : 'Multi-Layers & Blending'}
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                {isAr
                  ? 'ادمج صورًا متعددة، رتّب الطبقات، أضف نصوصًا عربية وأشكالًا هندسية ورسومات.'
                  : 'Merge multiple images, rearrange layer stack, add Arabic typography and shapes.'}
              </p>
            </div>

            {/* Feature 4 */}
            <div className="rounded-2xl p-5 border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-slate-800/60 shadow-2xs">
              <div className="w-10 h-10 rounded-xl bg-[#FF6B8A]/10 text-[#FF6B8A] flex items-center justify-center mb-3">
                <ShoppingBag className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-slate-900 dark:text-white mb-1.5">
                {isAr ? 'استوديو صور المنتجات' : 'E-Commerce Showcase'}
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                {isAr
                  ? 'ضع منتجاتك على منصات عرض فاخرة، خلفيات خشبية، استوديو مائي، وتصدير بجودة فائقة.'
                  : 'Place products onto podiums, marble, studio, and wood backgrounds ready for store listings.'}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
