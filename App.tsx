
import React, { useState, useEffect, useMemo } from 'react';
import { AppTab, RamadanDay, PrayerName, PrayerTime, SurahData } from './types';
import { generateRamadanData } from './constants';

// --- Utilities ---

const hapticFeedback = (duration = 10) => {
  if (typeof navigator !== 'undefined' && navigator.vibrate) {
    try {
      navigator.vibrate(duration);
    } catch (e) {
      // Ignore vibration errors
    }
  }
};

const toArabicDigits = (str: string | number): string => {
  const arabicDigits = ['٠', '١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩'];
  return str.toString().replace(/\d/g, (d) => arabicDigits[parseInt(d)]);
};

const formatTo12Hour = (time24: string): string => {
  let [h, m] = time24.split(':').map(Number);
  const period = h >= 12 ? 'مساءً' : 'صباحاً';
  const displayHour = h % 12 || 12;
  return `${toArabicDigits(displayHour)}:${toArabicDigits(m.toString().padStart(2, '0'))} ${period}`;
};

const formatGregorianDate = (date: Date): string => {
  const options: Intl.DateTimeFormatOptions = { day: 'numeric', month: 'long', year: 'numeric' };
  const formatter = new Intl.DateTimeFormat('ar-SA-u-nu-arab', options);
  return formatter.format(date);
};

