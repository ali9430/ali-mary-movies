// بيانات الأفلام الوهمية للتطبيق
export interface Movie {
  id: string;
  title: string;
  titleEn: string;
  year: string;
  duration: string;
  rating: number;
  genre: string[];
  director: string;
  cast: string[];
  synopsis: string;
  poster: string;
  backdrop: string;
  isIranian: boolean;
  hasSubtitle: boolean;
  videoUrl?: string;
}

export const CATEGORIES = [
  { id: 'all', title: 'همه', titleEn: 'All' },
  { id: 'iranian', title: 'ایرانی', titleEn: 'Iranian' },
  { id: 'foreign', title: 'خارجی', titleEn: 'Foreign' },
  { id: 'classic', title: 'کلاسیک', titleEn: 'Classic' },
  { id: 'new', title: 'جدید', titleEn: 'New' },
];

export const GENRES = [
  { id: 'drama', title: 'درام', icon: 'theatermasks.fill', color: '#3B82F6' },
  { id: 'comedy', title: 'کمدی', icon: 'face.smiling', color: '#F59E0B' },
  { id: 'action', title: 'اکشن', icon: 'bolt.fill', color: '#EF4444' },
  { id: 'romance', title: 'عاشقانه', icon: 'heart.fill', color: '#EC4899' },
  { id: 'horror', title: 'ترسناک', icon: 'xmark', color: '#8B5CF6' },
  { id: 'documentary', title: 'مستند', icon: 'film.fill', color: '#10B981' },
  { id: 'animation', title: 'انیمیشن', icon: 'star.fill', color: '#6366F1' },
  { id: 'war', title: 'جنگی', icon: 'bolt.fill', color: '#78350F' },
];

