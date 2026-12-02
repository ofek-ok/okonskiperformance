import Link from "next/link";

const questions = [
  [
    "האם צריך להיות ספורטאי מקצועי כדי להגיע לטיפול?",
    "לא. הטיפול מיועד גם לספורטאים ולמתאמנים חובבים, וגם לאנשי קריירה עם שגרה תובענית."
  ],
  [
    "האם הטיפול מתאים לכאבי גב, כאבי צוואר וכתפיים מישיבה או מעומס אימונים?",
    "כן. חלק גדול מהפניות הן סביב כאבי גב תחתון, כאבי צוואר, שכמות תפוסות ובעיות שריר-שלד כתוצאה מישיבה ממושכת או מעומס באימונים."
  ],
  [
    "באילו כלים טיפוליים משתמשים במפגש — האם יש עיסוי, כוסות רוח ודיקור?",
    "בכל מפגש מתאימים את הכלים לפי ההערכה הגופנית: עיסוי ספורט ועבודה ידנית עמוקה, דיקור מערבי (יבש), כוסות רוח, מתיחות PNF וחיזוק תנועתי."
  ],
  [
    "האם הטיפול מתאים גם אם אין לי פציעה?",
    "כן. אפשר להגיע גם לצורך תחזוקה, התאוששות מעומס או עבודה על מטרה גופנית מוגדרת."
  ],
  [
    "מה קורה במפגש הראשון?",
    "המפגש כולל תשאול, הבנת הצורך, הערכה גופנית בהתאם למצב, טיפול ראשון והמלצה להמשך במידת הצורך."
  ],
  [
    "האם חייבים להתחייב לחבילת טיפולים?",
    "לא. המפגש הראשון עומד בפני עצמו. בסיומו נבחן אם יש צורך במפגשים נוספים ומהי המסגרת המתאימה."
  ],
  [
    "מה נותנת ההרשמה המוקדמת באתר?",
    "מי שמשאיר פרטים לפני הפתיחה מקבל קדימות בתיאום התורים הראשונים עם פתיחת היומן, וכן מחיר ייחודי למצטרפים מוקדמים."
  ],
  [
    "האם השארת הפרטים מחייבת אותי למשהו?",
    "לא. משאירים פרטים, אני חוזר אליך אישית לקראת פתיחת היומן, ואתה מחליט אם ומתי לתאם."
  ],
  [
    "איך מתאמים מפגש?",
    "משאירים פרטים בטופס למטה או פונים בוואטסאפ. כשנפתח היומן אני חוזר אליך אישית לבדיקת התאמה ותיאום מועד."
  ],
  [
    "איפה נמצאת הקליניקה ובאילו אזורים מתקיימים הטיפולים?",
    "הקליניקה ממוקמת ברחוב אהוד מנור 9, כפר סבא, ומשרתת מטופלים מכל אזור השרון והמרכז — כפר סבא, רעננה, הוד השרון, הרצליה, נתניה והסביבה."
  ]
];

export default function FAQ() {
  return (
    <section
      id="faq"
      className="bg-white text-[#0E1116] py-16 sm:py-24 border-b border-[#0E1116]/[0.08] scroll-mt-16"
      aria-labelledby="faq-heading"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-8 text-right">
        <div className="mb-12">
          <h2 id="faq-heading" className="text-2xl sm:text-4xl font-semibold text-[#0E1116] leading-tight">
            שאלות נפוצות
          </h2>
        </div>

        <div className="space-y-3">
          {questions.map(([q, a]) => (
            <details
              key={q}
              className="group rounded-xl bg-[#F8F9FB] border border-[#0E1116]/[0.08] open:border-[#2F5E9E]/40 px-6 py-4"
            >
              <summary className="cursor-pointer text-[#0E1116] font-medium text-base sm:text-lg flex items-center justify-between gap-4 list-none focus:outline-none min-h-[40px]">
                <span className="leading-snug">{q}</span>
                <span className="font-mono text-lg text-[#2F5E9E] transition-transform duration-150 group-open:rotate-45 shrink-0">
                  +
                </span>
              </summary>
              <p className="text-[#4B5262] text-sm sm:text-base leading-relaxed pt-3 mt-3 border-t border-[#0E1116]/[0.08] pl-1">
                {a}
              </p>
            </details>
          ))}
        </div>

        <div className="mt-12 flex flex-col sm:flex-row items-stretch sm:items-center gap-4 text-right">
          <a
            href="#performance-list"
            className="btn-secondary-light w-full sm:w-auto"
          >
            <span>הצטרפות לרשימת המתעניינים</span>
            <span>←</span>
          </a>
          <Link
            href="/blog"
            className="text-sm font-medium text-[#2F5E9E] hover:underline px-2 py-2"
          >
            מדריכים מקצועיים על כאבי גב, צוואר, עיסוי וכוסות רוח בבלוג ←
          </Link>
        </div>
      </div>
    </section>
  );
}
