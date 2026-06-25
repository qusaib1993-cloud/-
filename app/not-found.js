export default function NotFound() {
  return (
    <div className="min-h-screen lux-bg flex flex-col items-center justify-center p-4 text-center font-sans" dir="rtl">
      <div className="glass p-8 rounded-3xl border border-gold/20 max-w-md">
        <h2 className="text-3xl font-display font-bold royal-text mb-3">الصفحة غير موجودة</h2>
        <p className="text-earth text-sm mb-6">عذراً، لم نتمكن من العثور على الصفحة التي تبحث عنها.</p>
        <a href="/" className="inline-block bg-royal text-goldLight px-6 py-2.5 rounded-full text-sm font-bold border border-gold/30 hover:bg-royal/90 transition">
          العودة للرئيسية
        </a>
      </div>
    </div>
  )
}
