
import { PrayerName, RamadanDay, SurahData } from './types';

export const COLORS = {
  primary: '#00806a',
  secondary: '#45a191',
  background: '#fafafa',
  card: '#ffffff',
};

const RAMADAN_SURAHS: SurahData[] = [
  { name: 'سورة الفاتحة', description: 'أم الكتاب وأعظم سورة في القرآن الكريم، تشتمل على مجمل معاني الدين.', link: 'https://quran.com/1' },
  { name: 'سورة البقرة', description: 'أطول سورة في القرآن، وفيها آية الكرسي وخواتيم البقرة العظيمة.', link: 'https://quran.com/2' },
  { name: 'سورة آل عمران', description: 'سورة مدنية تعنى بترسيخ العقيدة ومواجهة الشبهات.', link: 'https://quran.com/3' },
  { name: 'سورة النساء', description: 'سورة تعنى بحقوق المجتمع والأسرة واليتامى والنساء.', link: 'https://quran.com/4' },
  { name: 'سورة المائدة', description: 'سورة العقود والعهود، تضمنت الكثير من التشريعات الإسلامية.', link: 'https://quran.com/5' },
  { name: 'سورة الأنعام', description: 'سورة مكية عظيمة تتحدث عن توحيد الله وعظمته في الكون.', link: 'https://quran.com/6' },
  { name: 'سورة الأعراف', description: 'سورة تتحدث عن الصراع بين الحق والباطل وقصص الأنبياء.', link: 'https://quran.com/7' },
  { name: 'سورة الأنفال', description: 'تتحدث عن غزوة بدر وقوانين النصر والثبات في المعارك.', link: 'https://quran.com/8' },
  { name: 'سورة التوبة', description: 'السورة الوحيدة التي لم تبدأ بالبسملة، وتتحدث عن أحوال المنافقين.', link: 'https://quran.com/9' },
  { name: 'سورة يونس', description: 'تتحدث عن الإيمان بالقضاء والقدر وعظمة القرآن الكريم.', link: 'https://quran.com/10' },
  { name: 'سورة هود', description: 'سورة شيبت النبي ﷺ لما فيها من ذكر أهوال القيامة وقصص الأنبياء.', link: 'https://quran.com/11' },
  { name: 'سورة يوسف', description: 'أحسن القصص، تتحدث عن الصبر والفرج بعد الضيق والتمكين.', link: 'https://quran.com/12' },
  { name: 'سورة الرعد', description: 'تتحدث عن قوانين الله في الكون والأنفس وقوة الحق.', link: 'https://quran.com/13' },
  { name: 'سورة إبراهيم', description: 'تتحدث عن نعمة التوحيد ومآل الشاكرين والجاحدين.', link: 'https://quran.com/14' },
  { name: 'سورة الحجر', description: 'سورة الحفظ الإلهي للقرآن الكريم ومكانة النبي ﷺ.', link: 'https://quran.com/15' },
  { name: 'سورة النحل', description: 'سورة النعم، تذكر الإنسان بنعم الله الظاهرة والباطنة.', link: 'https://quran.com/16' },
  { name: 'سورة الإسراء', description: 'تتحدث عن معجزة الإسراء ومكانة المسجد الأقصى والقرآن.', link: 'https://quran.com/17' },
  { name: 'سورة الكهف', description: 'عصمة من الفتن، يستحب قراءتها في كل جمعة.', link: 'https://quran.com/18' },
  { name: 'سورة مريم', description: 'تتحدث عن رحمة الله بعباده وقصص زكريا وعيسى عليهما السلام.', link: 'https://quran.com/19' },
  { name: 'سورة طه', description: 'سورة طمأنينة القلب والحديث عن قصة موسى عليه السلام.', link: 'https://quran.com/20' },
  { name: 'سورة الأنبياء', description: 'تتحدث عن وحدة الرسالة والأنبياء واستجابة الله للدعاء.', link: 'https://quran.com/21' },
  { name: 'سورة الحج', description: 'تتحدث عن عظمة الحج وعبادة الله الخالصة والتقوى.', link: 'https://quran.com/22' },
  { name: 'سورة المؤمنون', description: 'تتحدث عن صفات الفلاح ومقومات الإيمان الصادق.', link: 'https://quran.com/23' },
  { name: 'سورة النور', description: 'سورة الآداب الاجتماعية وبناء الأسرة المسلمة القوية.', link: 'https://quran.com/24' },
  { name: 'سورة الفرقان', description: 'تتحدث عن عظمة القرآن صفات عباد الرحمن.', link: 'https://quran.com/25' },
  { name: 'سورة الشعراء', description: 'تتحدث عن مواقف الأنبياء من أقوامهم وعاقبة المكذبين.', link: 'https://quran.com/26' },
  { name: 'سورة النمل', description: 'تتحدث عن العلم والحكمة وقصة سليمان وملكة سبأ.', link: 'https://quran.com/27' },
  { name: 'سورة القصص', description: 'تتحدث عن رعاية الله لموسى وكيف يغير الله الأحوال.', link: 'https://quran.com/28' },
  { name: 'سورة العنكبوت', description: 'تتحدث عن الابتلاءات وضرورة الصبر والثبات على الحق.', link: 'https://quran.com/29' },
  { name: 'سورة الروم', description: 'تتحدث عن آيات الله في الكون والنفوس ووعد الله بالنصر.', link: 'https://quran.com/30' }
];

