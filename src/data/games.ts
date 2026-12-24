export interface GameInfo {
  slug: string;
  vndbId: string;
  vndbUrl: string;
  title: string;
  subtitle: string;
  developer: string;
  releaseDate: string;
  duration: string;
  platform: string;
  originalLanguage: string;
  viVersion: string;
  status: string;
  coverImage: string;
  summary: string[];
  includes: string[];
  tags: string[];
  screenshots: { src: string; caption: string }[];
  downloadLinks: { label: string; note: string; url: string | null }[];
  installGuide: string;
  guideSteps: { title: string; content: string }[];
}

export const GAMES: GameInfo[] = [
  {
    slug: 'fate-empire-of-dirt',
    vndbId: 'v30132',
    vndbUrl: 'https://vndb.org/v30132',
    title: 'Fate/Empire of Dirt - Complete',
    subtitle: 'Bao gồm bản chính, Made in Heaven & Stella Splendens',
    developer: 'Luwen Workshop',
    releaseDate: '12/08/2020',
    duration: 'Dài (~39 giờ 30 phút)',
    platform: 'Windows',
    originalLanguage: 'Tiếng Nhật',
    viVersion: 'Complete (Main + Made in Heaven + Stella Splendens v1.01)',
    status: 'Hoàn thành 100%',
    coverImage: './img/feod/cover.jpg',
    summary: [
      'Thành Phố Kim Tự Tháp đang tiến dần tới bờ vực diệt vong, và để ngăn chặn thảm họa ấy, cần phải có sức mạnh của bảy Servant.',
      'Một Ma Pháp Sư đã lập khế ước với Nữ Hoàng Vương Quốc Bóng Tối để thách thức vận mệnh. Cuộc Chiến Chén Thánh nhằm hủy diệt Chén Thánh chính thức bắt đầu.',
    ],
    includes: [
      'Cốt truyện chính Fate/Empire of Dirt & toàn bộ Bond / Date Events',
      'Extra 1: Made in Heaven (MIH)',
      'Extra 2: Stella Splendens (SLS v1.01)',
      'File save hỗ trợ (mở khóa R18, khởi đầu MIH & SLS) đã Việt hóa sẵn',
    ],
    tags: [
      'ADV',
      'SRPG',
      'Superpowers',
      'Action',
      'Fighting Heroine',
      'Magic/ESP Combat',
      'Nameable Protagonist',
      'Fan-fiction',
      '18+',
    ],
    screenshots: [
      { src: './img/feod/ss01.jpg', caption: 'Ảnh trong game #1' },
      { src: './img/feod/ss02.jpg', caption: 'Ảnh trong game #2' },
      { src: './img/feod/ss03.jpg', caption: 'Ảnh trong game #3' },
      { src: './img/feod/ss04.jpg', caption: 'Ảnh trong game #4' },
      { src: './img/feod/ss05.jpg', caption: 'Ảnh trong game #5' },
    ],
    downloadLinks: [
      {
        label: 'Bản Full Việt hóa (PC - Windows)',
        note: 'Google Drive — Bản Complete đã tích hợp sẵn Việt hóa đầy đủ.',
        url: 'https://drive.google.com/file/d/1gWnYwAuIfuVHK-hijSccol2weu8Xf8Ug/view?usp=drive_link',
      },
    ],
    installGuide: 'Giải nén file .zip và mở file Game.exe để chơi.',
    guideSteps: [
      {
        title: 'Cách tải và giải nén game',
        content:
          'Tải file từ Google Drive ở mục Tải xuống phía trên, giải nén file .zip bằng WinRAR hoặc 7-Zip rồi mở file Game.exe để chơi.',
      },
      {
        title: 'Cách đổi tên nhân vật chính & lưu game',
        content:
          'Có thể đổi tên nhân vật chính ở mục Config tại màn hình tiêu đề hoặc System -> Config trong menu. Dữ liệu save nằm tại thư mục www/save và ô số 1 là Auto-save.',
      },
      {
        title: 'Cách vào Extra (Made in Heaven & Stella Splendens)',
        content:
          'Sau khi hoàn thành cốt truyện chính hoặc dùng các file save tặng kèm trong gói tải (đã được Việt hóa sẵn phần mở đầu), bạn có thể trải nghiệm trực tiếp cả Made in Heaven và Stella Splendens.',
      },
    ],
  },
];
