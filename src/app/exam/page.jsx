"use client";
import { useState } from 'react';

export default function ExamPage() {
  const [showResult, setShowResult] = useState(false);
  const [score, setScore] = useState(0);

  const questions = [
    {
      id: 1,
      question: "ما هي العملية التي يتم فيها كتابة أوامر وتعليمات يفهمها الحاسوب؟",
      options: ["التصميم", "البرمجة", "الذكاء الاصطناعي"],
      answer: "البرمجة"
    },
    {
      id: 2,
      question: "أي من الآتي يستخدم لتخزين الكلمات والجمل مثل 'Programming'؟",
      options: ["Integer", "String", "Character"],
      answer: "String"
    },
    {
      id: 3,
      question: "نوع البيانات الذي يخزن قيمة واحدة فقط مثل 'ب' أو '7' هو:[cite: 1]",
      options: ["Boolean", "Character", "Array"],
      answer: "Character"
    },
    {
      id: 4,
      question: "تخزن البيانات على شكل (مفتاح وقيمة) في:[cite: 1]",
      options: ["المصفوفة (Array)", "القائمة (List)", "القاموس (Dictionary)"],
      answer: "القاموس (Dictionary)"
    },
    {
      id: 5,
      question: "الهدف من خاصية 'الحجم (Size)' في البيانات هو:[cite: 1]",
      options: ["تحسين سرعة البرنامج", "تنظيم استخدام ذاكرة الحاسوب", "تحديد نوع القيمة"],
      answer: "تنظيم استخدام ذاكرة الحاسوب"
    }
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    let currentScore = 0;

    questions.forEach((q, index) => {
      if (formData.get(`q${index}`) === q.answer) {
        currentScore++;
      }
    });

    setScore(currentScore);
    setShowResult(true);
    window.scrollTo(0, 0); // للعودة للأعلى لرؤية النتيجة
  };

  return (
    <div className="max-w-3xl mx-auto py-10 px-6 text-right space-y-8 animate-in fade-in duration-500">
      <div className="flex justify-between items-center border-b-4 border-yellow-500 pb-4">
        <h1 className="text-3xl font-black text-slate-900 dark:text-white">اختبار المبرمج الصغير 🎓[cite: 1]</h1>
        <a href="/units" className="text-primary hover:underline font-bold text-sm">← العودة للدروس</a>
      </div>

      {showResult && (
        <div className={`p-6 rounded-2xl text-center shadow-lg animate-bounce ${score >= 3 ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
          <h2 className="text-2xl font-black mb-2">
            {score >= 3 ? "عمل رائع! لقد نجحت 🎉" : "حاول مرة أخرى، يمكنك فعلها! 💪"}
          </h2>
          <p className="text-xl">لقد حصلت على {score} من {questions.length}</p>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        {questions.map((q, index) => (
          <div key={q.id} className="bg-white dark:bg-slate-800 p-6 rounded-3xl shadow-sm border border-slate-100 dark:border-slate-700">
            <p className="text-lg font-bold mb-4 flex gap-2">
              <span className="text-primary">{q.id}-</span>
              {q.question}
            </p>
            <div className="grid gap-3">
              {q.options.map((option) => (
                <label key={option} className="flex items-center gap-3 p-4 border-2 border-slate-50 dark:border-slate-900 rounded-xl cursor-pointer hover:border-primary hover:bg-blue-50/50 transition-all">
                  <input 
                    type="radio" 
                    name={`q${index}`} 
                    value={option} 
                    className="w-5 h-5 accent-primary" 
                    required 
                  />
                  <span className="font-medium">{option}</span>
                </label>
              ))}
            </div>
          </div>
        ))}

        <button 
          type="submit" 
          className="w-full bg-primary text-white py-5 rounded-2xl font-black text-xl shadow-xl hover:scale-[1.02] active:scale-95 transition-all"
        >
          إرسال الإجابات وتصحيح الاختبار
        </button>
      </form>
    </div>
  );
}