/**
 * Generates Ramadan data for 1447 AH / 2026 AD following Umm al-Qura standards.
 * Coordinates: 25.0702129, 45.4645889 (Marat, Saudi Arabia).
 * Ramadan Start (Expected): February 18, 2026.
 */
export const generateRamadanData = (): RamadanDay[] => {
  const dayNames = ['الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'];
  const data: RamadanDay[] = [];
  
  // Starting date (1 Ramadan 1447)
  const startDate = new Date(2026, 1, 18);
  
  // Base times for the coordinates 25.07, 45.46 on Feb 18, 2026
  let baseFajrMinutes = 5 * 60 + 12; // 05:12 AM
  let baseDhuhrMinutes = 12 * 60 + 12; // 12:12 PM
  let baseAsrMinutes = 15 * 60 + 32; // 03:32 PM (Standard 1x shadow)
  let baseMaghribMinutes = 17 * 60 + 55; // 05:55 PM

  for (let i = 0; i < 30; i++) {
    const currentDate = new Date(startDate);
    currentDate.setDate(startDate.getDate() + i);
    
    // Gradual shifts as we move towards spring equinox
    // Days getting longer: Fajr earlier, Maghrib later.
    const fajrShift = Math.floor(i * 0.85); // Fajr gets earlier ~50s per day
    const maghribShift = Math.floor(i * 0.55); // Maghrib gets later ~33s per day
    const asrShift = Math.floor(i * 0.35); // Asr (shadow-based) gets slightly later
    const dhuhrShift = Math.floor(i * 0.04); // Solar noon shifts very slowly

    const fMin = baseFajrMinutes - fajrShift;
    const dMin = baseDhuhrMinutes - dhuhrShift;
    const aMin = baseAsrMinutes + asrShift;
    const mMin = baseMaghribMinutes + maghribShift;
    
    // Ramadan fixed rule for Saudi Arabia: Isha = Maghrib + 120 minutes.
    const iMin = mMin + 120;
    
    // Imsak: 10 minutes before Fajr
    const imMin = fMin - 10;

    const formatTime = (totalMinutes: number) => {
      const h = (Math.floor(totalMinutes / 60) + 24) % 24;
      const m = (totalMinutes % 60 + 60) % 60;
      return `${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}`;
    };

    data.push({
      hijriDay: i + 1,
      gregorianDate: currentDate,
      dayName: dayNames[currentDate.getDay()],
      prayers: [
        { name: PrayerName.IMSAK, time: formatTime(imMin), icon: 'bedtime' },
        { name: PrayerName.FAJR, time: formatTime(fMin), icon: 'wb_twilight' },
        { name: PrayerName.DHUHR, time: formatTime(dMin), icon: 'wb_sunny' },
        { name: PrayerName.ASR, time: formatTime(aMin), icon: 'sunny_snowing' },
        { name: PrayerName.MAGHRIB, time: formatTime(mMin), icon: 'partly_cloudy_night' },
        { name: PrayerName.ISHA, time: formatTime(iMin), icon: 'nights_stay' },
      ],
      surah: RAMADAN_SURAHS[i]
    });
  }
  return data;
};
