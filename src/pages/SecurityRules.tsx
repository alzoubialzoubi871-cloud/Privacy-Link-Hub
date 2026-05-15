import { Link } from "wouter";

export default function SecurityRules() {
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
          <h1 className="text-2xl font-black gold-text">قواعد الأمان</h1>
        </div>

        <div className="bg-white/5 backdrop-blur-sm border border-white/8 rounded-3xl p-6 md:p-8 space-y-6 text-gray-300 leading-relaxed">

          <p className="text-sm text-gray-400">
            آخر تحديث: {new Date().toLocaleDateString("ar-KW", { year: "numeric", month: "long", day: "numeric" })}
          </p>

          {/* Alert box */}
          <div className="flex gap-3 bg-yellow-500/10 border border-yellow-500/20 rounded-2xl p-4">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5 text-yellow-400 shrink-0 mt-0.5">
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
            </svg>
            <p className="text-sm text-yellow-300/90">
              أمانك يهمنا. يرجى قراءة قواعد الأمان بعناية لحماية نفسك ومعلوماتك.
            </p>
          </div>

          <section className="space-y-3">
            <h2 className="text-lg font-bold text-white">مقدمة</h2>
            <p className="text-sm">
              نلتزم في صفحة زين KW بأعلى معايير الأمان لحماية مستخدمينا وبياناتهم. تحدد هذه الوثيقة قواعد الأمان التي نتبعها والتي نطلب منك الالتزام بها.
            </p>
          </section>

          <div className="w-full h-px bg-white/8"></div>

          <section className="space-y-3">
            <h2 className="text-lg font-bold text-white">تدابير الأمان التقنية</h2>
            <ul className="space-y-3 text-sm">
              {[
                {
                  title: "اتصال HTTPS المشفر",
                  desc: "جميع البيانات المنقولة بين جهازك وصفحتنا مشفرة باستخدام بروتوكول SSL/TLS لحماية معلوماتك.",
                },
                {
                  title: "الحماية من هجمات XSS",
                  desc: "نطبق فلاتر وقيوداً صارمة لمنع هجمات البرمجة النصية عبر المواقع.",
                },
                {
                  title: "تحديثات أمنية منتظمة",
                  desc: "نقوم بمراجعة وتحديث الأنظمة والمكتبات بانتظام لسد الثغرات الأمنية.",
                },
                {
                  title: "مراقبة الأنشطة المشبوهة",
                  desc: "نراقب الأنشطة غير المعتادة للكشف عن أي محاولات وصول غير مصرح بها.",
                },
              ].map((item, i) => (
                <li key={i} className="flex gap-3">
                  <span className="mt-1 w-1.5 h-1.5 rounded-full bg-yellow-500 shrink-0"></span>
                  <div>
                    <p className="font-semibold text-white">{item.title}</p>
                    <p className="text-gray-400 text-xs mt-0.5">{item.desc}</p>
                  </div>
                </li>
              ))}
            </ul>
          </section>

          <div className="w-full h-px bg-white/8"></div>

          <section className="space-y-3">
            <h2 className="text-lg font-bold text-white">إرشادات الأمان للمستخدمين</h2>
            <p className="text-sm">لحماية نفسك أثناء استخدام صفحتنا، يرجى الالتزام بما يلي:</p>
            <ul className="space-y-2 text-sm">
              {[
                "لا تشارك أي معلومات شخصية حساسة في التعليقات أو الرسائل العامة.",
                "تأكد من أن عنوان URL يبدأ بـ https:// قبل إدخال أي بيانات.",
                "تجنب الضغط على روابط مشبوهة تدّعي أنها من حسابنا الرسمي.",
                "استخدم كلمات مرور قوية وفريدة لحساباتك على منصات التواصل الاجتماعي.",
                "فعّل المصادقة الثنائية (2FA) على جميع حساباتك.",
                "بلّغ عن أي نشاط مشبوه باستخدام اسمنا أو هويتنا.",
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
            <h2 className="text-lg font-bold text-white">تحذيرات الاحتيال</h2>
            <div className="bg-red-500/10 border border-red-500/20 rounded-2xl p-4 space-y-2">
              <p className="text-sm text-red-300 font-semibold">تنبيه مهم:</p>
              <ul className="space-y-2 text-sm">
                {[
                  "لن نطلب منك أبداً كلمة مرورك أو بيانات بطاقتك البنكية.",
                  "احذر من الحسابات المزيفة التي تنتحل هويتنا.",
                  "لن نتواصل معك لطلب أموال أو هدايا.",
                  "لا تثق بأي شخص يدّعي أنه يمثلنا ويطلب منك بيانات شخصية.",
                ].map((item, i) => (
                  <li key={i} className="flex gap-3">
                    <span className="mt-1 text-red-400">!</span>
                    <span className="text-red-300/80">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          <div className="w-full h-px bg-white/8"></div>

          <section className="space-y-3">
            <h2 className="text-lg font-bold text-white">حماية الأطفال</h2>
            <p className="text-sm">
              لا تستهدف صفحتنا الأطفال دون سن الثالثة عشرة. إذا كنت تعتقد أن طفلاً قاصراً قدم معلومات شخصية، يرجى التواصل معنا فوراً حتى نتمكن من اتخاذ الإجراءات اللازمة.
            </p>
          </section>

          <div className="w-full h-px bg-white/8"></div>

          <section className="space-y-3">
            <h2 className="text-lg font-bold text-white">الإبلاغ عن الثغرات الأمنية</h2>
            <p className="text-sm">
              إذا اكتشفت أي ثغرة أمنية أو نشاطاً مشبوهاً يتعلق بصفحتنا، نشجعك على الإبلاغ عنه فوراً عبر قنوات التواصل الرسمية. سنتعامل مع بلاغك بجدية تامة وسرية مطلقة.
            </p>
          </section>

          <div className="w-full h-px bg-white/8"></div>

          <section className="space-y-3">
            <h2 className="text-lg font-bold text-white">الامتثال القانوني</h2>
            <p className="text-sm">
              نلتزم بجميع الأنظمة والقوانين الكويتية المتعلقة بحماية البيانات وأمن المعلومات، بما في ذلك أحكام مرسوم بقانون رقم (63) لسنة 2015 وتعديلاته المتعلقة بمكافحة جرائم تقنية المعلومات.
            </p>
          </section>
        </div>

        {/* Footer nav */}
        <div className="mt-6 flex items-center justify-center gap-4 flex-wrap">
          <Link href="/" className="text-gray-500 hover:text-yellow-400 text-xs transition-colors">الصفحة الرئيسية</Link>
          <span className="text-gray-600 text-xs">•</span>
          <Link href="/privacy" className="text-gray-500 hover:text-yellow-400 text-xs transition-colors">سياسة الخصوصية</Link>
          <span className="text-gray-600 text-xs">•</span>
          <Link href="/cookies" className="text-gray-500 hover:text-yellow-400 text-xs transition-colors">سياسة الكوكيز</Link>
        </div>
      </div>
    </div>
  );
}
