export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center py-20 text-center space-y-8">
      <h1 className="text-6xl font-black text-slate-900 dark:text-white">
        مرحباً بك في منصة <span className="text-primary underline decoration-yellow-400">نـوعـيـة</span>
      </h1>
      <p className="text-xl text-secondary max-w-2xl leading-relaxed">
        رحلتك لتعلم البرمجة تبدأ من هنا. قمنا بتنظيم المحتوى التعليمي لمساعدتك على فهم أنواع البيانات وأساسيات الخوارزميات بكل سهولة.
      </p>
      <div className="flex gap-4">
        <a href="/units" className="bg-primary text-white px-8 py-4 rounded-full font-bold shadow-lg hover:scale-105 transition">
          ابدأ التعلم الآن
        </a>
      </div>
    </div>
  );
}