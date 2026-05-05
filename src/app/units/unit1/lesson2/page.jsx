"use client";
import React from 'react';

export default function Lesson2() {
  // الرابط الجديد الذي أرسلتيه (تم تحويله لـ embed)
  const mainVideoUrl = "https://www.youtube.com/embed/r0OuA1Q8jOo";

  const dataTypes = [
    { name: "أعداد صحيحة (Integer)", examples: "10، -4، +66", color: "border-r-blue-500" },
    { name: "أعداد كسرية (Real / Decimal)", examples: "56.5، -88.32، +51.22", color: "border-r-green-500" },
    { name: "بيانات نصية (String)", examples: '"Ahmed"، "مرحبا"', color: "border-r-purple-500" },
    { name: "بيانات منطقية (Boolean)", examples: "True / False", color: "border-r-red-500" },
    { name: "بيانات حرفية (Character)", examples: "'A'، 'ب'، '7'", color: "border-r-yellow-500" }
  ];

  return (
    <div className="max-w-5xl mx-auto py-10 px-6 space-y-12 text-right animate-in fade-in duration-500">
      
      {/* 1. الهيدر */}
      <header className="relative h-64 rounded-3xl overflow-hidden shadow-2xl mb-12">
        <img 
          src="https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=1000&auto=format&fit=crop" 
          alt="Data Types" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-l from-blue-900/80 to-transparent flex flex-col justify-center p-10">
          <h1 className="text-4xl font-black text-white mb-2">أنواع البيانات وخصائصها</h1>
          <p className="text-blue-100 text-lg font-light">تعلم كيف يصنف الحاسوب المعلومات لتنظيم الذاكرة</p>
        </div>
      </header>

      {/* 2. الفيديو الأساسي (المعدل) */}
      <section className="bg-blue-50 dark:bg-blue-900/20 p-8 rounded-3xl border border-blue-100">
        <h3 className="text-2xl font-bold mb-6 text-blue-700 dark:text-blue-400 flex items-center gap-3">
          <span>🎥</span> فيديو توضيحي: شرح أنواع البيانات
        </h3>
        <div className="aspect-video rounded-2xl overflow-hidden shadow-xl border-4 border-white dark:border-slate-800 bg-black">
          <iframe 
            className="w-full h-full"
            src={mainVideoUrl} 
            title="Data Types Explanation"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
          ></iframe>
        </div>
        <p className="mt-4 text-center text-slate-600 dark:text-slate-400 text-sm italic">
            شرح شامل لأنواع البيانات وكيفية التعامل معها في البرمجة
        </p>
      </section>

      {/* 3. أنواع البيانات البسيطة */}
      <section className="space-y-8">
        <div className="flex flex-col md:flex-row items-center gap-8 bg-white dark:bg-slate-800 p-8 rounded-3xl shadow-sm border border-slate-100">
            <div className="flex-1 order-2 md:order-1">
              <h2 className="text-2xl font-bold mb-6 pr-4 border-r-4 border-blue-600">البيانات البسيطة (Simple Data)</h2>
              <p className="text-slate-600 dark:text-slate-400 mb-6 leading-relaxed">
                تعتبر هذه البيانات هي اللبنات الأساسية لأي برنامج، حيث يتعامل الحاسوب مع الأرقام والنصوص بشكل منفصل.
              </p>
              <div className="grid gap-4 sm:grid-cols-2">
                 {dataTypes.map((item, i) => (
                  <div key={i} className={`p-4 bg-slate-50 dark:bg-slate-900/50 rounded-xl border-r-4 ${item.color} text-sm`}>
                    <span className="font-bold block mb-1">{item.name}</span>
                    <code className="text-blue-600">{item.examples}</code>
                  </div>
                 ))}
              </div>
            </div>
            <div className="flex-1 order-1 md:order-2">
              <img 
                src="https://images.unsplash.com/photo-1516116216624-53e697fedbea?q=80&w=800&auto=format&fit=crop" 
                alt="Programming data"
                className="rounded-2xl shadow-lg border-2 border-slate-50"
              />
            </div>
        </div>
      </section>

      {/* 4. قسم الثوابت والفيديوهات الإضافية */}
      <section className="bg-slate-100 dark:bg-slate-900 p-8 rounded-3xl border-2 border-dashed border-slate-300">
        <h2 className="text-2xl font-bold text-slate-800 dark:text-white mb-6 flex items-center gap-2">
          🔢 الثوابت والمتغيرات
        </h2>
        <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-4">
               <a href="https://youtu.be/r0OuA1Q8jOo" target="_blank" className="flex items-center p-4 bg-white dark:bg-slate-800 rounded-2xl shadow-sm hover:bg-blue-50 transition-all border border-transparent hover:border-blue-200">
                  <span className="bg-red-100 text-red-600 p-2 rounded-lg ml-3">🎥</span>
                  <div className="text-right">
                    <p className="font-bold text-gray-800 dark:text-gray-200 text-sm">شرح مفصل: ليه بنستخدم الثوابت؟</p>
                    <p className="text-xs text-slate-500">مشاهدة على يوتيوب</p>
                  </div>
               </a>
               <a href="https://www.youtube.com/playlist?list=PLr0OuA1Q8jOo" target="_blank" className="flex items-center p-4 bg-white dark:bg-slate-800 rounded-2xl shadow-sm hover:bg-green-50 transition-all border border-transparent hover:border-green-200">
                  <span className="bg-green-100 text-green-600 p-2 rounded-lg ml-3">🔢</span>
                  <div className="text-right">
                    <p className="font-bold text-gray-800 dark:text-gray-200 text-sm">Playlist الثوابت كاملة</p>
                    <p className="text-xs text-slate-500">سلسلة دروس تعليمية</p>
                  </div>
               </a>
            </div>
            <div className="bg-blue-600 text-white p-6 rounded-2xl flex flex-col justify-center">
                <p className="text-lg font-bold mb-2">💡 معلومة سريعة</p>
                <p className="text-sm opacity-90 leading-relaxed">
                    الثابت (Constant) هو مكان في الذاكرة قيمته لا تتغير أبداً أثناء تشغيل البرنامج، مثل قيمة "ط" (Pi) في الرياضيات.
                </p>
            </div>
        </div>
      </section>

      {/* 5. زر الانتقال للاختبار */}
      <footer className="flex justify-center pt-10">
        <a 
          href="/exam" 
          className="group flex items-center gap-4 bg-yellow-500 text-white px-12 py-5 rounded-2xl font-black text-xl shadow-lg hover:bg-yellow-600 hover:scale-105 transition-all"
        >
          <span>اختبر معلوماتك الآن ✍️</span>
          <span className="bg-white/20 p-2 rounded-xl group-hover:translate-x-[-5px] transition-transform">←</span>
        </a>
      </footer>
    </div>
  );
}