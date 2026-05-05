export default function UnitsPage() {
  const units = [
    {
      id: 1,
      title: "الوحدة الأولى: البرمجة والذكاء الاصطناعي",
      description: "استكشاف مفاهيم البرمجة الأساسية وأنواع البيانات المختلفة وكيفية التعامل معها[cite: 1].",
      icon: "💻",
      // صورة تعبيرية للبرمجة والذكاء الاصطناعي
      headerImage: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?q=80&w=1000&auto=format&fit=crop",
      lessons: [
        { title: "البرمجة والذكاء الاصطناعي", path: "/units/unit1/lesson1" },
        { title: "أنواع البيانات وخصائصها", path: "/units/unit1/lesson2" }
      ],
      // لون الإطار الجانبي والزر
      themeColor: "border-r-blue-600",
      btnBg: "bg-blue-600 hover:bg-blue-700"
    }
  ];

  return (
    <div className="max-w-5xl mx-auto py-10 px-4 space-y-12 text-right">
      {/* رأس الصفحة العام */}
      <header className="mb-16 border-r-8 border-yellow-500 pr-6">
        <h1 className="text-5xl font-black text-slate-900 dark:text-white leading-tight">
          وحدات المنهج الدراسي[cite: 1]
        </h1>
        <p className="text-secondary text-xl mt-3 font-medium">
          رحلة ممتعة تنتظرك لتعلم لغات المستقبل[cite: 1]
        </p>
      </header>

      <div className="grid gap-12">
        {units.map((unit) => (
          <section 
            key={unit.id} 
            className={`group bg-white dark:bg-slate-800 rounded-3xl overflow-hidden shadow-xl border-r-8 ${unit.themeColor} transition-all hover:shadow-2xl`}
          >
            {/* 1. Header Image - إضافة صورة رأسية للكارت */}
            <div className="h-48 w-full overflow-hidden relative">
              <img 
                src={unit.headerImage} 
                alt={unit.title} 
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-6">
                <span className="text-white text-3xl font-bold flex items-center gap-2">
                   {unit.icon} {unit.title}[cite: 1]
                </span>
              </div>
            </div>

            <div className="p-8 space-y-8">
              <p className="text-secondary text-lg leading-relaxed max-w-3xl">
                {unit.description}[cite: 1]
              </p>
              
              {/* 3. دروس الوحدة كأزرار بخلفيات ملونة */}
              <div className="grid sm:grid-cols-2 gap-6">
                {unit.lessons.map((lesson, idx) => (
                  <a 
                    key={idx} 
                    href={lesson.path} 
                    className={`flex items-center justify-between p-5 text-white rounded-2xl font-bold shadow-md transform transition active:scale-95 ${unit.btnBg}`}
                  >
                    <span>{lesson.title}[cite: 1]</span>
                    <span className="bg-white/20 p-2 rounded-lg">←</span>
                  </a>
                ))}
              </div>
              
              {/* زر الاختبار بتصميم مميز */}
              <div className="pt-6 border-t border-slate-100 dark:border-slate-700">
                <a 
                  href="/exam" 
                  className="inline-flex items-center gap-3 bg-yellow-500 text-white px-10 py-4 rounded-2xl font-black text-lg hover:bg-yellow-600 hover:shadow-lg transition-all"
                >
                  <span>📝 دخول اختبار الوحدة الأولى</span>
                </a>
              </div>
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}