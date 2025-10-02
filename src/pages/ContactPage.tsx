import { Phone, Mail, MessageCircle, Users, Facebook, Instagram, Clock } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { SITE_CONFIG } from '@/data/config';

export default function ContactPage() {
  return (
    <div className="min-h-screen py-8">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-foreground mb-4">تواصل معنا</h1>
          <p className="text-lg text-muted-foreground">
            نحن هنا للإجابة على استفساراتك ومساعدتك
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {/* Phone */}
          <a
            href={`tel:${SITE_CONFIG.contact.phone}`}
            className="bg-card p-6 rounded-xl shadow-soft hover-lift text-center border border-border group"
          >
            <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4 group-hover:bg-primary group-hover:text-primary-foreground transition-smooth">
              <Phone className="w-8 h-8 text-primary group-hover:text-primary-foreground" />
            </div>
            <h3 className="font-bold text-lg mb-2 text-foreground">اتصل بنا</h3>
            <p className="text-sm text-muted-foreground mb-3">تواصل معنا عبر الهاتف</p>
            <p className="text-primary font-bold">{SITE_CONFIG.contact.phoneDisplay}</p>
          </a>

          {/* WhatsApp */}
          <a
            href={`https://wa.me/${SITE_CONFIG.contact.whatsapp}`}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-card p-6 rounded-xl shadow-soft hover-lift text-center border border-border group"
          >
            <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4 group-hover:bg-primary group-hover:text-primary-foreground transition-smooth">
              <MessageCircle className="w-8 h-8 text-primary group-hover:text-primary-foreground" />
            </div>
            <h3 className="font-bold text-lg mb-2 text-foreground">واتساب</h3>
            <p className="text-sm text-muted-foreground mb-3">راسلنا عبر واتساب</p>
            <p className="text-primary font-bold">أرسل رسالة</p>
          </a>

          {/* WhatsApp Group */}
          <a
            href={SITE_CONFIG.contact.whatsappGroup}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-card p-6 rounded-xl shadow-soft hover-lift text-center border border-border group"
          >
            <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4 group-hover:bg-primary group-hover:text-primary-foreground transition-smooth">
              <Users className="w-8 h-8 text-primary group-hover:text-primary-foreground" />
            </div>
            <h3 className="font-bold text-lg mb-2 text-foreground">جروب الواتساب</h3>
            <p className="text-sm text-muted-foreground mb-3">انضم لمجتمعنا</p>
            <p className="text-primary font-bold">انضم الآن</p>
          </a>

          {/* Email */}
          <a
            href={`mailto:${SITE_CONFIG.contact.email}`}
            className="bg-card p-6 rounded-xl shadow-soft hover-lift text-center border border-border group"
          >
            <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4 group-hover:bg-primary group-hover:text-primary-foreground transition-smooth">
              <Mail className="w-8 h-8 text-primary group-hover:text-primary-foreground" />
            </div>
            <h3 className="font-bold text-lg mb-2 text-foreground">البريد الإلكتروني</h3>
            <p className="text-sm text-muted-foreground mb-3">راسلنا عبر الإيميل</p>
            <p className="text-primary font-bold text-xs break-all">{SITE_CONFIG.contact.email}</p>
          </a>
        </div>

        {/* Social Media */}
        <div className="bg-gradient-hero text-primary-foreground rounded-xl p-8 shadow-large mb-12">
          <h2 className="text-2xl font-bold mb-6 text-center">تابعنا على السوشيال ميديا</h2>
          <div className="flex justify-center gap-6">
            <a
              href={SITE_CONFIG.social.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className="w-16 h-16 rounded-full bg-white/10 hover:bg-white hover:text-primary flex items-center justify-center transition-smooth shadow-medium group"
              aria-label="Facebook"
            >
              <Facebook className="w-8 h-8 text-white group-hover:text-primary" />
            </a>
            <a
              href={SITE_CONFIG.social.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="w-16 h-16 rounded-full bg-white/10 hover:bg-white hover:text-primary flex items-center justify-center transition-smooth shadow-medium group"
              aria-label="Instagram"
            >
              <Instagram className="w-8 h-8 text-white group-hover:text-primary" />
            </a>
            <a
              href={SITE_CONFIG.social.tiktok}
              target="_blank"
              rel="noopener noreferrer"
              className="w-16 h-16 rounded-full bg-white/10 hover:bg-white hover:text-primary flex items-center justify-center transition-smooth shadow-medium group"
              aria-label="TikTok"
            >
              <svg className="w-8 h-8 fill-white group-hover:fill-primary" viewBox="0 0 24 24">
                <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"/>
              </svg>
            </a>
          </div>
        </div>

        {/* Contact Card */}
        <div className="max-w-2xl mx-auto bg-card rounded-xl p-8 shadow-soft border border-border">
          <div className="text-center mb-8">
            <h3 className="text-2xl font-bold text-foreground mb-2">معلومات التواصل</h3>
            <p className="text-muted-foreground">نحن في خدمتك دائماً</p>
          </div>

          <div className="space-y-6">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                <Phone className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h4 className="font-bold text-foreground mb-1">التليفون</h4>
                <a href={`tel:${SITE_CONFIG.contact.phone}`} className="text-muted-foreground hover:text-primary transition-smooth">
                  {SITE_CONFIG.contact.phoneDisplay}
                </a>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                <MessageCircle className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h4 className="font-bold text-foreground mb-1">واتساب</h4>
                <a 
                  href={`https://wa.me/${SITE_CONFIG.contact.whatsapp}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-muted-foreground hover:text-primary transition-smooth"
                >
                  {SITE_CONFIG.contact.phoneDisplay}
                </a>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                <Mail className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h4 className="font-bold text-foreground mb-1">البريد الإلكتروني</h4>
                <a 
                  href={`mailto:${SITE_CONFIG.contact.email}`}
                  className="text-muted-foreground hover:text-primary transition-smooth break-all"
                >
                  {SITE_CONFIG.contact.email}
                </a>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                <Clock className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h4 className="font-bold text-foreground mb-1">ساعات العمل</h4>
                <p className="text-muted-foreground">{SITE_CONFIG.contact.workingHours}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}