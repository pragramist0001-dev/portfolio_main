import { useState } from 'react';
import { Copy, Check, ArrowUpRight, ArrowDownToLine, Send } from 'lucide-react';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { toast } from 'sonner';
import { useLanguage } from '../context/LanguageContext';
import { Loader } from './ui/loader';

export function Contact() {
  const { t } = useLanguage();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    telegram: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | null>(null);

  const handleCopy = (value: string, field: 'email' | 'phone') => {
    navigator.clipboard.writeText(value);
    setCopiedField(field);
    toast.success(t('contact.copied'));
    setTimeout(() => setCopiedField(null), 2000);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    const TELEGRAM_BOT_TOKEN = '8701498072:AAEVp6GsQ7Az68KFpm_X3cu7vP6E8n93I8o';
    const TELEGRAM_CHAT_ID = '6687531628';

    const text = `
New Contact Form Submission

Name: ${formData.name}
Email: ${formData.email}
Phone: ${formData.phone}
Telegram: ${formData.telegram || 'Not provided'}

Message:
${formData.message}
    `;

    try {
      const response = await fetch(`https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          chat_id: TELEGRAM_CHAT_ID,
          text: text,
        }),
      });

      if (response.ok) {
        toast.success(t('contact.form.success'));
        setFormData({ name: '', email: '', phone: '', telegram: '', message: '' });
      } else {
        toast.error(t('contact.form.error'));
      }
    } catch (error) {
      console.error('Error sending message:', error);
      toast.error(t('contact.form.error'));
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <section id="contact" className="py-16 md:py-24">
      <div className="container mx-auto px-4">
        <div className="max-w-2xl mb-12">
          <p className="text-xs font-mono uppercase tracking-widest text-zinc-500 dark:text-zinc-400 mb-2">
            {t('contact.badge')}
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-zinc-950 dark:text-white mb-3">
            {t('contact.title')}
          </h2>
          <p className="text-base text-zinc-600 dark:text-zinc-400">
            {t('contact.subtitle')}
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-10 items-start">
          {/* Left 5 cols: Direct Contact Table */}
          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-xl border border-zinc-200/90 dark:border-zinc-800 bg-white/95 dark:bg-[#111114]/85 backdrop-blur-xs shadow-[0_2px_8px_rgba(15,23,42,0.04)] dark:shadow-none divide-y divide-zinc-200/80 dark:divide-zinc-800">
              {/* Availability */}
              <div className="p-4 flex items-center gap-2.5 text-sm text-zinc-700 dark:text-zinc-300">
                <span className="w-2 h-2 rounded-full bg-emerald-500 shrink-0" />
                <span>{t('contact.availableNow')}</span>
              </div>

              {/* Email */}
              <div className="p-4 flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <div className="text-xs font-mono text-zinc-500 dark:text-zinc-400">
                    {t('contact.info.email')}
                  </div>
                  <a
                    href="mailto:pragramist0001@gmail.com"
                    className="text-sm font-medium text-zinc-950 dark:text-white hover:underline truncate block"
                  >
                    pragramist0001@gmail.com
                  </a>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy('pragramist0001@gmail.com', 'email')}
                  className="p-2 rounded-lg border border-zinc-200 dark:border-zinc-800 text-zinc-500 hover:text-zinc-950 dark:hover:text-white cursor-pointer shrink-0"
                  title={t('contact.copyAction')}
                >
                  {copiedField === 'email' ? <Check size={14} className="text-emerald-500" /> : <Copy size={14} />}
                </button>
              </div>

              {/* Phone */}
              <div className="p-4 flex items-center justify-between gap-3">
                <div>
                  <div className="text-xs font-mono text-zinc-500 dark:text-zinc-400">
                    {t('contact.info.phone')}
                  </div>
                  <a
                    href="tel:+998995824787"
                    className="text-sm font-medium text-zinc-950 dark:text-white hover:underline block"
                  >
                    +998 99 582 47 87
                  </a>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy('+998995824787', 'phone')}
                  className="p-2 rounded-lg border border-zinc-200 dark:border-zinc-800 text-zinc-500 hover:text-zinc-950 dark:hover:text-white cursor-pointer shrink-0"
                  title={t('contact.copyAction')}
                >
                  {copiedField === 'phone' ? <Check size={14} className="text-emerald-500" /> : <Copy size={14} />}
                </button>
              </div>

              {/* Telegram */}
              <a
                href="https://t.me/w_CoDe_w"
                target="_blank"
                rel="noopener noreferrer"
                className="p-4 flex items-center justify-between gap-3 hover:bg-zinc-50 dark:hover:bg-zinc-900/50 transition-colors"
              >
                <div>
                  <div className="text-xs font-mono text-zinc-500 dark:text-zinc-400">
                    {t('contact.info.telegram')}
                  </div>
                  <div className="text-sm font-medium text-zinc-950 dark:text-white">
                    @w_CoDe_w
                  </div>
                </div>
                <ArrowUpRight size={15} className="text-zinc-400" />
              </a>

              {/* Location */}
              <div className="p-4">
                <div className="text-xs font-mono text-zinc-500 dark:text-zinc-400">
                  {t('contact.info.location')}
                </div>
                <div className="text-sm font-medium text-zinc-950 dark:text-white">
                  Termiz, Surxandaryo, O&apos;zbekiston
                </div>
              </div>
            </div>

            {/* Download CV Row */}
            <a
              href="/cv.pdf"
              download
              className="flex items-center justify-between p-4 rounded-xl border border-zinc-200/90 dark:border-zinc-800 bg-white/95 dark:bg-zinc-900/60 shadow-[0_2px_8px_rgba(15,23,42,0.04)] dark:shadow-none hover:border-zinc-300 dark:hover:border-zinc-600 transition-colors"
            >
              <div>
                <div className="font-display font-semibold text-sm text-zinc-950 dark:text-white">
                  {t('contact.downloadCVTitle')}
                </div>
                <div className="text-xs text-zinc-500 dark:text-zinc-400">
                  {t('contact.downloadCVDesc')}
                </div>
              </div>
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-zinc-900 text-white dark:bg-white dark:text-zinc-950 text-xs font-medium shrink-0">
                <ArrowDownToLine size={13} />
                PDF
              </span>
            </a>
          </div>

          {/* Right 7 cols: Direct Message Form */}
          <div className="lg:col-span-7 rounded-xl border border-zinc-200/90 dark:border-zinc-800 bg-white/95 dark:bg-[#111114]/85 backdrop-blur-xs shadow-[0_2px_8px_rgba(15,23,42,0.04)] dark:shadow-none p-6 sm:p-8">
            <div className="mb-6">
              <h3 className="font-display text-xl font-semibold text-zinc-950 dark:text-white">
                {t('contact.directTitle')}
              </h3>
              <p className="text-sm text-zinc-500 dark:text-zinc-400 mt-1">
                {t('contact.directSubtitle')}
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="name" className="block text-xs font-medium mb-1.5 text-zinc-700 dark:text-zinc-300">
                    {t('contact.form.name')} *
                  </label>
                  <Input
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    placeholder={t('contact.form.name')}
                    className="h-10 rounded-lg bg-zinc-50/70 dark:bg-zinc-950/60 border-zinc-200 dark:border-zinc-800"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-xs font-medium mb-1.5 text-zinc-700 dark:text-zinc-300">
                    {t('contact.form.email')} *
                  </label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    placeholder="name@example.com"
                    className="h-10 rounded-lg bg-zinc-50/70 dark:bg-zinc-950/60 border-zinc-200 dark:border-zinc-800"
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="phone" className="block text-xs font-medium mb-1.5 text-zinc-700 dark:text-zinc-300">
                    {t('contact.form.phone')} *
                  </label>
                  <Input
                    id="phone"
                    name="phone"
                    type="tel"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    placeholder="+998 99 582 47 87"
                    className="h-10 rounded-lg bg-zinc-50/70 dark:bg-zinc-950/60 border-zinc-200 dark:border-zinc-800"
                  />
                </div>
                <div>
                  <label htmlFor="telegram" className="block text-xs font-medium mb-1.5 text-zinc-700 dark:text-zinc-300">
                    {t('contact.form.telegram')}
                  </label>
                  <Input
                    id="telegram"
                    name="telegram"
                    value={formData.telegram}
                    onChange={handleChange}
                    placeholder="@username"
                    className="h-10 rounded-lg bg-zinc-50/70 dark:bg-zinc-950/60 border-zinc-200 dark:border-zinc-800"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="message" className="block text-xs font-medium mb-1.5 text-zinc-700 dark:text-zinc-300">
                  {t('contact.form.message')} *
                </label>
                <Textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  placeholder={t('contact.form.messagePlaceholder')}
                  rows={5}
                  className="rounded-lg bg-zinc-50/70 dark:bg-zinc-950/60 border-zinc-200 dark:border-zinc-800 resize-none"
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full h-11 rounded-lg bg-zinc-900 text-white dark:bg-white dark:text-zinc-950 text-sm font-medium hover:opacity-90 transition-opacity disabled:opacity-60 inline-flex items-center justify-center gap-2 cursor-pointer"
              >
                {isSubmitting ? (
                  <>
                    <Loader variant="inline" />
                    <span>{t('contact.form.sending')}</span>
                  </>
                ) : (
                  <>
                    <Send size={15} strokeWidth={1.75} />
                    <span>{t('contact.form.send')}</span>
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
