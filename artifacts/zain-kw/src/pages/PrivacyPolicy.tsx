import { Link } from "wouter";

export default function PrivacyPolicy() {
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
          <h1 className="text-2xl font-black gold-text">سياسة الخصوصية</h1>
        </div>

        <div className="bg-white/5 backdrop-blur-sm border border-white/8 rounded-3xl p-6 md:p-8 space-y-6 text-gray-300 leading-relaxed">

          <p className="text-sm text-gray-400">
            آخر تحديث: {new Date().toLocaleDateString("ar-KW", { year: "numeric", month: "long", day: "numeric" })}
          </p>

          <section className="space-y-3">
            <h2 className="text-lg font-bold text-white">مقدمة</h2>
            <p className="text-sm">
              مرحباً بك في صفحة زين KW. نحن نحترم خصوصيتك ونلتزم بحماية بياناتك الشخصية. توضح سياسة الخصوصية هذه كيفية جمع معلوماتك واستخدامها وحمايتها عند زيارتك لصفحتنا.
            </p>
          </section>

          <div className="w-full h-px bg-white/8"></div>

          <section className="space-y-3">
            <h2 className="text-lg font-bold text-white">المعلومات التي نجمعها</h2>
            <p className="text-sm">
              عند استخدامك لهذه الصفحة، قد نجمع أنواعاً مختلفة من المعلومات، تشمل:
            </p>
            <ul className="space-y-2 text-sm list-none pr-0">
              {[
                "بيانات الزيارة: مثل عنوان IP، نوع المتصفح، الصفحات التي زرتها، وتوقيت الزيارة.",
                "معلومات الجهاز: مثل نوع الجهاز ونظام التشغيل.",
                "ملفات تعريف الارتباط (الكوكيز): لتحسين تجربة الاستخدام.",
                "المعلومات التي تقدمها طوعاً عبر التواصل معنا على منصات التواصل الاجتماعي.",
              ].map((item, i) => (
                <li key={i} className="flex gap-3">
                  <span className="mt-1 w-1.5 h-1.5 rounded-full bg-yellow-500 shrink-0"></span>
                  <span className="text-gray-300">{item}</span>
                </li>
              ))}
            </ul>
          </section>

          <div className="w-full h-px bg-white/8"></div>

          <section className="space-y-3">
            <h2 className="text-lg font-bold text-white">كيف نستخدم معلوماتك</h2>
            <p className="text-sm">نستخدم المعلومات المجمعة للأغراض التالية:</p>
            <ul className="space-y-2 text-sm">
              {[
                "تشغيل وتحسين الصفحة وخدماتنا.",
                "تحليل أنماط الاستخدام لفهم ما يناسب زوارنا بشكل أفضل.",
                "ضمان أمان الصفحة والمستخدمين.",
                "الامتثال للمتطلبات القانونية والتنظيمية.",
              ].map((item, i) => (
                <li key={i} className="flex gap-3">
                  <span className="mt-1 w-1.5 h-1.5 rounded-full bg-yellow-500 shrink-0"></span>
                  <span className="text-gray-300">{item}</span>
                </li>
              ))}
            </ul>
          </section>

          <div className="w-full h-px bg-white/8"></div>

          <section className="space-y-3">
            <h2 className="text-lg font-bold text-white">مشاركة المعلومات مع أطراف ثالثة</h2>
            <p className="text-sm">
              لا نبيع معلوماتك الشخصية أو نتاجر بها مع أي جهة خارجية. قد نشارك بيانات مجهولة الهوية مع مزودي خدمات التحليل (مثل Google Analytics) لفهم أداء الصفحة. هذه الأطراف ملزمة بعدم استخدام معلوماتك لأي غرض آخر.
            </p>
          </section>

          <div className="w-full h-px bg-white/8"></div>

          <section className="space-y-3">
            <h2 className="text-lg font-bold text-white">روابط الطرف الثالث</h2>
            <p className="text-sm">
              تحتوي صفحتنا على روابط لمنصات تواصل اجتماعي ومواقع خارجية (Instagram، Twitter، Snapchat، TikTok، YouTube، وغيرها). نحن لسنا مسؤولين عن ممارسات الخصوصية لهذه المواقع. ننصحك بمراجعة سياسات الخصوصية الخاصة بكل منصة.
            </p>
          </section>

          <div className="w-full h-px bg-white/8"></div>

          <section className="space-y-3">
            <h2 className="text-lg font-bold text-white">حقوقك</h2>
            <p className="text-sm">وفقاً للأنظمة والقوانين المعمول بها، لديك الحق في:</p>
            <ul className="space-y-2 text-sm">
              {[
                "الوصول إلى بياناتك الشخصية التي نحتفظ بها.",
                "طلب تصحيح أي معلومات غير دقيقة.",
                "طلب حذف بياناتك الشخصية في الحالات المناسبة.",
                "الاعتراض على معالجة بياناتك في حالات معينة.",
              ].map((item, i) => (
                <li key={i} className="flex gap-3">
                  <span className="mt-1 w-1.5 h-1.5 rounded-full bg-yellow-500 shrink-0"></span>
                  <span className="text-gray-300">{item}</span>
                </li>
              ))}
            </ul>
          </section>

          <div className="w-full h-px bg-white/8"></div>

          <section className="space-y-3">
            <h2 className="text-lg font-bold text-white">التواصل معنا</h2>
            <p className="text-sm">
              إذا كان لديك أي استفسار حول سياسة الخصوصية أو بياناتك الشخصية، يمكنك التواصل معنا عبر منصات التواصل الاجتماعي المذكورة في صفحتنا الرئيسية.
            </p>
          </section>

          <div className="w-full h-px bg-white/8"></div>

          <section className="space-y-3">
            <h2 className="text-lg font-bold text-white">التعديلات على السياسة</h2>
            <p className="text-sm">
              نحتفظ بالحق في تعديل هذه السياسة في أي وقت. سيتم إخطارك بأي تغييرات جوهرية من خلال تحديث تاريخ المراجعة في أعلى هذه الصفحة.
            </p>
          </section>
        </div>

        {/* Footer nav */}
        <div className="mt-6 flex items-center justify-center gap-4 flex-wrap">
          <Link href="/" className="text-gray-500 hover:text-yellow-400 text-xs transition-colors">الصفحة الرئيسية</Link>
          <span className="text-gray-600 text-xs">•</span>
          <Link href="/security" className="text-gray-500 hover:text-yellow-400 text-xs transition-colors">قواعد الأمان</Link>
          <span className="text-gray-600 text-xs">•</span>
          <Link href="/cookies" className="text-gray-500 hover:text-yellow-400 text-xs transition-colors">سياسة الكوكيز</Link>
        </div>
      </div>
    </div>
  );
}
