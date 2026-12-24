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
    viVersion: 'SLS 1.01 (Việt hóa trực tiếp từ bản Nhật)',
    status: 'Hoàn thành 100%',
    coverImage: './img/feod/cover.jpg',
    summary: [
      'Thành Phố Kim Tự Tháp đang tiến dần tới bờ vực diệt vong, và để ngăn chặn thảm họa ấy, cần phải có sức mạnh của bảy Servant.',
      'Một Ma Pháp Sư đã lập khế ước với Nữ Hoàng Vương Quốc Bóng Tối để thách thức vận mệnh. Cuộc Chiến Chén Thánh nhằm hủy diệt Chén Thánh chính thức bắt đầu.',
      'Bản Việt hóa được dịch trực tiếp từ nguyên tác tiếng Nhật với đầy đủ cốt truyện chính, các sự kiện Gắn Kết & Hẹn Hò, toàn bộ H-scene và hai bản mở rộng Made in Heaven cùng Stella Splendens.',
    ],
    includes: [
      'Cốt truyện chính Fate/Empire of Dirt & toàn bộ Bond / Date Events',
      'Extra 1: Made in Heaven (MIH)',
      'Extra 2: Stella Splendens (SLS 1.01)',
      'File save hỗ trợ (mở khóa R18, khởi đầu MIH & SLS) đã Việt hóa sẵn',
    ],
    tags: [
      'ADV',
      'SRPG',
      'Chiến đấu theo thẻ lệnh',
      'Siêu năng lực',
      'Thần thoại',
      'Nhân vật chính đặt tên được',
      'Doujin TYPE-MOON',
      '18+',
    ],
    screenshots: [
      { src: './img/feod/ss01.jpg', caption: 'Ảnh trong game #1' },
      { src: './img/feod/ss02.jpg', caption: 'Ảnh trong game #2' },
      { src: './img/feod/ss03.jpg', caption: 'Ảnh trong game #3' },
      { src: './img/feod/ss04.jpg', caption: 'Ảnh trong game #4' },
      { src: './img/feod/ss05.jpg', caption: 'Ảnh trong game #5' },
      { src: './img/feod/ss06.jpg', caption: 'Ảnh trong game #6' },
      { src: './img/feod/ss07.jpg', caption: 'Ảnh trong game #7' },
      { src: './img/feod/ss08.jpg', caption: 'Ảnh trong game #8' },
      { src: './img/feod/ss09.jpg', caption: 'Ảnh trong game #9' },
    ],
    downloadLinks: [
      {
        label: 'Bản Full Việt hóa (PC - Windows)',
        note: 'Link tải sẽ được cập nhật sau.',
        url: null,
      },
    ],
    guideSteps: [
      {
        title: 'Cách tải và giải nén game',
        content:
          'Sau khi link tải được cập nhật, tải toàn bộ gói cài đặt về máy và giải nén bằng WinRAR hoặc 7-Zip vào thư mục không chứa ký tự đặc biệt, sau đó chạy Game.exe để chơi.',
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