export const MOVIES: Movie[] = [
  {
    id: '1',
    title: 'جدایی نادر از سیمین',
    titleEn: 'A Separation',
    year: '۱۳۹۰',
    duration: '۱۲۳ دقیقه',
    rating: 8.3,
    genre: ['درام', 'اجتماعی'],
    director: 'اصغر فرهادی',
    cast: ['لیلا حاتمی', 'پیمان معادی', 'شهاب حسینی', 'ساره بیات'],
    synopsis: 'این فیلم داستان یک زوج ایرانی را روایت می‌کند که با چالش‌های زندگی مشترک و تصمیمات سخت مواجه می‌شوند. نادر و سیمین پس از سال‌ها زندگی مشترک، با اختلافاتی روبرو می‌شوند که زندگی‌شان را دگرگون می‌کند.',
    poster: 'https://m.media-amazon.com/images/M/MV5BMTYzMzU4NDUwOF5BMl5BanBnXkFtZTcwMTM5MjA5Ng@@._V1_.jpg',
    backdrop: 'https://m.media-amazon.com/images/M/MV5BMTYzMzU4NDUwOF5BMl5BanBnXkFtZTcwMTM5MjA5Ng@@._V1_.jpg',
    isIranian: true,
    hasSubtitle: false,
  },
  {
    id: '2',
    title: 'فروشنده',
    titleEn: 'The Salesman',
    year: '۱۳۹۵',
    duration: '۱۲۵ دقیقه',
    rating: 7.8,
    genre: ['درام', 'معمایی'],
    director: 'اصغر فرهادی',
    cast: ['شهاب حسینی', 'ترانه علیدوستی'],
    synopsis: 'زوج جوانی که در نمایش مرگ فروشنده بازی می‌کنند، پس از یک حادثه ناگوار در خانه جدیدشان، زندگی‌شان دستخوش تغییرات عمیقی می‌شود.',
    poster: 'https://m.media-amazon.com/images/M/MV5BYjQ0ZWFkYzctYjlhYS00YTFmLTgxYTctMDg5ZjFmMDg5Y2I5XkEyXkFqcGdeQXVyMjUzOTY1NTc@._V1_.jpg',
    backdrop: 'https://m.media-amazon.com/images/M/MV5BYjQ0ZWFkYzctYjlhYS00YTFmLTgxYTctMDg5ZjFmMDg5Y2I5XkEyXkFqcGdeQXVyMjUzOTY1NTc@._V1_.jpg',
    isIranian: true,
    hasSubtitle: false,
  },
  {
    id: '3',
    title: 'قهرمان',
    titleEn: 'A Hero',
    year: '۱۴۰۰',
    duration: '۱۲۷ دقیقه',
    rating: 7.4,
    genre: ['درام'],
    director: 'اصغر فرهادی',
    cast: ['امیر جدیدی', 'محسن تنابنده', 'سارینا فرهادی'],
    synopsis: 'رحیم به خاطر بدهی که نتوانسته بازپرداخت کند در زندان است. در یک مرخصی دو روزه، او تلاش می‌کند طلبکارش را راضی کند تا شکایتش را پس بگیرد.',
    poster: 'https://m.media-amazon.com/images/M/MV5BZjc0YjdiMTMtMGE1NS00NjZiLWFmYTAtMGE1OGI5YzA3ZTVhXkEyXkFqcGdeQXVyMTEyMjM2NDc2._V1_.jpg',
    backdrop: 'https://m.media-amazon.com/images/M/MV5BZjc0YjdiMTMtMGE1NS00NjZiLWFmYTAtMGE1OGI5YzA3ZTVhXkEyXkFqcGdeQXVyMTEyMjM2NDc2._V1_.jpg',
    isIranian: true,
    hasSubtitle: false,
  },
  {
    id: '4',
    title: 'شنای پروانه',
    titleEn: 'Butterfly Swimming',
    year: '۱۴۰۲',
    duration: '۱۰۵ دقیقه',
    rating: 4.5,
    genre: ['درام', 'جنایی'],
    director: 'محمد کارت',
    cast: ['جواد عزتی', 'الناز شاکردوست'],
    synopsis: 'داستان یک ورزشکار که در مسیر موفقیت با چالش‌های بزرگی روبرو می‌شود.',
    poster: 'https://m.media-amazon.com/images/M/MV5BYjk0MTgzMmQtZmY2My00NmE5LWExNGMtYjFmMjY0NzM4YjE0XkEyXkFqcGdeQXVyMTA3MDk2NDg2._V1_.jpg',
    backdrop: 'https://m.media-amazon.com/images/M/MV5BYjk0MTgzMmQtZmY2My00NmE5LWExNGMtYjFmMjY0NzM4YjE0XkEyXkFqcGdeQXVyMTA3MDk2NDg2._V1_.jpg',
    isIranian: true,
    hasSubtitle: false,
  },
  {
    id: '5',
    title: 'اینسپشن',
    titleEn: 'Inception',
    year: '۲۰۱۰',
    duration: '۱۴۸ دقیقه',
    rating: 8.8,
    genre: ['اکشن', 'علمی-تخیلی'],
    director: 'کریستوفر نولان',
    cast: ['لئوناردو دی‌کاپریو', 'جوزف گوردون-لویت', 'الن پیج'],
    synopsis: 'دزدی که در هنر استخراج اسرار از اعماق ذهن ناخودآگاه در طول خواب متخصص است، یک فرصت آخر برای بازخرید دریافت می‌کند.',
    poster: 'https://m.media-amazon.com/images/M/MV5BMjAxMzY3NjcxNF5BMl5BanBnXkFtZTcwNTI5OTM0Mw@@._V1_.jpg',
    backdrop: 'https://m.media-amazon.com/images/M/MV5BMjAxMzY3NjcxNF5BMl5BanBnXkFtZTcwNTI5OTM0Mw@@._V1_.jpg',
    isIranian: false,
    hasSubtitle: true,
  },
  {
    id: '6',
    title: 'پدرخوانده',
    titleEn: 'The Godfather',
    year: '۱۹۷۲',
    duration: '۱۷۵ دقیقه',
    rating: 9.2,
    genre: ['جنایی', 'درام'],
    director: 'فرانسیس فورد کاپولا',
    cast: ['مارلون براندو', 'آل پاچینو', 'جیمز کان'],
    synopsis: 'پدرسالار پیر یک امپراتوری جنایت سازمان‌یافته در نیویورک پس از جنگ، کنترل امپراتوری مخفی خود را به کوچکترین پسرش منتقل می‌کند.',
    poster: 'https://m.media-amazon.com/images/M/MV5BM2MyNjYxNmUtYTAwNi00MTYxLWJmNWYtYzZlODY3ZTk3OTFlXkEyXkFqcGdeQXVyNzkwMjQ5NzM@._V1_.jpg',
    backdrop: 'https://m.media-amazon.com/images/M/MV5BM2MyNjYxNmUtYTAwNi00MTYxLWJmNWYtYzZlODY3ZTk3OTFlXkEyXkFqcGdeQXVyNzkwMjQ5NzM@._V1_.jpg',
    isIranian: false,
    hasSubtitle: true,
  },
  {
    id: '7',
    title: 'شوالیه تاریکی',
    titleEn: 'The Dark Knight',
    year: '۲۰۰۸',
    duration: '۱۵۲ دقیقه',
    rating: 9.0,
    genre: ['اکشن', 'جنایی'],
    director: 'کریستوفر نولان',
    cast: ['کریستین بیل', 'هیث لجر', 'آرون اکهارت'],
    synopsis: 'وقتی تهدیدی به نام جوکر از آشفتگی بر گاتهام سیتی ظاهر می‌شود، بتمن باید یکی از بزرگترین آزمون‌های روانی و جسمی خود را تحمل کند.',
    poster: 'https://m.media-amazon.com/images/M/MV5BMTMxNTMwODM0NF5BMl5BanBnXkFtZTcwODAyMTk2Mw@@._V1_.jpg',
    backdrop: 'https://m.media-amazon.com/images/M/MV5BMTMxNTMwODM0NF5BMl5BanBnXkFtZTcwODAyMTk2Mw@@._V1_.jpg',
    isIranian: false,
    hasSubtitle: true,
  },
  {
    id: '8',
    title: 'درباره الی',
    titleEn: 'About Elly',
    year: '۱۳۸۸',
    duration: '۱۱۹ دقیقه',
    rating: 7.9,
    genre: ['درام', 'معمایی'],
    director: 'اصغر فرهادی',
    cast: ['گلشیفته فراهانی', 'شهاب حسینی', 'ترانه علیدوستی'],
    synopsis: 'گروهی از دوستان قدیمی دانشگاه برای تعطیلات آخر هفته به ساحل دریای خزر می‌روند. ناپدید شدن ناگهانی یکی از آنها، همه چیز را تغییر می‌دهد.',
    poster: 'https://m.media-amazon.com/images/M/MV5BMjA5NjM2MDgxNl5BMl5BanBnXkFtZTcwOTc2ODY3Mg@@._V1_.jpg',
    backdrop: 'https://m.media-amazon.com/images/M/MV5BMjA5NjM2MDgxNl5BMl5BanBnXkFtZTcwOTc2ODY3Mg@@._V1_.jpg',
    isIranian: true,
    hasSubtitle: false,
  },
];

export const getFeaturedMovies = () => MOVIES.slice(0, 4);
export const getIranianMovies = () => MOVIES.filter(m => m.isIranian);
export const getForeignMovies = () => MOVIES.filter(m => !m.isIranian);
export const getMovieById = (id: string) => MOVIES.find(m => m.id === id);
