"use client";
import React from 'react';

export default function Lesson1() {
  // الرابط الجديد الذي أرسلتيه بصيغة embed لضمان التشغيل المباشر داخل الموقع
  const videoUrl = "https://www.youtube.com/embed/MwQEaCsS6UM?rel=0&modestbranding=1";

  return (
    <div className="max-w-4xl mx-auto py-10 px-6 space-y-10 text-right animate-in fade-in duration-700">
      {/* التنقل */}
      <nav className="text-sm text-slate-500 mb-4 flex items-center gap-2 font-medium">
        <span>الوحدات</span> <span>/</span> 
        <span>الوحدة الأولى</span> <span>/</span> 
        <span className="text-blue-600">الدرس الأول</span>
      </nav>
      
      {/* الهيدر */}
      <header className="relative bg-blue-700 text-white rounded-3xl shadow-2xl overflow-hidden min-h-[200px] flex items-center p-10">
        <div className="relative z-10">
          <h1 className="text-4xl font-black mb-3 text-white">البرمجة والذكاء الاصطناعي</h1>
          <p className="text-xl opacity-90 font-light">مقدمة في لغات العصر وكيفية مخاطبة الآلة</p>
        </div>
      </header>

      {/* المحتوى */}
      <div className="grid gap-8">
        <section className="bg-white dark:bg-slate-800 p-8 rounded-3xl border-r-8 border-blue-500 shadow-md">
          <h2 className="text-2xl font-black text-blue-600 mb-6 flex items-center gap-3">
            <span className="bg-blue-100 p-2 rounded-lg">💻</span>
            ما هي البرمجة؟
          </h2>
          <p className="text-lg leading-relaxed">
            البرمجة هي عملية كتابة **أوامر وتعليمات** يفهمها الحاسوب لتنفيذ مهام محددة. 
            بدون هذه الأوامر، لا يمكن للحاسوب القيام بأي وظيفة.
          </p>
        </section>

        {/* قسم الفيديو الجديد بالتصميم المطلوب */}
        <section className="bg-blue-50 dark:bg-slate-900 p-6 rounded-[2rem] border-2 border-blue-100 dark:border-slate-700 shadow-lg">
          <h2 className="text-2xl font-bold text-blue-800 dark:text-blue-400 mb-6 flex items-center gap-2">
            🎬 فيديوهات توضيحية
          </h2>
          
          <div className="relative aspect-video rounded-2xl overflow-hidden shadow-2xl bg-black border-4 border-white dark:border-slate-800">
             <iframe 
                className="absolute inset-0 w-full h-full"
                src={videoUrl} 
                title="فيديو توضيحي: لغات البرمجة"
                /* الصلاحيات الضرورية للتشغيل داخل الصفحة وتفعيل وضع ملء الشاشة */
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
                allowFullScreen
                referrerPolicy="strict-origin-when-cross-origin"
                loading="lazy"
              ></iframe>
          </div>
          
          <div className="mt-6 space-y-3">
            <p className="text-blue-700 dark:text-blue-300 text-sm font-bold pr-2">شاهد الدرس مباشرة أو عبر اليوتيوب:</p>
            <a 
              href="https://youtu.be/MwQEaCsS6UM?si=jemYJJqS-S_OlBGA" 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center justify-between p-4 bg-white dark:bg-slate-800 rounded-xl shadow-sm hover:bg-blue-100 dark:hover:bg-blue-900 transition-colors text-sm font-bold text-gray-700 dark:text-gray-200 border border-blue-50"
            >
              <span className="flex items-center gap-2">
                <span className="text-red-600 text-lg">▶</span> شاهد الدرس على يوتيوب
              </span>
              <span className="text-slate-400">←</span>
            </a>
          </div>
        </section>
      </div>

      {/* الرابط للدرس الثاني */}
      <footer className="flex justify-start pt-6">
        <a 
          href="/units/unit1/lesson2" 
          className="bg-blue-600 text-white px-8 py-4 rounded-2xl font-black text-lg hover:bg-blue-700 transition-all shadow-xl hover:-translate-x-2 transform duration-300"
        >
          الدرس القادم: أنواع البيانات ←
        </a>
      </footer>
    </div>
  );
}