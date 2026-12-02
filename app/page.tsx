import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import TheProblem from "@/components/TheProblem";
import WhoItsFor from "@/components/WhoItsFor";
import Treatment from "@/components/Treatment";
import AboutOfek from "@/components/AboutOfek";
import FAQ from "@/components/FAQ";
import PerformanceList from "@/components/PerformanceList";
import Footer from "@/components/Footer";

const SITE_URL = "https://www.okonskiperformance.com";

const structuredData = [
  {
    "@context": "https://schema.org",
    "@type": ["ProfessionalService", "Organization"],
    "@id": `${SITE_URL}/#organization`,
    name: "Okonski Performance",
    url: SITE_URL,
    logo: `${SITE_URL}/logo-official.png`,
    image: `${SITE_URL}/method-treatment.jpg`,
    description:
      "ספורטתרפיה וטיפול גופני אישי באזור השרון והמרכז בהובלת אופק אוקונסקי: שיקום פציעות וכאבים, תחזוקה והתאוששות, ושיפור תנועה וביצועים.",
    telephone: "+972-55-517-2571",
    email: "okonski.preformance@gmail.com",
    address: {
      "@type": "PostalAddress",
      streetAddress: "אהוד מנור 9",
      addressLocality: "כפר סבא",
      addressRegion: "אזור השרון והמרכז",
      addressCountry: "IL",
    },
    areaServed: [
      { "@type": "AdministrativeArea", name: "אזור השרון" },
      { "@type": "AdministrativeArea", name: "אזור המרכז" },
      { "@type": "City", name: "רעננה" },
      { "@type": "City", name: "כפר סבא" },
      { "@type": "City", name: "הרצליה" },
      { "@type": "City", name: "הוד השרון" },
      { "@type": "City", name: "נתניה" },
      { "@type": "City", name: "תל אביב" },
    ],
    founder: {
      "@id": `${SITE_URL}/#founder`,
    },
    sameAs: [
      "https://www.instagram.com/okonski.performance/",
      "https://www.facebook.com/share/18Pc4EghgP/?mibextid=wwXIfr",
      "https://www.linkedin.com/company/okonski-preformance",
    ],
  },
  {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    name: "Okonski Performance",
    url: SITE_URL,
    inLanguage: "he-IL",
    publisher: {
      "@id": `${SITE_URL}/#organization`,
    },
  },
  {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": `${SITE_URL}/#founder`,
    name: "אופק אוקונסקי",
    alternateName: "Ofek Okonski",
    jobTitle: "ספורטתרפיסט ומייסד Okonski Performance",
    worksFor: {
      "@id": `${SITE_URL}/#organization`,
    },
    knowsAbout: [
      "ספורטתרפיה",
      "שיקום פציעות ספורט",
      "טיפול בכאבים",
      "עיסוי ספורט",
      "דיקור מערבי",
      "כוסות רוח",
      "ג'יו ג'יטסו ברזילאי",
    ],
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "האם צריך להיות ספורטאי מקצועי כדי להגיע לטיפול?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "לא. הטיפול מיועד גם לספורטאים ולמתאמנים חובבים, וגם לאנשי קריירה עם שגרה תובענית.",
        },
      },
      {
        "@type": "Question",
        name: "האם הטיפול מתאים לכאבי גב, כאבי צוואר וכתפיים מישיבה או מעומס אימונים?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "כן. חלק גדול מהפניות הן סביב כאבי גב תחתון, כאבי צוואר, שכמות תפוסות ובעיות שריר-שלד כתוצאה מישיבה ממושכת או מעומס באימונים.",
        },
      },
      {
        "@type": "Question",
        name: "באילו כלים טיפוליים משתמשים במפגש — האם יש עיסוי, כוסות רוח ודיקור?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "בכל מפגש מתאימים את הכלים לפי ההערכה הגופנית: עיסוי ספורט ועבודה ידנית עמוקה, דיקור מערבי (יבש), כוסות רוח, מתיחות PNF וחיזוק תנועתי.",
        },
      },
      {
        "@type": "Question",
        name: "האם הטיפול מתאים גם אם אין לי פציעה?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "כן. אפשר להגיע גם לצורך תחזוקה, התאוששות מעומס או עבודה על מטרה גופנית מוגדרת.",
        },
      },
      {
        "@type": "Question",
        name: "מה קורה במפגש הראשון?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "המפגש כולל תשאול, הבנת הצורך, הערכה גופנית בהתאם למצב, טיפול ראשון והמלצה להמשך במידת הצורך.",
        },
      },
      {
        "@type": "Question",
        name: "האם חייבים להתחייב לחבילת טיפולים?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "לא. המפגש הראשון עומד בפני עצמו. בסיומו נבחן אם יש צורך במפגשים נוספים ומהי המסגרת המתאימה.",
        },
      },
      {
        "@type": "Question",
        name: "מה נותנת ההרשמה המוקדמת באתר?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "מי שמשאיר פרטים לפני הפתיחה מקבל קדימות בתיאום התורים הראשונים עם פתיחת היומן, וכן מחיר ייחודי למצטרפים מוקדמים.",
        },
      },
      {
        "@type": "Question",
        name: "איפה נמצאת הקליניקה ובאילו אזורים מתקיימים הטיפולים?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "הקליניקה ממוקמת ברחוב אהוד מנור 9, כפר סבא, ומשרתת מטופלים מכל אזור השרון והמרכז — כפר סבא, רעננה, הוד השרון, הרצליה, נתניה והסביבה.",
        },
      },
    ],
  },
];

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
        }}
      />
      <main className="bg-charcoalDark selection:bg-logoBlue selection:text-white">
        <Navbar />
        <Hero />
        <TheProblem />
        <WhoItsFor />
        <Treatment />
        <AboutOfek />
        <FAQ />
        <PerformanceList />
        <Footer />
      </main>
    </>
  );
}
