/* ============================================
   QURAN DATA — All 114 Surahs
   ============================================ */

const QuranData = {
    surahs: [
        { id: 1,   number: 1,   name: 'الفاتحة',        englishName: 'Al-Fatiha',        ayahCount: 7,   type: 'Meccan',  order: 5 },
        { id: 2,   number: 2,   name: 'البقرة',          englishName: 'Al-Baqarah',       ayahCount: 286, type: 'Medinan', order: 87 },
        { id: 3,   number: 3,   name: 'آل عمران',        englishName: 'Aal-E-Imran',      ayahCount: 200, type: 'Medinan', order: 89 },
        { id: 4,   number: 4,   name: 'النساء',          englishName: 'An-Nisa',          ayahCount: 176, type: 'Medinan', order: 92 },
        { id: 5,   number: 5,   name: 'المائدة',         englishName: 'Al-Maidah',        ayahCount: 120, type: 'Medinan', order: 112 },
        { id: 6,   number: 6,   name: 'الأنعام',         englishName: 'Al-Anam',          ayahCount: 165, type: 'Meccan',  order: 55 },
        { id: 7,   number: 7,   name: 'الأعراف',         englishName: 'Al-Araf',          ayahCount: 206, type: 'Meccan',  order: 39 },
        { id: 8,   number: 8,   name: 'الأنفال',         englishName: 'Al-Anfal',         ayahCount: 75,  type: 'Medinan', order: 88 },
        { id: 9,   number: 9,   name: 'التوبة',          englishName: 'At-Tawbah',        ayahCount: 129, type: 'Medinan', order: 113 },
        { id: 10,  number: 10,  name: 'يونس',            englishName: 'Yunus',            ayahCount: 109, type: 'Meccan',  order: 51 },
        { id: 11,  number: 11,  name: 'هود',             englishName: 'Hud',              ayahCount: 123, type: 'Meccan',  order: 52 },
        { id: 12,  number: 12,  name: 'يوسف',            englishName: 'Yusuf',            ayahCount: 111, type: 'Meccan',  order: 53 },
        { id: 13,  number: 13,  name: 'الرعد',           englishName: 'Ar-Rad',           ayahCount: 43,  type: 'Medinan', order: 96 },
        { id: 14,  number: 14,  name: 'إبراهيم',         englishName: 'Ibrahim',          ayahCount: 52,  type: 'Meccan',  order: 72 },
        { id: 15,  number: 15,  name: 'الحجر',           englishName: 'Al-Hijr',          ayahCount: 99,  type: 'Meccan',  order: 54 },
        { id: 16,  number: 16,  name: 'النحل',           englishName: 'An-Nahl',          ayahCount: 128, type: 'Meccan',  order: 70 },
        { id: 17,  number: 17,  name: 'الإسراء',         englishName: 'Al-Isra',          ayahCount: 111, type: 'Meccan',  order: 50 },
        { id: 18,  number: 18,  name: 'الكهف',           englishName: 'Al-Kahf',          ayahCount: 110, type: 'Meccan',  order: 69 },
        { id: 19,  number: 19,  name: 'مريم',            englishName: 'Maryam',           ayahCount: 98,  type: 'Meccan',  order: 44 },
        { id: 20,  number: 20,  name: 'طه',              englishName: 'Ta-Ha',            ayahCount: 135, type: 'Meccan',  order: 45 },
        { id: 21,  number: 21,  name: 'الأنبياء',        englishName: 'Al-Anbiya',        ayahCount: 112, type: 'Meccan',  order: 73 },
        { id: 22,  number: 22,  name: 'الحج',            englishName: 'Al-Hajj',          ayahCount: 78,  type: 'Medinan', order: 103 },
        { id: 23,  number: 23,  name: 'المؤمنون',        englishName: 'Al-Muminun',       ayahCount: 118, type: 'Meccan',  order: 74 },
        { id: 24,  number: 24,  name: 'النور',           englishName: 'An-Nur',           ayahCount: 64,  type: 'Medinan', order: 102 },
        { id: 25,  number: 25,  name: 'الفرقان',         englishName: 'Al-Furqan',        ayahCount: 77,  type: 'Meccan',  order: 42 },
        { id: 26,  number: 26,  name: 'الشعراء',         englishName: 'Ash-Shuara',       ayahCount: 227, type: 'Meccan',  order: 47 },
        { id: 27,  number: 27,  name: 'النمل',           englishName: 'An-Naml',          ayahCount: 93,  type: 'Meccan',  order: 48 },
        { id: 28,  number: 28,  name: 'القصص',           englishName: 'Al-Qasas',         ayahCount: 88,  type: 'Meccan',  order: 49 },
        { id: 29,  number: 29,  name: 'العنكبوت',        englishName: 'Al-Ankabut',       ayahCount: 69,  type: 'Meccan',  order: 85 },
        { id: 30,  number: 30,  name: 'الروم',           englishName: 'Ar-Rum',           ayahCount: 60,  type: 'Meccan',  order: 84 },
        { id: 31,  number: 31,  name: 'لقمان',           englishName: 'Luqman',           ayahCount: 34,  type: 'Meccan',  order: 57 },
        { id: 32,  number: 32,  name: 'السجدة',          englishName: 'As-Sajdah',        ayahCount: 30,  type: 'Meccan',  order: 75 },
        { id: 33,  number: 33,  name: 'الأحزاب',         englishName: 'Al-Ahzab',         ayahCount: 73,  type: 'Medinan', order: 90 },
        { id: 34,  number: 34,  name: 'سبأ',             englishName: 'Saba',             ayahCount: 54,  type: 'Meccan',  order: 58 },
        { id: 35,  number: 35,  name: 'فاطر',            englishName: 'Fatir',            ayahCount: 45,  type: 'Meccan',  order: 43 },
        { id: 36,  number: 36,  name: 'يس',              englishName: 'Ya-Sin',           ayahCount: 83,  type: 'Meccan',  order: 41 },
        { id: 37,  number: 37,  name: 'الصافات',         englishName: 'As-Saffat',        ayahCount: 182, type: 'Meccan',  order: 56 },
        { id: 38,  number: 38,  name: 'ص',               englishName: 'Sad',              ayahCount: 88,  type: 'Meccan',  order: 38 },
        { id: 39,  number: 39,  name: 'الزمر',           englishName: 'Az-Zumar',         ayahCount: 75,  type: 'Meccan',  order: 59 },
        { id: 40,  number: 40,  name: 'غافر',            englishName: 'Ghafir',           ayahCount: 85,  type: 'Meccan',  order: 60 },
        { id: 41,  number: 41,  name: 'فصلت',            englishName: 'Fussilat',         ayahCount: 54,  type: 'Meccan',  order: 61 },
        { id: 42,  number: 42,  name: 'الشورى',          englishName: 'Ash-Shura',        ayahCount: 53,  type: 'Meccan',  order: 62 },
        { id: 43,  number: 43,  name: 'الزخرف',          englishName: 'Az-Zukhruf',       ayahCount: 89,  type: 'Meccan',  order: 63 },
        { id: 44,  number: 44,  name: 'الدخان',          englishName: 'Ad-Dukhan',        ayahCount: 59,  type: 'Meccan',  order: 64 },
        { id: 45,  number: 45,  name: 'الجاثية',         englishName: 'Al-Jathiyah',      ayahCount: 37,  type: 'Meccan',  order: 65 },
        { id: 46,  number: 46,  name: 'الأحقاف',         englishName: 'Al-Ahqaf',         ayahCount: 35,  type: 'Meccan',  order: 66 },
        { id: 47,  number: 47,  name: 'محمد',            englishName: 'Muhammad',         ayahCount: 38,  type: 'Medinan', order: 95 },
        { id: 48,  number: 48,  name: 'الفتح',           englishName: 'Al-Fath',          ayahCount: 29,  type: 'Medinan', order: 111 },
        { id: 49,  number: 49,  name: 'الحجرات',         englishName: 'Al-Hujurat',       ayahCount: 18,  type: 'Medinan', order: 106 },
        { id: 50,  number: 50,  name: 'ق',               englishName: 'Qaf',              ayahCount: 45,  type: 'Meccan',  order: 34 },
        { id: 51,  number: 51,  name: 'الذاريات',        englishName: 'Adh-Dhariyat',     ayahCount: 60,  type: 'Meccan',  order: 67 },
        { id: 52,  number: 52,  name: 'الطور',           englishName: 'At-Tur',           ayahCount: 49,  type: 'Meccan',  order: 76 },
        { id: 53,  number: 53,  name: 'النجم',           englishName: 'An-Najm',          ayahCount: 62,  type: 'Meccan',  order: 23 },
        { id: 54,  number: 54,  name: 'القمر',           englishName: 'Al-Qamar',         ayahCount: 55,  type: 'Meccan',  order: 37 },
        { id: 55,  number: 55,  name: 'الرحمن',          englishName: 'Ar-Rahman',        ayahCount: 78,  type: 'Medinan', order: 97 },
        { id: 56,  number: 56,  name: 'الواقعة',         englishName: 'Al-Waqiah',        ayahCount: 96,  type: 'Meccan',  order: 46 },
        { id: 57,  number: 57,  name: 'الحديد',          englishName: 'Al-Hadid',         ayahCount: 29,  type: 'Medinan', order: 94 },
        { id: 58,  number: 58,  name: 'المجادلة',        englishName: 'Al-Mujadila',      ayahCount: 22,  type: 'Medinan', order: 105 },
        { id: 59,  number: 59,  name: 'الحشر',           englishName: 'Al-Hashr',         ayahCount: 24,  type: 'Medinan', order: 101 },
        { id: 60,  number: 60,  name: 'الممتحنة',        englishName: 'Al-Mumtahanah',    ayahCount: 13,  type: 'Medinan', order: 91 },
        { id: 61,  number: 61,  name: 'الصف',            englishName: 'As-Saf',           ayahCount: 14,  type: 'Medinan', order: 109 },
        { id: 62,  number: 62,  name: 'الجمعة',          englishName: 'Al-Jumuah',        ayahCount: 11,  type: 'Medinan', order: 110 },
        { id: 63,  number: 63,  name: 'المنافقون',       englishName: 'Al-Munafiqun',     ayahCount: 11,  type: 'Medinan', order: 104 },
        { id: 64,  number: 64,  name: 'التغابن',         englishName: 'At-Taghabun',      ayahCount: 18,  type: 'Medinan', order: 108 },
        { id: 65,  number: 65,  name: 'الطلاق',          englishName: 'At-Talaq',         ayahCount: 12,  type: 'Medinan', order: 99 },
        { id: 66,  number: 66,  name: 'التحريم',         englishName: 'At-Tahrim',        ayahCount: 12,  type: 'Medinan', order: 107 },
        { id: 67,  number: 67,  name: 'الملك',           englishName: 'Al-Mulk',          ayahCount: 30,  type: 'Meccan',  order: 77 },
        { id: 68,  number: 68,  name: 'القلم',           englishName: 'Al-Qalam',         ayahCount: 52,  type: 'Meccan',  order: 2 },
        { id: 69,  number: 69,  name: 'الحاقة',          englishName: 'Al-Haqqah',        ayahCount: 52,  type: 'Meccan',  order: 78 },
        { id: 70,  number: 70,  name: 'المعارج',         englishName: 'Al-Maarij',        ayahCount: 44,  type: 'Meccan',  order: 79 },
        { id: 71,  number: 71,  name: 'نوح',             englishName: 'Nuh',              ayahCount: 28,  type: 'Meccan',  order: 71 },
        { id: 72,  number: 72,  name: 'الجن',            englishName: 'Al-Jinn',          ayahCount: 28,  type: 'Meccan',  order: 40 },
        { id: 73,  number: 73,  name: 'المزمل',          englishName: 'Al-Muzzammil',     ayahCount: 20,  type: 'Meccan',  order: 3 },
        { id: 74,  number: 74,  name: 'المدثر',          englishName: 'Al-Muddathir',     ayahCount: 56,  type: 'Meccan',  order: 4 },
        { id: 75,  number: 75,  name: 'القيامة',         englishName: 'Al-Qiyamah',       ayahCount: 40,  type: 'Meccan',  order: 31 },
        { id: 76,  number: 76,  name: 'الإنسان',         englishName: 'Al-Insan',         ayahCount: 31,  type: 'Medinan', order: 98 },
        { id: 77,  number: 77,  name: 'المرسلات',        englishName: 'Al-Mursalat',      ayahCount: 50,  type: 'Meccan',  order: 33 },
        { id: 78,  number: 78,  name: 'النبأ',           englishName: 'An-Naba',          ayahCount: 40,  type: 'Meccan',  order: 80 },
        { id: 79,  number: 79,  name: 'النازعات',        englishName: 'An-Naziat',        ayahCount: 46,  type: 'Meccan',  order: 81 },
        { id: 80,  number: 80,  name: 'عبس',             englishName: 'Abasa',            ayahCount: 42,  type: 'Meccan',  order: 24 },
        { id: 81,  number: 81,  name: 'التكوير',         englishName: 'At-Takwir',        ayahCount: 29,  type: 'Meccan',  order: 7 },
        { id: 82,  number: 82,  name: 'الانفطار',        englishName: 'Al-Infitar',       ayahCount: 19,  type: 'Meccan',  order: 82 },
        { id: 83,  number: 83,  name: 'المطففين',        englishName: 'Al-Mutaffifin',    ayahCount: 36,  type: 'Meccan',  order: 86 },
        { id: 84,  number: 84,  name: 'الانشقاق',        englishName: 'Al-Inshiqaq',      ayahCount: 25,  type: 'Meccan',  order: 83 },
        { id: 85,  number: 85,  name: 'البروج',          englishName: 'Al-Buruj',         ayahCount: 22,  type: 'Meccan',  order: 27 },
        { id: 86,  number: 86,  name: 'الطارق',          englishName: 'At-Tariq',         ayahCount: 17,  type: 'Meccan',  order: 36 },
        { id: 87,  number: 87,  name: 'الأعلى',          englishName: 'Al-Ala',           ayahCount: 19,  type: 'Meccan',  order: 8 },
        { id: 88,  number: 88,  name: 'الغاشية',         englishName: 'Al-Ghashiyah',     ayahCount: 26,  type: 'Meccan',  order: 68 },
        { id: 89,  number: 89,  name: 'الفجر',           englishName: 'Al-Fajr',          ayahCount: 30,  type: 'Meccan',  order: 10 },
        { id: 90,  number: 90,  name: 'البلد',           englishName: 'Al-Balad',         ayahCount: 20,  type: 'Meccan',  order: 35 },
        { id: 91,  number: 91,  name: 'الشمس',           englishName: 'Ash-Shams',        ayahCount: 15,  type: 'Meccan',  order: 26 },
        { id: 92,  number: 92,  name: 'الليل',           englishName: 'Al-Layl',          ayahCount: 21,  type: 'Meccan',  order: 9 },
        { id: 93,  number: 93,  name: 'الضحى',           englishName: 'Ad-Duhaa',         ayahCount: 11,  type: 'Meccan',  order: 11 },
        { id: 94,  number: 94,  name: 'الشرح',           englishName: 'Ash-Sharh',        ayahCount: 8,   type: 'Meccan',  order: 12 },
        { id: 95,  number: 95,  name: 'التين',           englishName: 'At-Tin',           ayahCount: 8,   type: 'Meccan',  order: 28 },
        { id: 96,  number: 96,  name: 'العلق',           englishName: 'Al-Alaq',          ayahCount: 19,  type: 'Meccan',  order: 1 },
        { id: 97,  number: 97,  name: 'القدر',           englishName: 'Al-Qadr',          ayahCount: 5,   type: 'Meccan',  order: 25 },
        { id: 98,  number: 98,  name: 'البينة',          englishName: 'Al-Bayyinah',      ayahCount: 8,   type: 'Medinan', order: 100 },
        { id: 99,  number: 99,  name: 'الزلزلة',         englishName: 'Az-Zalzalah',      ayahCount: 8,   type: 'Medinan', order: 93 },
        { id: 100, number: 100, name: 'العاديات',        englishName: 'Al-Adiyat',        ayahCount: 11,  type: 'Meccan',  order: 14 },
        { id: 101, number: 101, name: 'القارعة',         englishName: 'Al-Qariah',        ayahCount: 11,  type: 'Meccan',  order: 30 },
        { id: 102, number: 102, name: 'التكاثر',         englishName: 'At-Takathur',      ayahCount: 8,   type: 'Meccan',  order: 16 },
        { id: 103, number: 103, name: 'العصر',           englishName: 'Al-Asr',           ayahCount: 3,   type: 'Meccan',  order: 13 },
        { id: 104, number: 104, name: 'الهمزة',          englishName: 'Al-Humazah',       ayahCount: 9,   type: 'Meccan',  order: 32 },
        { id: 105, number: 105, name: 'الفيل',           englishName: 'Al-Fil',           ayahCount: 5,   type: 'Meccan',  order: 19 },
        { id: 106, number: 106, name: 'قريش',            englishName: 'Quraysh',          ayahCount: 4,   type: 'Meccan',  order: 29 },
        { id: 107, number: 107, name: 'الماعون',         englishName: 'Al-Maun',          ayahCount: 7,   type: 'Meccan',  order: 17 },
        { id: 108, number: 108, name: 'الكوثر',          englishName: 'Al-Kawthar',       ayahCount: 3,   type: 'Meccan',  order: 15 },
        { id: 109, number: 109, name: 'الكافرون',        englishName: 'Al-Kafirun',       ayahCount: 6,   type: 'Meccan',  order: 18 },
        { id: 110, number: 110, name: 'النصر',           englishName: 'An-Nasr',          ayahCount: 3,   type: 'Medinan', order: 114 },
        { id: 111, number: 111, name: 'المسد',           englishName: 'Al-Masad',         ayahCount: 5,   type: 'Meccan',  order: 6 },
        { id: 112, number: 112, name: 'الإخلاص',         englishName: 'Al-Ikhlas',        ayahCount: 4,   type: 'Meccan',  order: 22 },
        { id: 113, number: 113, name: 'الفلق',           englishName: 'Al-Falaq',         ayahCount: 5,   type: 'Meccan',  order: 20 },
        { id: 114, number: 114, name: 'الناس',           englishName: 'An-Nas',           ayahCount: 6,   type: 'Meccan',  order: 21 },
    ],

    reciters: [
        { id: 1, name: 'مشاري العفاسي', englishName: 'Mishary Al-Afasy', code: 'ar.alafasy', image: '🎤' },
        { id: 2, name: 'عبد الباسط عبد الصمد', englishName: 'AbdulBaset AbdulSamad', code: 'ar.abdulbasitmurattal', image: '🎤' },
        { id: 3, name: 'سعد الغامدي', englishName: 'Saad Al-Ghamdi', code: 'ar.saoodshuraym', image: '🎤' },
        { id: 4, name: 'ماهر المعيقلي', englishName: 'Maher Al-Muaiqly', code: 'ar.mahermuaiqly', image: '🎤' },
    ],

    translations: [
        { id: 1, name: 'English', code: 'en.asad', author: 'Muhammad Asad' },
        { id: 2, name: 'English (Yusuf Ali)', code: 'en.yusufali', author: 'Yusuf Ali' },
        { id: 3, name: 'Urdu', code: 'ur.jalandhry', author: 'Fateh Muhammad Jalandhari' },
    ],

    getAllSurahs: function() { return this.surahs; },
    getSurah: function(id) { return this.surahs.find(s => s.id === id); },
    getSurahByNumber: function(n) { return this.surahs.find(s => s.number === n); },

    search: async function(query, limit = 50) {
        const q = query.toLowerCase().trim();
        const results = [];
        this.surahs.forEach(s => {
            if (s.name.includes(query) || s.englishName.toLowerCase().includes(q)) {
                results.push({ type: 'surah', surah: s });
            }
        });
        return results.slice(0, limit);
    },

    getSurahAyahs: async function(surahNumber) {
        return [
            { number: 1, text: 'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ', translation: 'In the name of Allah, the Most Gracious, the Most Merciful', surah: surahNumber },
            { number: 2, text: 'الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ', translation: 'All praise is due to Allah, Lord of the Worlds', surah: surahNumber },
            { number: 3, text: 'الرَّحْمَٰنِ الرَّحِيمِ', translation: 'The Most Gracious, the Most Merciful', surah: surahNumber },
            { number: 4, text: 'مَالِكِ يَوْمِ الدِّينِ', translation: 'Master of the Day of Judgment', surah: surahNumber },
            { number: 5, text: 'إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ', translation: 'You alone we worship, and You alone we ask for help', surah: surahNumber },
            { number: 6, text: 'اهْدِنَا الصِّرَاطَ الْمُسْتَقِيمَ', translation: 'Guide us to the straight path', surah: surahNumber },
            { number: 7, text: 'صِرَاطَ الَّذِينَ أَنْعَمْتَ عَلَيْهِمْ غَيْرِ الْمَغْضُوبِ عَلَيْهِمْ وَلَا الضَّالِّينَ', translation: 'The path of those upon whom You have bestowed favor, not of those who have evoked anger or gone astray', surah: surahNumber },
        ];
    },

    getVerseOfDay: function() {
        const dayOfYear = Math.floor((Date.now() - new Date(new Date().getFullYear(), 0, 0)) / 86400000);
        const surahIndex = dayOfYear % this.surahs.length;
        const surah = this.surahs[surahIndex];
        return { surah: surah.number, ayah: (dayOfYear % surah.ayahCount) + 1, surahName: surah.name, surahEnglish: surah.englishName };
    },

    getRandomSurah: function() {
        return this.surahs[Math.floor(Math.random() * this.surahs.length)];
    },

    getRandomAyah: function() {
        const s = this.getRandomSurah();
        return { surah: s.number, ayah: Math.floor(Math.random() * s.ayahCount) + 1 };
    },

    getSurahByNumber: function(number) {
        return this.surahs.find(s => s.number === number);
    },

    getReciter: function(id) { return this.reciters.find(r => r.id === id); },
    getAllReciters: function() { return this.reciters; },
    getTranslation: function(id) { return this.translations.find(t => t.id === id); },
    getAllTranslations: function() { return this.translations; },

    initialize: async function() {
        console.log('QuranData initialized — 114 surahs loaded');
        return true;
    }
};

document.addEventListener('DOMContentLoaded', () => {
    QuranData.initialize();
});