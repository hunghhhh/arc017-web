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
    slug: 're-lief-gui-den-nguoi-toi-yeu',
    originalTitle: 'Re:LieF ～親愛なるあなたへ～',
    sourceLabel: 'VNDB v19587',
    sourceUrl: 'https://vndb.org/v19587',
    title: 'Re: LieF ~Gửi đến người tôi yêu~',
    subtitle: "Re:LieF ~Shin'ainaru Anata e~",
    developer: 'RASK',
    releaseDate: '28/10/2016',
    duration: 'Trung bình (~25 giờ)',
    platform: 'Windows',
    originalLanguage: 'Tiếng Nhật',
    viVersion: 'Đang thực hiện',
    status: 'Đang thực hiện',
    isWip: true,
    coverImage: './img/re-lief/cover.jpg',
    detailCoverImage: './img/re-lief/cover.jpg',
    detailCoverPortrait: true,
    summary: [
      'Hòn đảo biệt lập giữa Thái Bình Dương — đảo Mikumo — không có internet, không sóng điện thoại, cũng chẳng có cửa hàng tiện lợi hay nhà hàng gia đình. Nơi đây hầu như không có mấy hoạt động giải trí.',
      'Chính tại nơi này, Tsukasa bắt đầu cuộc sống học đường mới — một khởi đầu mới đan xen giữa hy vọng và bất an, ở chung phòng cùng một người bạn lần đầu gặp mặt. Mối quan hệ giữa cậu và những con người mang trong mình những mục tiêu riêng sẽ đi về đâu, và ngày «tốt nghiệp» của họ sẽ mang dáng hình như thế nào?',
    ],
    includes: [
      'Visual Novel kết hợp yếu tố Bí ẩn (Mystery), Lãng mạn (Romance) và Khoa học viễn tưởng (Sci-Fi)',
      'Cốt truyện phân nhánh đa kết thúc (Multiple Endings) cùng tuyến One True End',
    ],
    tags: ['ADV', 'Mystery', 'Romance', 'Science Fiction', 'Multiple Endings', '18+'],
    screenshots: [
      { src: './img/re-lief/ss01.jpg', caption: 'Ảnh từ VNDB #1' },
      { src: './img/re-lief/ss02.jpg', caption: 'Ảnh từ VNDB #2' },
      { src: './img/re-lief/ss03.jpg', caption: 'Ảnh từ VNDB #3' },
      { src: './img/re-lief/ss04.jpg', caption: 'Ảnh từ VNDB #4' },
      { src: './img/re-lief/ss05.jpg', caption: 'Ảnh từ VNDB #5' },
    ],
    downloadLinks: [
      {
        label: 'Bản Việt hóa (PC - Windows)',
        note: 'Dự án đang thực hiện — liên kết tải xuống sẽ được cập nhật khi hoàn thiện.',
        url: null,
      },
    ],
    installGuide:
      'Dự án hiện đang trong quá trình thực hiện. Gói tải và hướng dẫn cài đặt sẽ được cập nhật sau khi hoàn tất.',
    guideSteps: [
      {
        title: 'Thông tin chung',
        content:
          'Tác phẩm do RASK phát triển và phát hành gốc trên nền tảng Windows (v19587 trên VNDB).',
      },
    ],
  },
  {
    slug: 'kyoto-xanadu-anh-vu-anh-dao',
    originalTitle: '亰都ザナドゥ -桜花幻舞-',
    sourceLabel: 'Steam 4449410',
    sourceUrl: 'https://store.steampowered.com/app/4449410/',
    title: 'KYOTO XANADU -Ảo Vũ Anh Đào-',
    subtitle: 'KYOTO XANADU -the Blooming Phantom-',
    developer: 'Nihon Falcom',
    releaseDate: '15/01/2026',
    duration: 'Đang cập nhật',
    platform: 'Windows',
    originalLanguage: 'Tiếng Nhật',
    viVersion: 'Steam v1.04',
    status: 'Hoàn thành',
    isWip: false,
    coverImage: './img/kyoto-xanadu/home-cover.jpg',
    detailCoverImage: './img/kyoto-xanadu/detail-poster.jpg',
    detailCoverPortrait: true,
    summary: [
      '«Đời thường dị biệt bắt đầu từ cố đô.» Lấy bối cảnh nước Nhật hiện đại nơi Cố Đô (Kyoto) trở thành thủ đô, tác phẩm mở ra câu chuyện hoàn toàn mới xoay quanh những thiếu niên thiếu nữ thức tỉnh thành «Chấp Hành Giả» và bước vào Dị Giới mang tên Xanadu.',
      'Thiếu niên Kamiya Rei sau một biến cố đã thức tỉnh sức mạnh chiến đấu chống lại «Quái Dị». Chuyển vào Học viện Hirasaka — nơi giao thoa giữa khu phố cổ kính truyền thống và đô thị hiện đại — Rei dấn thân vào cuộc chinh phục Đại Mê Cung Hirasaka và Dị Giới Xanadu trải dài dưới lòng đất cùng các đồng đội.',
    ],
    includes: [
      'Hệ thống chiến đấu kép 2D × 3D: Khám phá Đại Mê Cung Hirasaka đi cảnh ngang 2D kết hợp đấu trường hành động 3D tốc độ cao (Soul Device, Guardian Card, Just Guard, phản đòn Nhất Thiểm)',
      'Phần đời sống học đường tại Học viện Hirasaka: xếp Action Card trước giờ học, gắn kết đồng đội (Connect) và dạo bước khắp Kyoto sau giờ tan trường',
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
        label: 'Bản Full Việt hóa (PC - Windows / Steam v1.04)',
        note: 'Google Drive — Bản nén .rar (11.17 GB).',
        url: 'https://drive.google.com/file/d/1QQYzy3Vy8_hd6c9hbWYpz1G-tmWYeOu_/view?usp=sharing',
      },
    ],
    installGuide:
      'Giải nén file .rar bằng WinRAR hoặc 7-Zip rồi mở file thực thi của game để chơi.',
    guideSteps: [
      {
        title: 'Cách tải và giải nén game',
        content:
          'Tải file Kyoto.Xanadu.the.Blooming.Phantom.v1.04.rar từ Google Drive ở mục Tải xuống phía trên, giải nén bằng WinRAR hoặc 7-Zip rồi mở file thực thi trong thư mục game để chơi.',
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
      {
        label: 'Bản Cập Nhật Dịch Thuật (Update Patch)',
        note: 'Google Drive — Chép đè vào thư mục game gốc FEOD nếu bạn đã tải bản trước đó.',
        url: 'https://drive.google.com/file/d/15FRMEZ3jq9QLRgko-ipS7RzIZv62EGRD/view?usp=sharing',
      },
    ],
    installGuide:
      'Giải nén file .zip và mở file Game.exe để chơi. Nếu tải gói Update bản dịch, giải nén và chép đè (Overwrite) toàn bộ các file bên trong vào thư mục game gốc FEOD.',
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
