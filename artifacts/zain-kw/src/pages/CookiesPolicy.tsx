import { Link } from "wouter";

const cookieTypes = [
  {
    name: "الكوكيز الضرورية",
    name_en: "Essential Cookies",
    desc: "هذه الكوكيز ضرورية لعمل الصفحة بشكل صحيح ولا يمكن تعطيلها. تشمل حفظ تفضيلاتك الأساسية مثل قبول الكوكيز.",
    required: true,
    color: "text-green-400",
    bg: "bg-green-500/10 border-green-500/20",
  },
  {
    name: "كوكيز التحليل",
    name_en: "Analytics Cookies",
    desc: "تساعدنا على فهم كيفية تفاعل الزوار مع صفحتنا من خلال جمع بيانات مجهولة الهوية مثل عدد الزيارات والصفحات الأكثر مشاهدة.",
    required: false,
    color: "text-blue-400",
    bg: "bg-blue-500/10 border-blue-500/20",
  },
  {
    name: "كوكيز الأداء",
    name_en: "Performance Cookies",
    desc: "تُجمع لتحسين سرعة الصفحة وأدائها. تساعد في تحديد المشكلات التقنية وتحسين تجربة المستخدم.",
    required: false,
    color: "text-purple-400",
    bg: "bg-purple-500/10 border-purple-500/20",
  },
  {
    name: "كوكيز التخصيص",
    name_en: "Preference Cookies",
    desc: "تحفظ تفضيلاتك مثل اللغة والإعدادات لتقديم تجربة أكثر تخصيصاً في زياراتك اللاحقة.",
    required: false,
    color: "text-yellow-400",
    bg: "bg-yellow-500/10 border-yellow-500/20",
  },
];

