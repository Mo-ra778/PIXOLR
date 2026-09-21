import { BackgroundCategory, BackgroundTemplate } from '../types';

export const BACKGROUND_CATEGORIES: BackgroundCategory[] = [
  { id: 'ecommerce', nameAr: 'تجارة إلكترونية', nameEn: 'E-commerce', icon: 'ShoppingBag' },
  { id: 'studio', nameAr: 'استوديو وإضاءة', nameEn: 'Studio', icon: 'Sparkles' },
  { id: 'white', nameAr: 'أبيض وبسيط', nameEn: 'Clean White', icon: 'Square' },
  { id: 'luxury', nameAr: 'فاخر ورخامي', nameEn: 'Luxury', icon: 'Crown' },
  { id: 'wood', nameAr: 'خشبي وطبيعي', nameEn: 'Wood & Nature', icon: 'Trees' },
  { id: 'colorful', nameAr: 'ألوان متدرجة', nameEn: 'Colorful', icon: 'Palette' },
  { id: 'tech', nameAr: 'تقني ومستقبلي', nameEn: 'Tech', icon: 'Cpu' },
  { id: 'social', nameAr: 'منشورات سوشيال', nameEn: 'Social Media', icon: 'Share2' },
];

export const BACKGROUND_TEMPLATES: BackgroundTemplate[] = [
  // E-commerce & Product Showcases
  {
    id: 'ecom-podium-1',
    name: 'منصة عرض دائرية باستيل',
    category: 'ecommerce',
    thumbnail: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=400&q=80',
    type: 'image',
    value: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1200&q=80',
    description: 'منصة احترافية عصرية مناسبة للعطور ومستحضرات التجميل',
  },
  {
    id: 'ecom-podium-2',
    name: 'منصة منتج بيج دافئة مع ظلال',
    category: 'ecommerce',
    thumbnail: 'https://images.unsplash.com/photo-1595246140625-573b715d11dc?auto=format&fit=crop&w=400&q=80',
    type: 'image',
    value: 'https://images.unsplash.com/photo-1595246140625-573b715d11dc?auto=format&fit=crop&w=1200&q=80',
    description: 'إضاءة طبيعية مع ظلال نباتية لإبراز المنتجات الطبيعية',
  },
  {
    id: 'ecom-podium-3',
    name: 'منصة مائية منعشة للمنتجات',
    category: 'ecommerce',
    thumbnail: 'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?auto=format&fit=crop&w=400&q=80',
    type: 'image',
    value: 'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?auto=format&fit=crop&w=1200&q=80',
    description: 'تموجات ماء نقية مناسبة للمشروبات ومنتجات العناية بالبشرة',
  },

  // Studio
  {
    id: 'studio-soft-grey',
    name: 'استوديو رمادي ناعم',
    category: 'studio',
    thumbnail: 'https://images.unsplash.com/photo-1579546929518-9e396f3cc809?auto=format&fit=crop&w=400&q=80',
    type: 'gradient',
    value: 'linear-gradient(135deg, #e2e8f0 0%, #cbd5e1 100%)',
    description: 'إضاءة استوديو متوازنة وحيادية',
  },
  {
    id: 'studio-spotlight',
    name: 'إضاءة مركزية Spotlight',
    category: 'studio',
    thumbnail: 'https://images.unsplash.com/photo-1550684848-fac1c5b4e853?auto=format&fit=crop&w=400&q=80',
    type: 'gradient',
    value: 'radial-gradient(circle at center, #334155 0%, #0f172a 100%)',
    description: 'تسليط ضوء درامي على مركز العنصر',
  },
  {
    id: 'studio-soft-warm',
    name: 'استوديو دافئ ناعم',
    category: 'studio',
    thumbnail: 'https://images.unsplash.com/photo-1557683316-973673baf926?auto=format&fit=crop&w=400&q=80',
    type: 'gradient',
    value: 'linear-gradient(180deg, #fef3c7 0%, #fde68a 100%)',
    description: 'إضاءة ذهبية دافئة ومريحة للعين',
  },

  // Clean White & Minimal
  {
    id: 'white-pure',
    name: 'أبيض نقي كلاسيكي',
    category: 'white',
    thumbnail: 'https://images.unsplash.com/photo-1517842645767-c639042777db?auto=format&fit=crop&w=400&q=80',
    type: 'color',
    value: '#ffffff',
    description: 'أبيض متناسق للمتاجر الإلكترونية وقوائم أمازون وسلة',
  },
  {
    id: 'white-grid',
    name: 'أبيض مع شبكة ناعمة',
    category: 'white',
    thumbnail: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=400&q=80',
    type: 'gradient',
    value: 'linear-gradient(135deg, #f8fafc 0%, #f1f5f9 100%)',
    description: 'تدرج رمادي فاتح مريح للتصاميم المعاصرة',
  },

  // Luxury & Marble
  {
    id: 'lux-marble-white',
    name: 'رخام كلكتا الفاخر',
    category: 'luxury',
    thumbnail: 'https://images.unsplash.com/photo-1566837945700-30057527ade0?auto=format&fit=crop&w=400&q=80',
    type: 'image',
    value: 'https://images.unsplash.com/photo-1566837945700-30057527ade0?auto=format&fit=crop&w=1200&q=80',
    description: 'سطح رخامي أبيض بتعريقات رمادية فاخرة للمجوهرات والساعات',
  },
  {
    id: 'lux-black-gold',
    name: 'أسود مع لمسات ذهبية',
    category: 'luxury',
    thumbnail: 'https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?auto=format&fit=crop&w=400&q=80',
    type: 'gradient',
    value: 'linear-gradient(135deg, #18181b 0%, #27272a 50%, #713f12 100%)',
    description: 'طابع ملكي أنيق للمنتجات الحصرية والمميزة',
  },

  // Wood & Nature
  {
    id: 'wood-rustic-light',
    name: 'خشب طبيعي فاتح',
    category: 'wood',
    thumbnail: 'https://images.unsplash.com/photo-1513836279014-a89f7a76ae86?auto=format&fit=crop&w=400&q=80',
    type: 'image',
    value: 'https://images.unsplash.com/photo-1513836279014-a89f7a76ae86?auto=format&fit=crop&w=1200&q=80',
    description: 'أرضية خشبية دافئة ومثالية للأطعمة والمنتجات اليدوية',
  },
  {
    id: 'wood-dark-oak',
    name: 'خشب البلوط الداكن',
    category: 'wood',
    thumbnail: 'https://images.unsplash.com/photo-1546484475-7f7bd55792da?auto=format&fit=crop&w=400&q=80',
    type: 'image',
    value: 'https://images.unsplash.com/photo-1546484475-7f7bd55792da?auto=format&fit=crop&w=1200&q=80',
    description: 'خلفية خشبية عريقة وذات ملمس غني',
  },

  // Colorful & Gradients
  {
    id: 'color-pixelora-signature',
    name: 'تدرج بيكسلورا الأيقوني',
    category: 'colorful',
    thumbnail: 'https://images.unsplash.com/photo-1579546929518-9e396f3cc809?auto=format&fit=crop&w=400&q=80',
    type: 'gradient',
    value: 'linear-gradient(135deg, #6C4DFF 0%, #23B5D3 50%, #2DD4BF 100%)',
    description: 'ألوان هوية بيكسلورا الحيوية',
  },
  {
    id: 'color-sunset-coral',
    name: 'غروب مرجاني دافئ',
    category: 'colorful',
    thumbnail: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&w=400&q=80',
    type: 'gradient',
    value: 'linear-gradient(135deg, #f43f5e 0%, #fb923c 100%)',
    description: 'تدرج مشرق وحيوي للعروض الترويجية والخصومات',
  },

  // Tech & Modern
  {
    id: 'tech-cyber-dark',
    name: 'تقنية رقمية داكنة',
    category: 'tech',
    thumbnail: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=400&q=80',
    type: 'gradient',
    value: 'linear-gradient(135deg, #090d16 0%, #1e1b4b 100%)',
    description: 'مناسب لمنتجات التكنولوجيا والبرمجيات والأجهزة الذكية',
  },
  {
    id: 'tech-neon-glow',
    name: 'توهج نيون مستقبلي',
    category: 'tech',
    thumbnail: 'https://images.unsplash.com/photo-1550684848-fac1c5b4e853?auto=format&fit=crop&w=400&q=80',
    type: 'gradient',
    value: 'linear-gradient(135deg, #311042 0%, #0369a1 100%)',
    description: 'أجواء عصرية جذابة للألعاب والأجهزة الإلكترونية',
  },

  // Social Media
  {
    id: 'social-story-purple',
    name: 'قالب ستوري انستغرام أنيق',
    category: 'social',
    thumbnail: 'https://images.unsplash.com/photo-1557683316-973673baf926?auto=format&fit=crop&w=400&q=80',
    type: 'gradient',
    value: 'linear-gradient(180deg, #4f46e5 0%, #7c3aed 100%)',
    description: 'أبعاد مثالية 9:16 لمنشورات وقصص تيك توك وانستغرام',
  },
  {
    id: 'social-sale-banner',
    name: 'إعلان تخفيضات ملفت',
    category: 'social',
    thumbnail: 'https://images.unsplash.com/photo-1579546929518-9e396f3cc809?auto=format&fit=crop&w=400&q=80',
    type: 'gradient',
    value: 'linear-gradient(135deg, #ec4899 0%, #8b5cf6 100%)',
    description: 'خلفية ممتازة لإعلانات العروض والخصومات الموسمية',
  },
];
