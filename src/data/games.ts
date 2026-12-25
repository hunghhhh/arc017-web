export interface GameInfo {
  slug: string;
  originalTitle: string;
  sourceLabel: string;
  sourceUrl: string;
  title: string;
  subtitle: string;
  developer: string;
  releaseDate: string;
  duration: string;
  platform: string;
  originalLanguage: string;
  viVersion: string;
  status: string;
  isWip?: boolean;
  coverImage: string;
  detailCoverImage?: string;
  detailCoverPortrait?: boolean;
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
    slug: 'kyoto-xanadu-anh-vu-anh-dao',
    originalTitle: '亰都ザナドゥ -桜花幻舞-',
    sourceLabel: 'Steam 4449410',
    sourceUrl: 'https://store.steampowered.com/app/4449410/',
    title: 'KYOTO XANADU -Ảo Vũ Anh Đào-',
    subtitle: 'KYOTO XANADU -the Blooming Phantom- · Dự án Việt hóa trực tiếp từ bản Nhật',
    developer: 'Nihon Falcom',
    releaseDate: '15/01/2026',
    duration: 'Đang cập nhật',
    platform: 'Windows',
    originalLanguage: 'Tiếng Nhật',
    viVersion: 'Steam v1.04 (Đang thực hiện)',
    status: 'Đang thực hiện',
    isWip: true,
    coverImage: './img/kyoto-xanadu/home-cover.jpg',
    detailCoverImage: './img/kyoto-xanadu/detail-poster.jpg',
    detailCoverPortrait: true,
    summary: [
      '«Đời thường dị biệt bắt đầu từ cố đô.» Lấy bối cảnh nước Nhật hiện đại nơi Cố Đô (Kyoto) trở thành thủ đô, tác phẩm mở ra câu chuyện hoàn toàn mới xoay quanh những thiếu niên thiếu nữ thức tỉnh thành «Chấp Hành Giả» và bước vào Dị Giới mang tên Xanadu.',
      'Thiếu niên Kamiya Rei sau một biến cố đã thức tỉnh sức mạnh chiến đấu chống lại «Quái Dị». Chuyển vào Học viện Hirasaka — nơi giao thoa giữa khu phố cổ kính truyền thống và đô thị hiện đại — Rei dấn thân vào cuộc chinh phục Đại Mê Cung Hirasaka và Dị Giới Xanadu trải dài dưới lòng đất cùng các đồng đội.',
      'Dự án Việt hóa đang được thực hiện trực tiếp từ nguyên tác tiếng Nhật (Steam v1.04), bao gồm bộ font tùy biến riêng, bảng dữ liệu UI/vật phẩm, phụ đề video và toàn bộ cốt truyện.',
    ],
    includes: [
      'Hệ thống chiến đấu kép 2D × 3D: Khám phá Đại Mê Cung Hirasaka đi cảnh ngang 2D kết hợp đấu trường hành động 3D tốc độ cao (Soul Device, Guardian Card, Just Guard, phản đòn Nhất Thiểm)',
      'Phần đời sống học đường tại Học viện Hirasaka: xếp Action Card trước giờ học, gắn kết đồng đội (Connect) và dạo bước khắp Kyoto sau giờ tan trường',
      'Bộ font Việt hóa tùy biến (font_0 / font_1), giao diện UI thuần chữ, phụ đề video opening và dữ liệu hội thoại dịch trực tiếp từ bản Nhật',
    ],
    tags: ['Action', 'RPG', 'Action RPG', 'Urban Fantasy', 'School Life', '2D / 3D'],
    screenshots: [
      { src: './img/kyoto-xanadu/ss01.jpg', caption: 'Ảnh từ trang Steam #1' },
      { src: './img/kyoto-xanadu/ss02.jpg', caption: 'Ảnh từ trang Steam #2' },
      { src: './img/kyoto-xanadu/ss03.jpg', caption: 'Ảnh từ trang Steam #3' },
      { src: './img/kyoto-xanadu/ss04.jpg', caption: 'Ảnh từ trang Steam #4' },
      { src: './img/kyoto-xanadu/ss05.jpg', caption: 'Ảnh từ trang Steam #5' },
    ],
    downloadLinks: [
      {
        label: 'Bản Việt hóa (PC - Windows / Steam v1.04)',
        note: 'Dự án đang thực hiện — liên kết tải xuống sẽ được cập nhật khi hoàn thiện.',
        url: null,
      },
    ],
    installGuide:
      'Dự án hiện đang trong quá trình thực hiện. Gói tải và hướng dẫn cài đặt chi tiết sẽ được cập nhật sau khi hoàn tất dịch thuật và kiểm thử.',
    guideSteps: [
      {
        title: 'Tiến độ thực hiện hiện tại',
        content:
          'Dự án đang được thực hiện liên tục theo từng hạng mục: đã hoàn chỉnh bộ font tiếng Việt, phụ đề video opening, dữ liệu UI/bảng tra cứu cơ bản và đang tiếp tục triển khai phần cốt truyện chính.',
      },
      {
        title: 'Cấu hình tối thiểu tham khảo (theo Steam)',
        content:
          'Hệ điều hành Windows 10/11 64-bit, CPU AMD Ryzen 5 1600, RAM 8 GB, GPU NVIDIA GeForce GTX 1050, DirectX 11 (mức 1080p / 60 FPS thiết lập Low).',
      },
    ],
  },
  {
    slug: 'fate-empire-of-dirt',
    originalTitle: 'Fate/Empire of Dirt',
    sourceLabel: 'VNDB v30132',
    sourceUrl: 'https://vndb.org/v30132',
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
