import { Phone, Mail, MessageCircle, Users, Facebook, Instagram, Clock, MapPin } from 'lucide-react';
import { SITE_CONFIG, getWhatsAppLink, getPhoneLink, getEmailLink } from '@/data/config';
import logo from '@/assets/logo.png';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-muted mt-20 border-t border-border">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* معلومات الشركة */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-3 mb-4">
              <img 
                src={logo}
                alt={SITE_CONFIG.name}
                className="w-12 h-12 rounded-full shadow-soft"
              />
              <h3 className="text-xl font-bold text-primary">{SITE_CONFIG.name}</h3>
            </div>
            <p className="text-sm text-muted-foreground mb-4 leading-relaxed">
              {SITE_CONFIG.tagline}
            </p>
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                <Clock className="w-4 h-4 text-primary" />
                <span>{SITE_CONFIG.contact.workingHours}</span>
              </div>
              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                <MapPin className="w-4 h-4 text-primary" />
                <span>خدمة توصيل لجميع أنحاء مصر</span>
              </div>
            </div>
          </div>

          {/* روابط سريعة */}
          <div>
            <h4 className="font-bold text-lg mb-4 text-foreground">روابط سريعة</h4>
            <div className="space-y-2">
              {[
                { label: 'الرئيسية', href: '#' },
                { label: 'المنتجات', href: '#' },
                { label: 'العروض', href: '#' },
                { label: 'من نحن', href: '#' },
                { label: 'تواصل معنا', href: '#' },
              ].map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="block text-sm text-muted-foreground hover:text-primary transition-smooth"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          {/* التواصل */}
          <div>
            <h4 className="font-bold text-lg mb-4 text-foreground">تواصل معنا</h4>
            <div className="space-y-3">
              <a
                href={getPhoneLink()}
                className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-smooth group"
              >
                <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary group-hover:text-primary-foreground transition-smooth">
                  <Phone className="w-4 h-4" />
                </div>
                {SITE_CONFIG.contact.phoneDisplay}
              </a>
              
              <a
                href={getWhatsAppLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-smooth group"
              >
                <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary group-hover:text-primary-foreground transition-smooth">
                  <MessageCircle className="w-4 h-4" />
                </div>
                واتساب
              </a>
              
              <a
                href={SITE_CONFIG.contact.whatsappGroup}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-smooth group"
              >
                <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary group-hover:text-primary-foreground transition-smooth">
                  <Users className="w-4 h-4" />
                </div>
                جروب الواتساب
              </a>
              
              <a
                href={getEmailLink()}
                className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-smooth group"
              >
                <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary group-hover:text-primary-foreground transition-smooth">
                  <Mail className="w-4 h-4" />
                </div>
                <span className="break-all">{SITE_CONFIG.contact.email}</span>
              </a>
            </div>
          </div>

          {/* السوشيال ميديا */}
          <div>
            <h4 className="font-bold text-lg mb-4 text-foreground">تابعنا</h4>
            <div className="flex gap-3 mb-6">
              <a
                href={SITE_CONFIG.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 rounded-full bg-primary/10 hover:bg-primary flex items-center justify-center transition-smooth shadow-soft hover:shadow-medium hover:-translate-y-1 group"
                aria-label="Facebook"
              >
                <Facebook className="w-5 h-5 text-primary group-hover:text-primary-foreground" />
              </a>
              
              <a
                href={SITE_CONFIG.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 rounded-full bg-primary/10 hover:bg-primary flex items-center justify-center transition-smooth shadow-soft hover:shadow-medium hover:-translate-y-1 group"
                aria-label="Instagram"
              >
                <Instagram className="w-5 h-5 text-primary group-hover:text-primary-foreground" />
              </a>
              
              <a
                href={SITE_CONFIG.social.tiktok}
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 rounded-full bg-primary/10 hover:bg-primary flex items-center justify-center transition-smooth shadow-soft hover:shadow-medium hover:-translate-y-1 group"
                aria-label="TikTok"
              >
                <svg className="w-5 h-5 fill-primary group-hover:fill-primary-foreground" viewBox="0 0 24 24">
                  <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"/>
                </svg>
              </a>
            </div>

            {/* إحصائيات سريعة */}
            <div className="grid grid-cols-2 gap-2">
              <div className="bg-primary/10 rounded-lg p-2 text-center border border-primary/20">
                <div className="text-lg font-bold text-primary">{SITE_CONFIG.company.experience}</div>
                <div className="text-xs text-muted-foreground">خبرة</div>
              </div>
              <div className="bg-primary/10 rounded-lg p-2 text-center border border-primary/20">
                <div className="text-lg font-bold text-primary">{SITE_CONFIG.company.customersCount}</div>
                <div className="text-xs text-muted-foreground">عميل</div>
              </div>
            </div>
          </div>
        </div>

        {/* الحقوق والمطور */}
        <div className="border-t border-border pt-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-muted-foreground">
            <p className="flex items-center gap-2">
              <span>© {currentYear} {SITE_CONFIG.name}.</span>
              <span>جميع الحقوق محفوظة.</span>
            </p>
            
            <div className="flex items-center gap-4">
              <a href="#" className="hover:text-primary transition-smooth">
                سياسة الخصوصية
              </a>
              <span className="text-border">|</span>
              <a href="#" className="hover:text-primary transition-smooth">
                الشروط والأحكام
              </a>
              <span className="text-border">|</span>
              <a
                href={getWhatsAppLink(`مرحباً، أريد التواصل مع المطور`)}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-primary transition-smooth flex items-center gap-1"
              >
                <span>تطوير:</span>
                <span className="font-medium">{SITE_CONFIG.developer.name}</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}