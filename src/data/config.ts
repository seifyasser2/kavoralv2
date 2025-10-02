// ============================================
// ملف الإعدادات الأساسية للموقع
// يمكنك تعديل جميع البيانات من هنا بسهولة
// ============================================

export const SITE_CONFIG = {
  // ══════════════════════════════════════════
  // معلومات الموقع الأساسية
  // ══════════════════════════════════════════
  name: "Kavoral",
  tagline: "رائدة في مجال الزيوت الطبيعية والعناية بالجمال",
  description: "متجر متخصص في بيع الزيوت الطبيعية والمنتجات العضوية للعناية بالشعر والبشرة",
  
  // ══════════════════════════════════════════
  // معلومات التواصل
  // ══════════════════════════════════════════
  contact: {
    phone: "01016993805",
    phoneDisplay: "01016993805",
    email: "kavoral.eg@gmail.com",
    whatsapp: "2001016993805",
    whatsappGroup: "https://chat.whatsapp.com/L6Rf4p2i0rY4V2x7JMwlnQ",
    workingHours: "نعمل يومياً من 9 صباحاً إلى 9 مساءً",
    workingDays: "السبت - الخميس",
  },
  
  // ══════════════════════════════════════════
  // روابط السوشيال ميديا
  // ══════════════════════════════════════════
  social: {
    facebook: "https://www.facebook.com/Kavoral.eg",
    instagram: "https://www.instagram.com/kavoral.eg/?igsh=NnE1ZWg5Y3B5Nmc5#",
    tiktok: "https://www.tiktok.com/@kavoral.eg?_t=ZS-907B4AEtFtI&_r=1",
  },
  
  // ══════════════════════════════════════════
  // إعدادات الشحن والأسعار
  // ══════════════════════════════════════════
  shipping: {
    freeShippingThreshold: 500, // الحد الأدنى للشحن المجاني بالجنيه
    standardShipping: 50, // سعر الشحن العادي بالجنيه
    estimatedDelivery: "2-3 أيام عمل",
  },
  
  // ══════════════════════════════════════════
  // معلومات الشركة
  // ══════════════════════════════════════════
  company: {
    foundedYear: 2019,
    experience: "5 سنوات خبرة",
    customersCount: "5000+",
    productsCount: "50+",
    satisfactionRate: "98%",
  },
  
  // ══════════════════════════════════════════
  // معلومات المطور
  // ══════════════════════════════════════════
  developer: {
    name: "Seif Yasser",
    phone: "01061280704",
    whatsapp: "201061280704",
  },
  
  // ══════════════════════════════════════════
  // إعدادات العملة
  // ══════════════════════════════════════════
  currency: {
    code: "EGP",
    symbol: "جنيه",
    symbolPosition: "after",
  },
  
  // ══════════════════════════════════════════
  // رسائل النظام
  // ══════════════════════════════════════════
  messages: {
    cartEmpty: "السلة فارغة",
    addedToCart: "تمت الإضافة إلى السلة بنجاح",
    removedFromCart: "تم الحذف من السلة",
    addedToWishlist: "تمت الإضافة إلى المفضلة",
    removedFromWishlist: "تم الحذف من المفضلة",
    fillAllFields: "يرجى ملء جميع الحقول",
    orderSuccess: "تم إرسال الطلب بنجاح",
  },
};

// ══════════════════════════════════════════
// أحجام الزجاجات المتوفرة
// ══════════════════════════════════════════
export const BOTTLE_SIZES = {
  small: "50 مل",
  medium: "100 مل",
  large: "200 مل",
  extraLarge: "500 مل",
};

// ══════════════════════════════════════════
// فئات المنتجات
// ══════════════════════════════════════════
export const CATEGORIES = [
  { 
    id: "all", 
    name: "جميع الفئات", 
    icon: "🌿",
    description: "عرض جميع المنتجات"
  },
  { 
    id: "hair", 
    name: "العناية بالشعر", 
    icon: "💇‍♀️",
    description: "منتجات لتقوية وتغذية الشعر"
  },
  { 
    id: "skin", 
    name: "العناية بالبشرة", 
    icon: "✨",
    description: "منتجات لترطيب وتنعيم البشرة"
  },
  { 
    id: "anti-aging", 
    name: "مكافحة الشيخوخة", 
    icon: "🌸",
    description: "منتجات لمكافحة التجاعيد"
  },
  { 
    id: "hair-growth", 
    name: "تحفيز نمو الشعر", 
    icon: "🌱",
    description: "منتجات لتكثيف ونمو الشعر"
  },
  { 
    id: "relaxation", 
    name: "الاسترخاء", 
    icon: "🧘‍♀️",
    description: "منتجات للاسترخاء والراحة"
  },
];

// ══════════════════════════════════════════
// روابط سريعة للتواصل
// ══════════════════════════════════════════
export const getWhatsAppLink = (message?: string) => {
  const baseUrl = `https://wa.me/${SITE_CONFIG.contact.whatsapp}`;
  return message ? `${baseUrl}?text=${encodeURIComponent(message)}` : baseUrl;
};

export const getPhoneLink = () => {
  return `tel:${SITE_CONFIG.contact.phone}`;
};

export const getEmailLink = (subject?: string) => {
  const baseUrl = `mailto:${SITE_CONFIG.contact.email}`;
  return subject ? `${baseUrl}?subject=${encodeURIComponent(subject)}` : baseUrl;
};

// ══════════════════════════════════════════
// دالة لتنسيق السعر
// ══════════════════════════════════════════
export const formatPrice = (price: number): string => {
  const formatted = price.toFixed(2);
  return SITE_CONFIG.currency.symbolPosition === "before"
    ? `${SITE_CONFIG.currency.symbol} ${formatted}`
    : `${formatted} ${SITE_CONFIG.currency.symbol}`;
};

// ══════════════════════════════════════════
// دالة لحساب التوفير
// ══════════════════════════════════════════
export const calculateSavings = (originalPrice: number, currentPrice: number): number => {
  return Math.round(originalPrice - currentPrice);
};

// ══════════════════════════════════════════
// دالة لحساب نسبة الخصم
// ══════════════════════════════════════════
export const calculateDiscountPercentage = (originalPrice: number, currentPrice: number): number => {
  if (originalPrice <= 0) return 0;
  return Math.round(((originalPrice - currentPrice) / originalPrice) * 100);
};

// ══════════════════════════════════════════
// الوصول السريع للبيانات الأكثر استخداماً
// ══════════════════════════════════════════
export const QUICK_ACCESS = {
  phone: SITE_CONFIG.contact.phone,
  whatsapp: SITE_CONFIG.contact.whatsapp,
  email: SITE_CONFIG.contact.email,
  freeShipping: SITE_CONFIG.shipping.freeShippingThreshold,
  shippingCost: SITE_CONFIG.shipping.standardShipping,
};