export default function CookiesPolicy() {
  return (
    <div className="gradient-bg min-h-screen" dir="rtl">
      <div className="relative z-10 max-w-2xl mx-auto px-4 py-10">
        {/* Header */}
        <div className="flex items-center gap-3 mb-8">
          <Link
            href="/"
            className="w-9 h-9 rounded-full bg-white/8 flex items-center justify-center hover:bg-white/15 transition-colors"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4 text-gray-300 rotate-180">
              <polyline points="9 18 15 12 9 6"/>
            </svg>
          </Link>
          <h1 className="text-2xl font-black gold-text">سياسة الكوكيز</h1>
        </div>

        <div className="bg-white/5 backdrop-blur-sm border border-white/8 rounded-3xl p-6 md:p-8 space-y-6 text-gray-300 leading-relaxed">

          <p className="text-sm text-gray-400">
            آخر تحديث: {new Date().toLocaleDateString("ar-KW", { year: "numeric", month: "long", day: "numeric" })}
          </p>

          <section className="space-y-3">
            <h2 className="text-lg font-bold text-white">ما هي الكوكيز؟</h2>
            <p className="text-sm">
              الكوكيز (ملفات تعريف الارتباط) هي ملفات نصية صغيرة يتم تخزينها على جهازك عند زيارتك لمواقع الويب. تساعد الكوكيز المواقع على تذكر معلوماتك وتفضيلاتك لتحسين تجربة الاستخدام وتقديم خدمة أفضل.
            </p>
          </section>

          <div className="w-full h-px bg-white/8"></div>

          <section className="space-y-3">
            <h2 className="text-lg font-bold text-white">لماذا نستخدم الكوكيز؟</h2>
            <p className="text-sm">نستخدم الكوكيز لعدة أغراض:</p>
            <ul className="space-y-2 text-sm">
              {[
                "تشغيل الصفحة وضمان عملها بشكل صحيح.",
                "حفظ تفضيلاتك (مثل قبولك لسياسة الكوكيز).",
                "تحليل كيفية استخدام الزوار للصفحة لتحسينها.",
                "تقديم محتوى ملائم وتجربة مخصصة.",
              ].map((item, i) => (
                <li key={i} className="flex gap-3">
                  <span className="mt-1 w-1.5 h-1.5 rounded-full bg-yellow-500 shrink-0"></span>
                  <span className="text-gray-300">{item}</span>
                </li>
              ))}
            </ul>
          </section>

          <div className="w-full h-px bg-white/8"></div>

          <section className="space-y-4">
            <h2 className="text-lg font-bold text-white">أنواع الكوكيز التي نستخدمها</h2>
            <div className="space-y-3">
              {cookieTypes.map((type, i) => (
                <div key={i} className={`rounded-2xl border p-4 space-y-2 ${type.bg}`}>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className={`font-bold text-sm ${type.color}`}>{type.name}</p>
                      <p className="text-gray-500 text-xs">{type.name_en}</p>
                    </div>
                    {type.required ? (
                      <span className="text-xs bg-green-500/20 text-green-400 px-2.5 py-1 rounded-full font-semibold">
                        ضروري
                      </span>
                    ) : (
                      <span className="text-xs bg-white/10 text-gray-400 px-2.5 py-1 rounded-full font-semibold">
                        اختياري
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-gray-400 leading-relaxed">{type.desc}</p>
                </div>
              ))}
            </div>
          </section>

          <div className="w-full h-px bg-white/8"></div>

          <section className="space-y-3">
            <h2 className="text-lg font-bold text-white">مدة الاحتفاظ بالكوكيز</h2>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between items-center py-2 border-b border-white/5">
                <span className="text-gray-300">كوكيز الجلسة</span>
                <span className="text-gray-400 text-xs">تُحذف عند إغلاق المتصفح</span>
              </div>
              <div className="flex justify-between items-center py-2 border-b border-white/5">
                <span className="text-gray-300">كوكيز الموافقة</span>
                <span className="text-gray-400 text-xs">سنة واحدة</span>
              </div>
              <div className="flex justify-between items-center py-2 border-b border-white/5">
                <span className="text-gray-300">كوكيز التحليل</span>
                <span className="text-gray-400 text-xs">13 شهراً</span>
              </div>
              <div className="flex justify-between items-center py-2">
                <span className="text-gray-300">كوكيز التخصيص</span>
                <span className="text-gray-400 text-xs">6 أشهر</span>
              </div>
            </div>
          </section>

          <div className="w-full h-px bg-white/8"></div>

          <section className="space-y-3">
            <h2 className="text-lg font-bold text-white">كيفية التحكم في الكوكيز</h2>
            <p className="text-sm">
              يمكنك التحكم في الكوكيز وإدارتها بعدة طرق:
            </p>
            <ul className="space-y-2 text-sm">
              {[
                "إعدادات المتصفح: يمكنك ضبط متصفحك لرفض جميع الكوكيز أو الإشعار عند إرسال كوكيز جديدة.",
                "حذف الكوكيز: يمكنك حذف الكوكيز المخزنة على جهازك في أي وقت من خلال إعدادات المتصفح.",
                "الوضع الخاص: استخدام وضع التصفح الخاص أو وضع التخفي يمنع تخزين معظم الكوكيز.",
                "ملحقات المتصفح: توفر بعض الملحقات خيارات تحكم أكثر تفصيلاً في الكوكيز.",
              ].map((item, i) => (
                <li key={i} className="flex gap-3">
                  <span className="mt-1 w-1.5 h-1.5 rounded-full bg-yellow-500 shrink-0"></span>
                  <span className="text-gray-300">{item}</span>
                </li>
              ))}
            </ul>
            <div className="bg-yellow-500/10 border border-yellow-500/20 rounded-2xl p-3 mt-2">
              <p className="text-xs text-yellow-300/80">
                تنبيه: قد يؤثر تعطيل الكوكيز على بعض وظائف الصفحة وتجربة الاستخدام.
              </p>
            </div>
          </section>

          <div className="w-full h-px bg-white/8"></div>

          <section className="space-y-3">
            <h2 className="text-lg font-bold text-white">كوكيز الطرف الثالث</h2>
            <p className="text-sm">
              قد تستخدم بعض الخدمات المدمجة في صفحتنا كوكيز خاصة بها، مثل خدمات التحليل (Google Analytics). هذه الكوكيز تخضع لسياسات الخصوصية الخاصة بمزوديها. يمكنك مراجعة سياسات الخصوصية الخاصة بـ Google Analytics للاطلاع على مزيد من المعلومات.
            </p>
          </section>

          <div className="w-full h-px bg-white/8"></div>

          <section className="space-y-3">
            <h2 className="text-lg font-bold text-white">الموافقة على الكوكيز</h2>
            <p className="text-sm">
              باستمرار استخدامك لهذه الصفحة بعد ظهور إشعار الكوكيز والضغط على زر "موافق"، فإنك توافق على استخدامنا للكوكيز وفقاً لهذه السياسة. يمكنك سحب موافقتك في أي وقت عن طريق حذف الكوكيز من متصفحك.
            </p>
          </section>

          <div className="w-full h-px bg-white/8"></div>

          <section className="space-y-3">
            <h2 className="text-lg font-bold text-white">تحديثات السياسة</h2>
            <p className="text-sm">
              قد نقوم بتحديث هذه السياسة من وقت لآخر لتعكس التغييرات في استخدامنا للكوكيز أو لأسباب تشغيلية أو قانونية أو تنظيمية. ننصحك بمراجعة هذه الصفحة بانتظام للاطلاع على أحدث إصدار.
            </p>
          </section>
        </div>

        {/* Footer nav */}
        <div className="mt-6 flex items-center justify-center gap-4 flex-wrap">
          <Link href="/" className="text-gray-500 hover:text-yellow-400 text-xs transition-colors">الصفحة الرئيسية</Link>
          <span className="text-gray-600 text-xs">•</span>
          <Link href="/privacy" className="text-gray-500 hover:text-yellow-400 text-xs transition-colors">سياسة الخصوصية</Link>
          <span className="text-gray-600 text-xs">•</span>
          <Link href="/security" className="text-gray-500 hover:text-yellow-400 text-xs transition-colors">قواعد الأمان</Link>
        </div>
      </div>
    </div>
  );
}
