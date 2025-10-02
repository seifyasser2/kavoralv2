import { ArrowRight, Plus, Minus, ShoppingCart, Heart, Share2, Star } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/common/Badge';
import { ProductCard } from '@/components/product/ProductCard';
import { useApp } from '@/context/AppContext';
import { PRODUCTS_DATA } from '@/data/products';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

export default function ProductDetailsPage() {
  const { state, dispatch } = useApp();
  const product = state.selectedProduct;

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center animate-scale-in">
          <p className="text-xl text-muted-foreground mb-4">لم يتم العثور على المنتج</p>
          <Button onClick={() => dispatch({ type: 'SET_PAGE', payload: 'products' })}>
            العودة للمنتجات
          </Button>
        </div>
      </div>
    );
  }

  const quantity = state.quantities[product.id] || 1;
  const isInWishlist = state.wishlist.some(item => item.id === product.id);
  const totalPrice = product.price * quantity;
  
  const similarProducts = PRODUCTS_DATA
    .filter(p => p.id !== product.id && p.categories.some(cat => product.categories.includes(cat)))
    .slice(0, 3);

  const handleAddToCart = () => {
    dispatch({
      type: 'ADD_TO_CART',
      payload: { ...product, quantity }
    });
    
    dispatch({
      type: 'RESET_QUANTITY',
      payload: product.id
    });
    
    dispatch({
      type: 'ADD_NOTIFICATION',
      payload: {
        id: Date.now().toString(),
        type: 'success',
        message: `تم إضافة ${product.name} إلى السلة (${quantity})`
      }
    });
  };

  const handleToggleWishlist = () => {
    if (isInWishlist) {
      dispatch({ type: 'REMOVE_FROM_WISHLIST', payload: product.id });
      dispatch({
        type: 'ADD_NOTIFICATION',
        payload: {
          id: Date.now().toString(),
          type: 'info',
          message: 'تم الإزالة من المفضلة'
        }
      });
    } else {
      dispatch({ type: 'ADD_TO_WISHLIST', payload: product });
      dispatch({
        type: 'ADD_NOTIFICATION',
        payload: {
          id: Date.now().toString(),
          type: 'success',
          message: 'تم الإضافة إلى المفضلة'
        }
      });
    }
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: product.name,
        text: product.description,
        url: window.location.href,
      });
    } else {
      dispatch({
        type: 'ADD_NOTIFICATION',
        payload: {
          id: Date.now().toString(),
          type: 'info',
          message: 'تم نسخ الرابط'
        }
      });
    }
  };

  return (
    <div className="min-h-screen py-8">
      <div className="container mx-auto px-4">
        {/* Breadcrumb */}
        <button
          onClick={() => dispatch({ type: 'SET_PAGE', payload: 'products' })}
          className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-smooth mb-6 group"
        >
          <ArrowRight className="w-4 h-4 group-hover:-translate-x-1 transition-smooth" />
          <span>العودة للمنتجات</span>
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          {/* صورة المنتج */}
          <div className="card-natural p-12 flex items-center justify-center relative overflow-hidden animate-scale-in">
            <div className="absolute top-0 left-0 w-32 h-32 bg-primary/5 rounded-full -translate-x-16 -translate-y-16"></div>
            <div className="absolute bottom-0 right-0 w-40 h-40 bg-primary/5 rounded-full translate-x-20 translate-y-20"></div>
            <div className="text-9xl animate-gentle-float relative z-10">{product.image}</div>
            
            {product.totalDiscountPercentage > 0 && (
              <Badge variant="danger" className="absolute top-6 right-6 shadow-medium text-base px-4 py-2 animate-pulse-soft">
                خصم {product.totalDiscountPercentage}%
              </Badge>
            )}
            
            {!product.inStock && (
              <Badge variant="default" className="absolute top-6 left-6">
                نفذ من المخزون
              </Badge>
            )}
          </div>

          {/* تفاصيل المنتج */}
          <div className="space-y-6 animate-scale-in">
            {/* الاسم والوصف */}
            <div>
              <h1 className="text-4xl font-bold text-foreground mb-3">{product.name}</h1>
              <p className="text-lg text-muted-foreground leading-relaxed">{product.description}</p>
            </div>

            {/* التقييم والمبيعات */}
            <div className="flex items-center gap-6 py-4 border-y border-border">
              <div className="flex items-center gap-2">
                <div className="flex">
                  {[...Array(5)].map((_, i) => (
                    <Star 
                      key={i} 
                      className={`w-5 h-5 ${i < Math.floor(product.rating) ? 'fill-secondary text-secondary' : 'text-muted-foreground'}`}
                    />
                  ))}
                </div>
                <span className="text-sm text-muted-foreground">
                  {product.rating} ({product.reviews} تقييم)
                </span>
              </div>
              <div className="text-sm text-muted-foreground">
                • تم البيع {product.soldCount} مرة
              </div>
            </div>

            {/* التصنيفات */}
            <div className="flex flex-wrap gap-2">
              {product.tags.map(tag => (
                <Badge key={tag} className="text-sm">{tag}</Badge>
              ))}
            </div>

            {/* السعر */}
            <div className="card-natural p-6">
              <div className="space-y-3">
                <div className="flex items-baseline gap-4">
                  <span className="text-5xl font-bold text-primary">{product.price}</span>
                  <span className="text-2xl text-primary">جنيه</span>
                  {product.originalPrice !== product.price && (
                    <span className="text-xl text-muted-foreground line-through">
                      {product.originalPrice} جنيه
                    </span>
                  )}
                </div>
                
                {product.savings > 0 && (
                  <div className="flex items-center gap-2 bg-destructive/10 rounded-lg p-3 border border-destructive/20">
                    <Badge variant="danger">خصم {product.totalDiscountPercentage}%</Badge>
                    <span className="text-secondary font-bold">وفّر {product.savings} جنيه!</span>
                  </div>
                )}
                
                <p className="text-sm text-muted-foreground flex items-center gap-2">
                  <span className="font-medium">الحجم:</span>
                  <span className="text-primary font-bold">{product.size}</span>
                </p>
              </div>
            </div>

            {/* التحكم في الكمية */}
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <span className="text-sm font-bold text-foreground">الكمية:</span>
                <div className="flex items-center gap-3 bg-muted/50 rounded-lg p-2">
                  <Button
                    size="icon"
                    variant="ghost"
                    onClick={() => dispatch({
                      type: 'UPDATE_QUANTITY',
                      payload: { id: product.id, quantity: Math.max(1, quantity - 1) }
                    })}
                    disabled={quantity <= 1}
                  >
                    <Minus />
                  </Button>
                  <div className="text-center min-w-[60px]">
                    <span className="text-2xl font-bold block">{quantity}</span>
                    <span className="text-xs text-muted-foreground">قطعة</span>
                  </div>
                  <Button
                    size="icon"
                    variant="ghost"
                    onClick={() => dispatch({
                      type: 'UPDATE_QUANTITY',
                      payload: { id: product.id, quantity: quantity + 1 }
                    })}
                  >
                    <Plus />
                  </Button>
                </div>
              </div>

              {/* المجموع */}
              {quantity > 1 && (
                <div className="bg-primary/10 rounded-lg p-4 border-2 border-primary/30 animate-pulse-soft">
                  <div className="flex justify-between items-center">
                    <span className="text-muted-foreground">المجموع الكلي:</span>
                    <span className="text-3xl font-bold text-primary">{totalPrice} جنيه</span>
                  </div>
                </div>
              )}

              {/* الأزرار */}
              <div className="flex gap-3">
                <Button
                  className="flex-1 shadow-glow"
                  variant="hero"
                  size="lg"
                  onClick={handleAddToCart}
                  disabled={!product.inStock}
                >
                  <ShoppingCart className="w-5 h-5" />
                  إضافة إلى السلة
                </Button>
                <Button
                  variant="outline"
                  size="lg"
                  onClick={handleToggleWishlist}
                  className="px-6"
                >
                  <Heart className={`w-5 h-5 ${isInWishlist ? 'fill-destructive text-destructive' : ''}`} />
                </Button>
                <Button
                  variant="outline"
                  size="lg"
                  onClick={handleShare}
                  className="px-6"
                >
                  <Share2 className="w-5 h-5" />
                </Button>
              </div>

              {!product.inStock && (
                <Badge variant="danger" className="w-full justify-center py-3 text-base">
                  ⚠️ نفذ من المخزون - سيتوفر قريباً
                </Badge>
              )}
            </div>
          </div>
        </div>

        {/* معلومات تفصيلية */}
        <div className="mb-16">
          <Tabs defaultValue="benefits" className="w-full">
            <TabsList className="grid w-full grid-cols-3 mb-8">
              <TabsTrigger value="benefits">✨ الفوائد</TabsTrigger>
              <TabsTrigger value="usage">📋 الاستخدام</TabsTrigger>
              <TabsTrigger value="ingredients">🧪 المكونات</TabsTrigger>
            </TabsList>
            
            <TabsContent value="benefits" className="animate-scale-in">
              <div className="card-natural p-6">
                <h3 className="font-bold text-2xl mb-6 text-foreground">الفوائد الرئيسية</h3>
                <div className="grid gap-4">
                  {product.benefits.map((benefit, i) => (
                    <div key={i} className="flex items-start gap-3 bg-gradient-subtle p-4 rounded-lg border border-border">
                      <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0">
                        <span className="text-primary font-bold">{i + 1}</span>
                      </div>
                      <p className="text-muted-foreground flex-1">{benefit}</p>
                    </div>
                  ))}
                </div>
              </div>
            </TabsContent>
            
            <TabsContent value="usage" className="animate-scale-in">
              <div className="card-natural p-6">
                <h3 className="font-bold text-2xl mb-6 text-foreground">طريقة الاستخدام</h3>
                <div className="bg-gradient-subtle p-6 rounded-lg border border-border">
                  <p className="text-muted-foreground leading-relaxed text-lg">{product.howToUse}</p>
                </div>
                <div className="mt-6 bg-destructive/10 border border-destructive/30 rounded-lg p-4">
                  <h4 className="font-bold text-lg mb-3 text-foreground flex items-center gap-2">
                    <span>⚠️</span>
                    <span>تحذيرات هامة</span>
                  </h4>
                  <ul className="space-y-2">
                    {product.warnings.map((warning, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                        <span className="text-destructive mt-1">●</span>
                        <span>{warning}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </TabsContent>
            
            <TabsContent value="ingredients" className="animate-scale-in">
              <div className="card-natural p-6">
                <h3 className="font-bold text-2xl mb-6 text-foreground">المكونات الطبيعية</h3>
                <div className="flex flex-wrap gap-3">
                  {product.ingredients.map((ingredient, i) => (
                    <div key={i} className="bg-gradient-subtle border border-border rounded-lg px-4 py-3 hover-lift">
                      <span className="text-muted-foreground font-medium">{ingredient}</span>
                    </div>
                  ))}
                </div>
                <div className="mt-6 bg-primary/10 border border-primary/20 rounded-lg p-4">
                  <p className="text-sm text-muted-foreground text-center">
                    ✅ جميع المكونات طبيعية 100% وخالية من المواد الكيميائية الضارة
                  </p>
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </div>

        {/* منتجات مشابهة */}
        {similarProducts.length > 0 && (
          <div>
            <h2 className="text-3xl font-bold text-foreground mb-8 text-center">منتجات مشابهة قد تعجبك</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {similarProducts.map(p => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}