import React, { useState, useMemo } from 'react';
import {
  HelpCircle,
  Upload,
  Scissors,
  Layers,
  Sparkles,
  Download,
  PenTool,
  Keyboard,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Search,
} from 'lucide-react';
import { KEYBOARD_SHORTCUTS } from '../../data/shortcuts';

interface HelpPageProps {
  language: 'ar' | 'en';
  darkMode: boolean;
}

export const HelpPage: React.FC<HelpPageProps> = ({ language }) => {
  const isAr = language === 'ar';
  const [activeAccordion, setActiveAccordion] = useState<number | null>(0);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const guides = [
    {
      icon: <Upload className="w-5 h-5 text-[#6C4DFF]" />,
      title: isAr ? '١. كيف تبدأ مشروعًا أو ترفع صورة؟' : '1. Uploading & Starting a Project',
      content: isAr
        ? 'يمكنك سحب وإفلات أي صورة مباشرة في الصفحة الرئيسية أو النقر على "اختر صورة من جهازك". كما يدعم بيكسلورا رفع عدة صور معًا لتنظيمها في طبقات تلقائية، أو إنشاء لوحة بيضاء مخصصة بأبعاد قياسية مثل 1080x1080 للانستغرام أو 1200x1200 للمتاجر الإلكترونية.'
        : 'Drag and drop images into the home page or click Browse. Pixelora supports multi-image uploads and customizable blank canvases.',
    },
    {
      icon: <Scissors className="w-5 h-5 text-[#23B5D3]" />,
      title: isAr ? '٢. إزالة الخلفية التلقائية واليدوية' : '2. Background Removal (Auto & Manual)',
      content: isAr
        ? 'توجه إلى أداة "إزالة الخلفية" في المحرر؛ يمكنك استخدام الإزالة الآلية السريعة، أو الفرشاة والممحاة اليدوية لتحديد أطراف المنتج بدقة متناهية واستعادة الأجزاء المطلوبة.'
        : 'Use 1-click automatic background removal or manual mask brush to precisely isolate products and subjects.',
    },
    {
      icon: <Layers className="w-5 h-5 text-[#2DD4BF]" />,
      title: isAr ? '٣. إدارة الطبقات، الترتيب، والدمج' : '3. Layer Management & Merging',
      content: isAr
        ? 'في لوحة الطبقات الجانبية، يمكنك سحب الطبقات لإعادة ترتيبها (تقديم وتأخير)، تغيير شفافيتها، إخفائها أو قفلها لمنع تحريكها بالخطأ، وتكرار أي طبقة أو دمج كل الطبقات في صورة واحدة.'
        : 'In the layers panel, drag to reorder, adjust opacity, lock, hide, or merge layers into one image.',
    },
    {
      icon: <Sparkles className="w-5 h-5 text-amber-500" />,
      title: isAr ? '٤. تطبيق الفلاتر والتحسينات البصرية' : '4. Adjustments & Color Filters',
      content: isAr
        ? 'استخدم منزلقات السطوع، التباين، التشبع، درجة الحرارة اللونية، والحدة، أو اختر من بين الفلاتر الجاهزة (Sepia, Vintage, Black & White, وغيرها) مع التحكم في شدة الفلتر.'
        : 'Adjust brightness, contrast, saturation, temperature, sharpness, and select stylish presets.',
    },
    {
      icon: <Download className="w-5 h-5 text-[#6C4DFF]" />,
      title: isAr ? '٥. التصدير بالصيغة والجودة المناسبة' : '5. Exporting High Quality Files',
      content: isAr
        ? 'انقر على زر "تصدير" في الشريط العلوي؛ اختر صيغة PNG للحفاظ على شفافية الخلفية، أو JPG وWEBP لضغط مثالي وسرعة تحميل فائقة على المتاجر ومواقع الويب مع التحكم الكامل بنسبة الجودة.'
        : 'Click Export to download as PNG (transparency), JPG, or WEBP with full quality and dimension control.',
    },
    {
      icon: <PenTool className="w-5 h-5 text-[#2DD4BF]" />,
      title: isAr ? '٦. أداة القلم والمتجهات (Pen Tool & Vector Paths)' : '6. Pen Tool & Vector Paths',
      content: isAr
        ? 'أداة القلم تتيح لك رسم مسارات ومنحنيات متجهة دقيقة وقابلة للتعديل بنقاط الارتكاز ومقابض بيزييه. انقر لإضافة نقاط حادة، أو اسحب لإنشاء منحنيات ناعمة، وانقر على نقطة البداية لإغلاق المسار. يمكنك تحويل أي مسار إلى تحديد نشط (Marching Ants)، أو تعبئته باللون، أو رسم حدوده وتغيير سُمكها مع إمكانية تحريك وتعديل النقاط في أي وقت.'
        : 'The Pen Tool lets you construct precise, editable vector paths and Bézier curves with anchor points and direction handles. Click to place corner points or click-and-drag for smooth curves, and click the start point to close the path. You can convert any completed path into an active selection mask, fill it with color, or stroke its outline while keeping points fully editable.',
    },
  ];

  const categories = useMemo(
    () => [
      { id: 'all', nameAr: 'كل الاختصارات', nameEn: 'All Shortcuts' },
      { id: 'general', nameAr: 'عام والمشروع', nameEn: 'General & Project' },
      { id: 'tools', nameAr: 'أدوات التحرير', nameEn: 'Editor Tools' },
      { id: 'editing', nameAr: 'الطبقات والتحرير', nameEn: 'Layers & Editing' },
      { id: 'view', nameAr: 'العرض والتكبير', nameEn: 'View & Navigation' },
    ],
    []
  );

  const filteredShortcuts = useMemo(() => {
    return KEYBOARD_SHORTCUTS.filter((sc) => {
      if (selectedCategory !== 'all' && sc.category !== selectedCategory) {
        return false;
      }
      if (!searchQuery.trim()) return true;
      const q = searchQuery.toLowerCase().trim();
      return (
        sc.key.toLowerCase().includes(q) ||
        sc.actionAr.toLowerCase().includes(q) ||
        sc.actionEn.toLowerCase().includes(q) ||
        sc.descriptionAr.toLowerCase().includes(q) ||
        sc.descriptionEn.toLowerCase().includes(q)
      );
    });
  }, [selectedCategory, searchQuery]);

  return (
    <div id="pixelora-help-page" className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="text-center mb-10">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold bg-[#6C4DFF]/10 text-[#6C4DFF] dark:bg-[#6C4DFF]/20 dark:text-[#2DD4BF] mb-3">
          <HelpCircle className="w-3.5 h-3.5" />
          <span>{isAr ? 'مركز المساعدة ودليل الاستخدام' : 'Help & User Guide'}</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-900 dark:text-white mb-2">
          {isAr ? 'كيف تستخدم بيكسلورا كالمحترفين؟' : 'Master Pixelora Like a Pro'}
        </h1>
        <p className="text-sm text-gray-500 dark:text-gray-400">
          {isAr
            ? 'شرح مبسط لكافة أدوات التحرير وقوائم التطبيق واختصارات لوحة المفاتيح'
            : 'Simple guides for all editor features, tools, and keyboard shortcuts'}
        </p>
      </div>

      {/* Guides Accordion */}
      <div className="space-y-3 mb-10">
        {guides.map((guide, idx) => {
          const isOpen = activeAccordion === idx;
          return (
            <div
              key={idx}
              className="rounded-2xl border border-gray-200 dark:border-gray-700/80 bg-white dark:bg-gray-800/80 overflow-hidden shadow-xs"
            >
              <button
                onClick={() => setActiveAccordion(isOpen ? null : idx)}
                className="w-full p-4 flex items-center justify-between gap-3 text-right text-sm font-bold text-gray-900 dark:text-white hover:bg-gray-50 dark:hover:bg-gray-750 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-xl bg-gray-100 dark:bg-gray-700/60">{guide.icon}</div>
                  <span>{guide.title}</span>
                </div>
                {isOpen ? <ChevronUp className="w-4 h-4 text-gray-400" /> : <ChevronDown className="w-4 h-4 text-gray-400" />}
              </button>
              {isOpen && (
                <div className="px-5 pb-5 pt-1 text-xs sm:text-sm text-gray-600 dark:text-gray-300 leading-relaxed border-t border-gray-100 dark:border-gray-700/60">
                  {guide.content}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Keyboard Shortcuts Card */}
      <div className="rounded-3xl border border-purple-100 dark:border-gray-800 bg-purple-50/30 dark:bg-gray-850/60 p-5 sm:p-6 shadow-sm">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
          <h3 className="text-base font-bold text-gray-900 dark:text-white flex items-center gap-2">
            <Keyboard className="w-5 h-5 text-[#6C4DFF] dark:text-[#2DD4BF]" />
            <span>{isAr ? 'اختصارات لوحة المفاتيح السريعة' : 'Keyboard Shortcuts'}</span>
            <span className="text-xs px-2 py-0.5 rounded-full bg-[#6C4DFF]/10 text-[#6C4DFF] dark:text-[#2DD4BF] font-mono">
              {filteredShortcuts.length}
            </span>
          </h3>

          {/* Search in help page */}
          <div className="relative w-full sm:w-64">
            <Search className="w-3.5 h-3.5 text-gray-400 absolute start-2.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={isAr ? 'بحث في الاختصارات...' : 'Search shortcuts...'}
              className="w-full ps-8 pe-3 py-1.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white text-xs outline-none focus:ring-1 focus:ring-[#6C4DFF]"
            />
          </div>
        </div>

        {/* Category filters */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-2 mb-3 no-scrollbar">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-3 py-1 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
                selectedCategory === cat.id
                  ? 'bg-[#6C4DFF] text-white shadow-xs'
                  : 'bg-white dark:bg-gray-800 text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700 border border-gray-200/80 dark:border-gray-700/80'
              }`}
            >
              {isAr ? cat.nameAr : cat.nameEn}
            </button>
          ))}
        </div>

        {/* Grid of shortcuts */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          {filteredShortcuts.map((sc) => (
            <div
              key={sc.id}
              className="flex items-center justify-between p-3 rounded-2xl bg-white dark:bg-gray-800 border border-gray-200/70 dark:border-gray-700/60 text-xs shadow-2xs hover:border-[#6C4DFF]/40 transition-colors gap-3"
            >
              <div className="min-w-0 flex-1">
                <div className="font-bold text-gray-900 dark:text-white truncate">
                  {isAr ? sc.actionAr : sc.actionEn}
                </div>
                <div className="text-[11px] text-gray-500 dark:text-gray-400 truncate">
                  {isAr ? sc.descriptionAr : sc.descriptionEn}
                </div>
              </div>
              <div className="flex items-center gap-1 shrink-0">
                {sc.key.split('+').map((keyPart, idx) => (
                  <React.Fragment key={idx}>
                    {idx > 0 && <span className="text-gray-400 text-[10px] font-bold">+</span>}
                    <kbd className="px-1.5 py-0.5 rounded-md bg-gray-100 dark:bg-gray-700 font-mono font-bold text-gray-800 dark:text-gray-200 text-[11px] border border-gray-200 dark:border-gray-600 shadow-2xs">
                      {keyPart.trim()}
                    </kbd>
                  </React.Fragment>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
