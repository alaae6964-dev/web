export default function AboutPage() {
  return (
    <div className="max-w-4xl mx-auto py-12 px-6 text-right space-y-12 animate-in fade-in duration-500">
      {/* رأس الصفحة */}
      <section className="text-center space-y-4">
        <h1 className="text-5xl font-black text-primary drop-shadow-sm">عن منصة نوعية</h1>
        <p className="text-xl text-secondary max-w-2xl mx-auto leading-relaxed">
          نحن هنا لتبسيط عالم البرمجة والذكاء الاصطناعي لطلاب المرحلة الإعدادية في مصر.
        </p>
      </section>

      {/* المحتوى الرئيسي */}
      <div className="grid md:grid-cols-2 gap-8">
        <div className="bg-white dark:bg-slate-800 p-8 rounded-3xl shadow-sm border border-slate-100 dark:border-slate-700">
          <h2 className="text-2xl font-bold mb-4 text-blue-600 flex items-center gap-2">
            <span>🎯</span> أهدافنا التعليمية
          </h2>
          <ul className="space-y-4">
            <li className="flex gap-2">
              <span className="text-primary">●</span>
              <span>تعريف الطلاب بمفهوم البرمجة وكيفية كتابة الأوامر للحاسوب[cite: 1].</span>
            </li>
            <li className="flex gap-2">
              <span className="text-primary">●</span>
              <span>شرح أنواع البيانات المختلفة (Integer, String, Boolean) بالتفصيل[cite: 1].</span>
            </li>
            <li className="flex gap-2">
              <span className="text-primary">●</span>
              <span>توضيح خصائص البيانات مثل النوع والقيمة والحجم لتنظيم الذاكرة[cite: 1].</span>
            </li>
          </ul>
        </div>

        <div className="bg-white dark:bg-slate-800 p-8 rounded-3xl shadow-sm border border-slate-100 dark:border-slate-700">
          <h2 className="text-2xl font-bold mb-4 text-green-600 flex items-center gap-2">
            <span>💡</span> لماذا منصة نوعية؟
          </h2>
          <p className="leading-relaxed">
            لأننا نؤمن أن تعلم البرمجة يبدأ من فهم "المنطق" قبل "الكود". نوفر دروساً مبسطة عن البيانات المركبة كالمصفوفات والقوائم والقواميس لتأسيس جيل من المبرمجين المبدعين[cite: 1].
          </p>
        </div>
      </div>

      {/* قسم الإحصائيات/المنهج */}
      <section className="bg-slate-900 text-white p-10 rounded-3xl text-center shadow-xl">
        <h2 className="text-3xl font-black mb-6">محتوى تعليمي معتمد</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-8">
          <div>
            <div className="text-4xl font-bold text-yellow-400">100%</div>
            <div className="text-slate-400 text-sm">مطابق للمنهج المصري[cite: 1]</div>
          </div>
          <div>
            <div className="text-4xl font-bold text-blue-400">5+</div>
            <div className="text-slate-400 text-sm">أنواع بيانات مشروحة[cite: 1]</div>
          </div>
          <div className="col-span-2 md:col-span-1">
            <div className="text-4xl font-bold text-green-400">24/7</div>
            <div className="text-slate-400 text-sm">متاح للتعلم دائماً</div>
          </div>
        </div>
      </section>

      <div className="text-center pb-10">
        <a href="/units" className="inline-block bg-primary text-white px-10 py-4 rounded-full font-black text-lg hover:scale-105 transition-all shadow-lg">
          ابدأ رحلتك التعليمية الآن
        </a>
      </div>
    </div>
  );
}