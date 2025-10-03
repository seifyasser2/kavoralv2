import { BOTTLE_SIZES } from './config';

// خصم عام على جميع المنتجات (يمكن تعديله)
export const GLOBAL_DISCOUNT = 45;

export interface Product {
  id: number;
  name: string;
  slug: string;
  originalPrice: number;
  price: number;
  discountPercentage: number;
  totalDiscountPercentage: number;
  savings: number;
  size: string;
  image: string;
  categories: string[];
  category: string;
  tags: string[];
  inStock: boolean;
  featured: boolean;
  description: string;
  benefits: string[];
  ingredients: string[];
  howToUse: string;
  warnings: string[];
  rating: number;
  reviews: number;
  soldCount: number;
}

const calculatePriceAfterDiscount = (originalPrice: number, discount: number) => {
  const totalDiscount = discount + GLOBAL_DISCOUNT;
  const finalPrice = originalPrice * (1 - totalDiscount / 100);
  const savings = originalPrice - finalPrice;
  return {
    price: Math.round(finalPrice),
    totalDiscountPercentage: totalDiscount,
    savings: Math.round(savings)
  };
};

const rawProducts = [
  {
    id: 1,
    name: 'زيت جوز الهند الطبيعي',
    slug: 'coconut-oil',
    originalPrice: 200,
    discountPercentage: 40,
    size: BOTTLE_SIZES.medium,
    image: 'https://images.unsplash.com/photo-1599888728939-03df77d08763?w=400&h=400&fit=crop',
    categories: ['hair', 'skin'],
    category: 'hair',
    tags: ['طبيعي', 'للشعر', 'للبشرة', 'مرطب'],
    inStock: true,
    featured: true,
    description: 'زيت جوز الهند الطبيعي المستخرج بالعصر البارد، غني بالأحماض الدهنية المفيدة للشعر والبشرة.',
    benefits: [
      'يقلل فقدان البروتين من الشعر بنسبة 40%',
      'مضاد للبكتيريا والفطريات',
      'يخترق جذع الشعرة ويغذيها من الداخل',
      'مرطب طبيعي للبشرة الجافة'
    ],
    ingredients: ['زيت جوز الهند الطبيعي 100% - معصور على البارد'],
    howToUse: 'للشعر: دلكي من الجذور حتى الأطراف واتركيه 30 دقيقة قبل الغسل. للبشرة: ضعي كمية صغيرة ودلكي برفق.',
    warnings: ['للاستخدام الخارجي فقط', 'تجنبي ملامسة العينين'],
    rating: 4.8,
    reviews: 156,
    soldCount: 500
  },
  {
    id: 2,
    name: 'زيت اللوز الحلو الطبيعي',
    slug: 'almond-oil',
    originalPrice: 240,
    discountPercentage: 40,
    size: BOTTLE_SIZES.medium,
    image: 'https://images.unsplash.com/photo-1508747703725-719777637510?w=400&h=400&fit=crop',
    categories: ['skin', 'anti-aging'],
    category: 'skin',
    tags: ['طبيعي', 'للبشرة', 'مضاد الشيخوخة', 'مغذي'],
    inStock: true,
    featured: true,
    description: 'زيت اللوز الحلو غني بفيتامين E والأحماض الدهنية الأساسية، مثالي للبشرة الحساسة والعناية المضادة للشيخوخة.',
    benefits: [
      'يحتوي على فيتامين E المضاد للأكسدة',
      'يخفف من الهالات السوداء',
      'يحسن مرونة البشرة ويقلل التجاعيد',
      'مناسب للبشرة الحساسة والأطفال'
    ],
    ingredients: ['زيت اللوز الحلو الطبيعي 100%'],
    howToUse: 'ضعي بضع قطرات على البشرة النظيفة ودلكي بحركات دائرية حتى الامتصاص الكامل.',
    warnings: ['اختبري على منطقة صغيرة أولاً', 'تجنبي الاستخدام في حالة حساسية المكسرات'],
    rating: 4.7,
    reviews: 134,
    soldCount: 420
  },
  {
    id: 3,
    name: 'زيت الجوجوبا النقي',
    slug: 'jojoba-oil',
    originalPrice: 260,
    discountPercentage: 40,
    size: BOTTLE_SIZES.medium,
    image: 'https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?w=400&h=400&fit=crop',
    categories: ['hair', 'skin'],
    category: 'skin',
    tags: ['طبيعي', 'للبشرة الدهنية', 'موازن', 'مضاد حب الشباب'],
    inStock: true,
    featured: true,
    description: 'زيت الجوجوبا الذهبي النقي، يشبه زيوت البشرة الطبيعية، مثالي لتنظيم إفراز الدهون وترطيب البشرة.',
    benefits: [
      'يوازن إفراز الزيوت الطبيعية للبشرة',
      'مضاد للالتهابات وحب الشباب',
      'يرطب دون انسداد المسام',
      'يقوي بصيلات الشعر ويحفز النمو'
    ],
    ingredients: ['زيت الجوجوبا الذهبي النقي 100%'],
    howToUse: 'استخدمي 2-3 قطرات للوجه أو 5-7 قطرات للشعر وفروة الرأس.',
    warnings: ['للاستخدام الخارجي فقط'],
    rating: 4.9,
    reviews: 198,
    soldCount: 610
  },
  {
    id: 4,
    name: 'زيت الأرغان المغربي',
    slug: 'argan-oil',
    originalPrice: 300,
    discountPercentage: 40,
    size: BOTTLE_SIZES.small,
    image: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=400&h=400&fit=crop',
    categories: ['hair', 'anti-aging'],
    category: 'hair',
    tags: ['فاخر', 'مضاد الشيخوخة', 'لمعان', 'مغربي'],
    inStock: true,
    featured: true,
    description: 'زيت الأرغان المغربي الأصلي، الذهب السائل للعناية بالشعر والبشرة، غني بفيتامين E والأحماض الدهنية.',
    benefits: [
      'يمنح الشعر لمعاناً وحيوية فورية',
      'يحارب علامات الشيخوخة المبكرة',
      'يرطب ويغذي بعمق',
      'يحمي من أضرار الحرارة والتلوث'
    ],
    ingredients: ['زيت الأرغان المغربي الأصلي 100%'],
    howToUse: 'للشعر: ضعي كمية صغيرة على الأطراف. للبشرة: استخدمي قطرات قليلة قبل النوم.',
    warnings: ['تجنبي ملامسة العينين', 'احفظيه في مكان بارد'],
    rating: 4.9,
    reviews: 201,
    soldCount: 550
  },
  {
    id: 5,
    name: 'زيت الخروع الطبيعي',
    slug: 'castor-oil',
    originalPrice: 240,
    discountPercentage: 0,
    size: BOTTLE_SIZES.small,
    image: 'https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?w=400&h=400&fit=crop',
    categories: ['hair', 'hair-growth'],
    category: 'hair-growth',
    tags: ['تكثيف', 'نمو الشعر', 'للرموش', 'للحواجب'],
    inStock: true,
    featured: false,
    description: 'زيت الخروع الطبيعي، معروف بقدرته الفائقة على تحفيز نمو الشعر وتكثيفه، مثالي للشعر والرموش والحواجب.',
    benefits: [
      'يحفز نمو الشعر بشكل ملحوظ',
      'يكثف الرموش والحواجب',
      'يقوي بصيلات الشعر',
      'يمنع التساقط والتقصف'
    ],
    ingredients: ['زيت الخروع الطبيعي 100%'],
    howToUse: 'للشعر: دلكي فروة الرأس واتركيه طوال الليل. للرموش: استخدمي فرشاة نظيفة قبل النوم.',
    warnings: ['تجنبي دخول الزيت في العينين', 'قومي باختبار الحساسية أولاً'],
    rating: 4.6,
    reviews: 112,
    soldCount: 380
  },
  {
    id: 6,
    name: 'زيت الزيتون البكر',
    slug: 'olive-oil',
    originalPrice: 180,
    discountPercentage:52,
    size: BOTTLE_SIZES.extraLarge,
    image: 'https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=400&h=400&fit=crop',
    categories: ['hair', 'skin'],
    category: 'hair',
    tags: ['طبيعي', 'مغذي', 'تقليدي', 'حجم عائلي'],
    inStock: true,
    featured: false,
    description: 'زيت الزيتون البكر الممتاز، كنز من الطبيعة، غني بمضادات الأكسدة والفيتامينات، حجم عائلي اقتصادي.',
    benefits: [
      'غني بمضادات الأكسدة وفيتامين E',
      'يغذي الشعر من الجذور للأطراف',
      'يرطب البشرة الجافة بعمق',
      'حجم اقتصادي للاستخدام المنتظم'
    ],
    ingredients: ['زيت الزيتون البكر الممتاز 100%'],
    howToUse: 'يمكن استخدامه دافئاً لحمام زيت أسبوعي، أو بارداً كمرطب يومي.',
    warnings: ['للاستخدام الخارجي فقط', 'احفظيه في مكان بارد وجاف'],
    rating: 4.5,
    reviews: 98,
    soldCount: 290
  },
  
];

// حساب السعر النهائي لكل منتج
export const PRODUCTS_DATA: Product[] = rawProducts.map(product => {
  const priceData = calculatePriceAfterDiscount(product.originalPrice, product.discountPercentage);
  return {
    ...product,
    ...priceData
  };
});