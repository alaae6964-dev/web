import "./globals.css";

export const metadata = {
  title: "منصة نوعية التعليمية",
  description: "تعلم البرمجة ببساطة",
};

export default function RootLayout({ children }) {
  return (
    <html lang="ar" dir="rtl" className="h-full">
      <body className="min-h-full flex flex-col bg-background">
        <header className="bg-white dark:bg-slate-900 shadow-sm p-4 sticky top-0 z-50">
          <nav className="max-w-6xl mx-auto flex justify-between items-center">
            <h1 className="text-2xl font-bold text-primary">نـوعـيـة</h1>
            <div className="flex gap-6 font-medium">
              <a href="/" className="hover:text-primary transition">الرئيسية</a>
              <a href="/units" className="hover:text-primary transition">الوحدات</a>
              <a href="/about" className="hover:text-primary transition">عن المنصة</a>
            </div>
          </nav>
        </header>
        <main className="grow max-w-6xl mx-auto w-full p-6">
          {children}
        </main>
        <footer className="bg-slate-100 dark:bg-slate-900 p-6 text-center text-secondary border-t border-slate-200 dark:border-slate-800">
          جميع الحقوق محفوظة © 2026 - منصة نوعية
        </footer>
      </body>
    </html>
  );
}
