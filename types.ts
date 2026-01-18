
export enum PrayerName {
  IMSAK = 'الإمساك',
  FAJR = 'الفجر',
  DHUHR = 'الظهر',
  ASR = 'العصر',
  MAGHRIB = 'المغرب',
  ISHA = 'العشاء'
}

export interface PrayerTime {
  name: PrayerName;
  time: string; // "HH:MM" format
  icon: string;
}

export interface SurahData {
  name: string;
  description: string;
  link: string;
}

export interface RamadanDay {
  hijriDay: number;
  gregorianDate: Date;
  dayName: string;
  prayers: PrayerTime[];
  surah?: SurahData;
}

export enum AppTab {
  TODAY = 'TODAY',
  MONTH = 'MONTH',
  QIBLA = 'QIBLA',
  SETTINGS = 'SETTINGS'
}