const formatDuration = (seconds: number): string => {
  const h = Math.floor(seconds / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  const s = seconds % 60;
  const pad = (n: number) => n.toString().padStart(2, '0');
  return toArabicDigits(`${pad(h)}:${pad(m)}:${pad(s)}`);
};

// --- Components ---

const TopBar: React.FC<{ 
  title?: string, 
  subtitle?: string, 
  darkMode: boolean, 
  isAutoTheme: boolean,
  onToggleDarkMode: () => void 
}> = ({ title = "مرات، السعودية", subtitle = "المنطقة الوسطى", darkMode, isAutoTheme, onToggleDarkMode }) => (
  <header className="flex items-center p-4 pb-2 justify-between sticky top-0 bg-background-light/80 dark:bg-background-dark/80 backdrop-blur-md z-30 transition-colors">
    <div className="flex size-12 shrink-0 items-center justify-start text-primary">
      <span className="material-symbols-outlined" style={{ fontSize: '24px' }}>location_on</span>
    </div>
    <div className="flex flex-col items-center flex-1 text-center">
      <h2 className="text-[#0c1d1a] dark:text-white text-lg font-bold leading-tight">{title}</h2>
      <p className="text-primary text-xs font-medium">{subtitle}</p>
    </div>
    <div className="flex w-12 items-center justify-end relative">
      <button 
        onClick={onToggleDarkMode}
        className="flex size-10 items-center justify-center rounded-lg hover:bg-primary/10 transition-colors"
        aria-label="Toggle Dark Mode"
      >
        <span className="material-symbols-outlined text-primary" style={{ fontSize: '24px' }}>
          {darkMode ? 'light_mode' : 'dark_mode'}
        </span>
      </button>
      {isAutoTheme && (
        <span className="absolute -top-1 -right-1 flex h-3 w-3">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
          <span className="relative inline-flex rounded-full h-3 w-3 bg-primary"></span>
        </span>
      )}
    </div>
  </header>
);

const HeroSection: React.FC = () => (
  <section className="px-4 py-3">
    <div 
      className="flex flex-col items-center justify-between overflow-hidden rounded-2xl min-h-[220px] bg-[#009669] shadow-lg relative p-6 border-b-4 border-emerald-800"
    >
      <div className="w-full flex justify-between items-start mb-4">
        <span className="text-[#f7e5b5] text-2xl font-bold font-serif opacity-90">2026</span>
        <span className="text-[#f7e5b5] text-3xl font-bold opacity-90">{toArabicDigits(1447)}</span>
      </div>
      
      <div className="flex flex-col items-center text-center gap-2">
        <h1 className="text-white text-3xl font-bold leading-tight drop-shadow-md">
          إمساكية شهر رمضان المبارك
        </h1>
        <div className="h-0.5 w-16 bg-[#f7e5b5]/50 rounded-full"></div>
        <h2 className="text-white text-4xl font-bold drop-shadow-lg tracking-wide mt-2">
          محافظة مـرات
        </h2>
      </div>

      <div className="absolute -bottom-10 left-0 right-0 h-20 bg-white/5 blur-xl rounded-[100%]"></div>
    </div>
  </section>
);

const SurahCard: React.FC<{ surah?: SurahData }> = ({ surah }) => {
  if (!surah) return null;
  return (
    <div className="px-4 mb-4">
      <div className="bg-white dark:bg-gray-800 rounded-2xl border border-primary/10 dark:border-white/5 p-5 shadow-sm overflow-hidden relative group transition-colors">
        <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
          <span className="material-symbols-outlined text-primary text-7xl">menu_book</span>
        </div>
        <div className="relative z-10">
          <div className="flex items-center gap-2 mb-2">
            <span className="material-symbols-outlined text-primary text-[20px]">auto_stories</span>
            <h4 className="text-primary text-xs font-bold uppercase tracking-wider">سورة اليوم</h4>
          </div>
          <h3 className="text-[#0c1d1a] dark:text-white text-xl font-bold mb-2">{surah.name}</h3>
          <p className="text-gray-500 dark:text-gray-400 text-sm leading-relaxed mb-4">
            {surah.description}
          </p>
          <a 
            href={surah.link} 
            target="_blank" 
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-primary text-sm font-bold hover:underline"
          >
            اقرأ السورة
            <span className="material-symbols-outlined text-sm">open_in_new</span>
          </a>
        </div>
      </div>
    </div>
  );
};

const PrayerGrid: React.FC<{ day: RamadanDay, nextPrayerName: PrayerName | null }> = ({ day, nextPrayerName }) => (
  <div className="grid grid-cols-2 gap-4 p-4">
    {day.prayers.map((prayer) => {
      const isNext = prayer.name === nextPrayerName;
      const formattedTime = formatTo12Hour(prayer.time);
      const [timePart, periodPart] = formattedTime.split(' ');

      return (
        <div 
          key={prayer.name} 
          className={`flex flex-col gap-3 rounded-2xl border transition-all p-4 ${
            isNext 
              ? "border-primary bg-primary/5 dark:bg-primary/10 shadow-md col-span-2" 
              : "border-primary/10 dark:border-white/5 bg-white dark:bg-gray-800 shadow-sm"
          }`}
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className={`material-symbols-outlined ${isNext ? 'text-primary' : 'text-primary/60'}`}>{prayer.icon}</span>
              <h2 className={`font-bold ${isNext ? 'text-primary text-lg' : 'text-primary/80 text-sm'}`}>{prayer.name}</h2>
            </div>
            {isNext && (
              <span className="text-[10px] bg-primary text-white px-2 py-0.5 rounded-full font-bold">القادم</span>
            )}
          </div>
          <div className="flex items-baseline gap-1">
            <p className={`font-bold ${isNext ? 'text-primary text-4xl' : 'text-primary text-xl'}`}>{timePart}</p>
            <p className={`${isNext ? 'text-primary/60 text-lg' : 'text-primary/40 text-xs'} font-medium`}>{periodPart}</p>
          </div>
        </div>
      );
    })}
  </div>
);

const DateScroller: React.FC<{ 
  days: RamadanDay[], 
  selectedDayIndex: number, 
  onSelect: (idx: number) => void 
}> = ({ days, selectedDayIndex, onSelect }) => (
  <div className="py-4">
    <div className="flex overflow-x-auto px-4 gap-3 no-scrollbar pb-2">
      {days.map((day, idx) => {
        const isActive = idx === selectedDayIndex;
        return (
          <button
            key={idx}
            onClick={() => { hapticFeedback(15); onSelect(idx); }}
            className={`flex flex-col items-center justify-center min-w-[70px] h-[90px] rounded-2xl border-2 transition-all shrink-0 ${
              isActive 
                ? "border-primary bg-primary text-white shadow-md shadow-primary/20" 
                : "border-primary/20 dark:border-white/10 bg-white dark:bg-gray-800 text-primary"
            }`}
          >
            <p className={`text-[10px] font-medium uppercase ${isActive ? "opacity-80" : "text-gray-400"}`}>{day.dayName}</p>
            <p className={`text-xl font-bold ${isActive ? "text-white" : "text-primary"}`}>{toArabicDigits(day.hijriDay)}</p>
            <p className={`text-[10px] font-medium ${isActive ? "" : "opacity-60"}`}>رمضان</p>
          </button>
        );
      })}
    </div>
  </div>
);

const SettingsView: React.FC<{
  isAutoTheme: boolean,
  onToggleAutoTheme: (val: boolean) => void
}> = ({ isAutoTheme, onToggleAutoTheme }) => (
  <div className="p-6 flex flex-col gap-6 animate-in fade-in duration-500">
    <div className="text-center mb-2">
      <h2 className="text-2xl font-bold text-primary mb-1">الإعدادات</h2>
      <p className="text-sm text-gray-500">معايير الحساب والضبط</p>
    </div>
    
    <div className="bg-white dark:bg-gray-800 rounded-2xl border border-primary/10 dark:border-white/5 p-4 shadow-sm space-y-4">
      <div className="flex items-center justify-between p-2">
        <div className="flex items-center gap-3">
          <span className="material-symbols-outlined text-primary">brightness_auto</span>
          <div className="flex flex-col">
            <span className="text-sm font-medium">المظهر التلقائي</span>
            <span className="text-[10px] text-gray-400">تغيير المظهر بناءً على الوقت</span>
          </div>
        </div>
        <button 
          onClick={() => { hapticFeedback(20); onToggleAutoTheme(!isAutoTheme); }}
          className={`w-12 h-6 rounded-full transition-colors relative ${isAutoTheme ? 'bg-primary' : 'bg-gray-300 dark:bg-gray-700'}`}
        >
          <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-transform ${isAutoTheme ? 'left-7' : 'left-1'}`}></div>
        </button>
      </div>

      <div className="flex items-center justify-between p-2">
        <div className="flex items-center gap-3">
          <span className="material-symbols-outlined text-primary">calendar_month</span>
          <span className="text-sm font-medium">طريقة الحساب</span>
        </div>
        <span className="text-xs bg-primary/10 text-primary px-3 py-1 rounded-full font-bold">أم القرى</span>
      </div>
      
      <div className="flex items-center justify-between p-2">
        <div className="flex items-center gap-3">
          <span className="material-symbols-outlined text-primary">schedule</span>
          <span className="text-sm font-medium">مذهب صلاة العصر</span>
        </div>
        <span className="text-xs bg-primary/10 text-primary px-3 py-1 rounded-full font-bold">شافعي، حنبلي، مالكي</span>
      </div>

      <div className="flex items-center justify-between p-2">
        <div className="flex items-center gap-3">
          <span className="material-symbols-outlined text-primary">location_city</span>
          <span className="text-sm font-medium">المدينة</span>
        </div>
        <span className="text-xs bg-primary/10 text-primary px-3 py-1 rounded-full font-bold">محافظة مـرات</span>
      </div>

      <div className="flex items-center justify-between p-2 border-t border-primary/5 pt-4">
        <div className="flex items-center gap-3">
          <span className="material-symbols-outlined text-primary">gps_fixed</span>
          <span className="text-sm font-medium">الإحداثيات</span>
        </div>
        <span className="text-[10px] bg-primary/5 text-primary px-3 py-1 rounded-full font-mono">25.07, 45.46</span>
      </div>
    </div>

    <div className="text-center mt-4">
      <p className="text-[10px] text-gray-400 dark:text-gray-500 leading-relaxed">
        تم ضبط الحسابات وفقاً لمعايير تقويم أم القرى الرسمية.<br/>
        صلاة العصر تحسب عند طول ظل الشيء مرة واحدة (Standard).
      </p>
    </div>
  </div>
);

const QiblaView: React.FC = () => {
  const [heading, setHeading] = useState(0);
  const [qiblaDir] = useState(258.4);

  useEffect(() => {
    const handleOrientation = (e: DeviceOrientationEvent) => {
      const compass = (e as any).webkitCompassHeading || (360 - (e.alpha || 0));
      if (compass !== undefined) setHeading(compass);
    };
    window.addEventListener('deviceorientation', handleOrientation, true);
    return () => window.removeEventListener('deviceorientation', handleOrientation);
  }, []);

  return (
    <div className="flex flex-col items-center justify-center p-6 gap-8 animate-in fade-in duration-500">
      <div className="text-center">
        <h2 className="text-2xl font-bold text-primary mb-2">اتجاه القبلة</h2>
        <p className="text-sm text-gray-500 dark:text-gray-400">وجه هاتفك نحو الكعبة المشرفة</p>
      </div>
      <div className="relative w-64 h-64 flex items-center justify-center border-4 border-primary/20 rounded-full shadow-inner bg-white dark:bg-gray-800">
        <div className="absolute inset-0 flex items-center justify-center transition-transform duration-300" style={{ transform: `rotate(${qiblaDir - heading}deg)` }}>
          <span className="material-symbols-outlined text-primary text-6xl" style={{ fontVariationSettings: "'FILL' 1" }}>temple_hindu</span>
          <div className="absolute top-0 w-2 h-12 bg-primary rounded-full -translate-y-4 shadow-lg" />
        </div>
        <div className="w-1 h-full bg-primary/5 absolute" style={{ transform: `rotate(${-heading}deg)` }} />
        <div className="w-full h-1 bg-primary/5 absolute" style={{ transform: `rotate(${-heading}deg)` }} />
      </div>
      <div className="text-center bg-primary/5 p-4 rounded-xl border border-primary/10 w-full">
        <p className="text-xs text-gray-500 mb-1">زاوية القبلة من الشمال</p>
        <p className="text-xl font-bold text-primary">{toArabicDigits(Math.round(qiblaDir))}°</p>
      </div>
    </div>
  );
};

const BottomNav: React.FC<{ activeTab: AppTab, setTab: (t: AppTab) => void }> = ({ activeTab, setTab }) => {
  const tabs = [
    { id: AppTab.TODAY, label: 'اليوم', icon: 'home' },
    { id: AppTab.MONTH, label: 'الشهر', icon: 'calendar_view_month' },
    { id: AppTab.QIBLA, label: 'القبلة', icon: 'explore' },
    { id: AppTab.SETTINGS, label: 'الإعدادات', icon: 'settings' },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 h-20 bg-white/90 dark:bg-background-dark/90 backdrop-blur-xl border-t border-primary/10 dark:border-white/10 px-6 flex items-center justify-between z-40">
      {tabs.map((tab) => (
        <button 
          key={tab.id}
          onClick={() => { hapticFeedback(10); setTab(tab.id); }}
          className={`flex flex-col items-center gap-1 transition-all ${activeTab === tab.id ? 'text-primary scale-110' : 'text-gray-400'}`}
        >
          <span className="material-symbols-outlined" style={{ fontVariationSettings: activeTab === tab.id ? "'FILL' 1" : "'FILL' 0" }}>{tab.icon}</span>
          <span className="text-[10px] font-bold">{tab.label}</span>
        </button>
      ))}
    </nav>
  );
};

const App: React.FC = () => {
  const ramadanDays = useMemo(() => generateRamadanData(), []);
  const [selectedDayIndex, setSelectedDayIndex] = useState(0);
  const [activeTab, setActiveTab] = useState<AppTab>(AppTab.TODAY);
  const [timeLeft, setTimeLeft] = useState('٠٠:٠٠:٠٠');
  const [nextPrayer, setNextPrayer] = useState<PrayerTime | null>(null);
  
  const [darkMode, setDarkMode] = useState(() => localStorage.getItem('darkMode') === 'true');
  const [isAutoTheme, setIsAutoTheme] = useState(() => {
    const stored = localStorage.getItem('isAutoTheme');
    return stored === null ? true : stored === 'true';
  });

  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode);
    localStorage.setItem('darkMode', darkMode.toString());
  }, [darkMode]);

  useEffect(() => {
    localStorage.setItem('isAutoTheme', isAutoTheme.toString());
  }, [isAutoTheme]);

  // Logic to handle automatic theme switching based on current hour
  // If between 6:00 PM (18:00) and 6:00 AM (06:00), use dark mode
  useEffect(() => {
    if (!isAutoTheme) return;

    const checkTheme = () => {
      const hour = new Date().getHours();
      const shouldBeDark = hour >= 18 || hour < 6;
      if (darkMode !== shouldBeDark) {
        setDarkMode(shouldBeDark);
      }
    };

    checkTheme();
    const interval = setInterval(checkTheme, 60000); // Check every minute
    return () => clearInterval(interval);
  }, [isAutoTheme, darkMode]);

  useEffect(() => {
    const updateCountdown = () => {
      const now = new Date();
      const currentMinutes = now.getHours() * 60 + now.getMinutes();
      const currentSeconds = now.getSeconds();

      const today = ramadanDays[0]; 
      let foundNext: PrayerTime | null = null;
      let diffSeconds = 0;

      for (const prayer of today.prayers) {
        const [h, m] = prayer.time.split(':').map(Number);
        const prayerMinutes = h * 60 + m;
        if (prayerMinutes > currentMinutes || (prayerMinutes === currentMinutes && currentSeconds === 0)) {
          foundNext = prayer;
          diffSeconds = (prayerMinutes * 60) - (currentMinutes * 60 + currentSeconds);
          break;
        }
      }

      if (!foundNext) {
        const firstPrayer = today.prayers[0];
        const [h, m] = firstPrayer.time.split(':').map(Number);
        const prayerMinutes = h * 60 + m;
        diffSeconds = (24 * 3600) - (currentMinutes * 60 + currentSeconds) + (prayerMinutes * 60);
        foundNext = firstPrayer;
      }

      setNextPrayer(foundNext);
      setTimeLeft(formatDuration(diffSeconds));
    };

    updateCountdown();
    const timer = setInterval(updateCountdown, 1000);
    return () => clearInterval(timer);
  }, [ramadanDays]);

  const toggleDarkModeManually = () => {
    setDarkMode(!darkMode);
    setIsAutoTheme(false); // Disable auto-theme if user manually overrides
  };

  const selectedDay = ramadanDays[selectedDayIndex];

  const renderContent = () => {
    switch(activeTab) {
      case AppTab.SETTINGS: return <SettingsView isAutoTheme={isAutoTheme} onToggleAutoTheme={setIsAutoTheme} />;
      case AppTab.QIBLA: return <QiblaView />;
      case AppTab.MONTH:
        return (
          <div className="p-4 animate-in fade-in duration-500">
            <h2 className="text-xl font-bold mb-4 text-primary">جدول رمضان ١٤٤٧</h2>
            <div className="space-y-3">
              {ramadanDays.map((d, i) => (
                <div key={i} className="bg-white dark:bg-gray-800 p-3 rounded-xl border border-primary/10 flex justify-between items-center text-sm shadow-sm">
                  <div className="flex items-center gap-3">
                    <span className="font-bold text-primary">{toArabicDigits(d.hijriDay)}</span>
                    <span className="text-gray-500">{d.dayName}</span>
                  </div>
                  <div className="flex flex-col sm:flex-row gap-2 sm:gap-4 text-xs font-medium text-right">
                    <span className="text-primary/60">الفجر: {formatTo12Hour(d.prayers[1].time)}</span>
                    <span className="text-primary/60">المغرب: {formatTo12Hour(d.prayers[4].time)}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );
      case AppTab.TODAY:
      default:
        return (
          <div className="animate-in fade-in duration-500">
            <HeroSection />
            <DateScroller days={ramadanDays} selectedDayIndex={selectedDayIndex} onSelect={setSelectedDayIndex} />
            <div className="px-4 pt-2">
              <h3 className="text-[#0c1d1a] dark:text-white text-xl font-bold">{selectedDay.dayName}، {formatGregorianDate(selectedDay.gregorianDate)}</h3>
              <div className="flex items-center gap-2 mt-1">
                <span className="size-2 bg-primary rounded-full animate-pulse"></span>
                <p className="text-primary text-sm font-medium">
                  {nextPrayer ? `المتبقي على أذان ${nextPrayer.name}: ` : 'جاري الحساب...'}
                  <span className="font-bold">{timeLeft}</span>
                </p>
              </div>
            </div>
            <PrayerGrid day={selectedDay} nextPrayerName={nextPrayer?.name || null} />
            <SurahCard surah={selectedDay.surah} />
            <div className="px-4 mb-4">
              <div className="p-4 rounded-2xl bg-primary/5 dark:bg-white/5 border border-primary/10 text-center transition-colors">
                <p className="text-[#45a191] dark:text-gray-400 text-[11px] font-medium">
                  تقويم أم القرى | العصر: شافعي، حنبلي، مالكي | إحداثيات: 25.07, 45.46
                </p>
              </div>
            </div>
          </div>
        );
    }
  };

  return (
    <div className="relative min-h-screen pb-24 max-w-md mx-auto bg-background-light dark:bg-background-dark overflow-x-hidden transition-colors">
      <div className="islamic-pattern"></div>
      <TopBar darkMode={darkMode} isAutoTheme={isAutoTheme} onToggleDarkMode={toggleDarkModeManually} />
      <main className="relative z-10">{renderContent()}</main>
      <BottomNav activeTab={activeTab} setTab={setActiveTab} />
    </div>
  );
};

export default App;
