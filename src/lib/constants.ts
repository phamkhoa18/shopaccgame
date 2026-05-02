// ============================================
// SHOPACCGAME - CONSTANTS & MOCK DATA
// ============================================

import { GameCategory, GameAccount, TopRecharger, BannerSlide } from '@/types';

export const SHOP_NAME = 'ShopAccVN';
export const SHOP_DESCRIPTION = 'Shop Acc Game Uy Tín - Đảm Bảo An Toàn - Giá Rẻ Nhất';
export const SHOP_URL = 'https://shopaccvn.com';

// Navigation items
export const NAV_ITEMS = [
  { label: 'Trang Chủ', href: '/', icon: 'Home' },
  { label: 'Lịch Sử Mua', href: '/lich-su', icon: 'History' },
  {
    label: 'Dịch Vụ Khác', href: '#', icon: 'Layers',
    children: [
      { label: 'Share Acc Netflix', href: '/danh-muc/netflix' },
      { label: 'Share Acc Spotify', href: '/danh-muc/spotify' },
      { label: 'Buff Vàng Game', href: '/danh-muc/buff-vang' },
    ]
  },
  { label: 'Tài Khoản', href: '/tai-khoan', icon: 'User' },
  {
    label: 'Nạp Tiền', href: '/nap-tien', icon: 'Wallet',
    children: [
      { label: 'Nạp qua ATM', href: '/nap-tien?method=atm' },
      { label: 'Nạp qua Momo', href: '/nap-tien?method=momo' },
      { label: 'Nạp qua thẻ cào', href: '/nap-tien?method=card' },
    ]
  },
  { label: 'Dòng Tiền', href: '/dong-tien', icon: 'DollarSign' },
  { label: 'Tin Tức', href: '/tin-tuc', icon: 'Newspaper' },
];

// Mock banner slides
export const BANNER_SLIDES: BannerSlide[] = [
  {
    id: '1',
    image: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?w=1200&h=400&fit=crop',
    title: 'Shop Acc Game Uy Tín Hàng Đầu',
    link: '/danh-muc/lien-quan'
  },
  {
    id: '2',
    image: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?w=1200&h=400&fit=crop',
    title: 'Flash Sale Giảm 50% Acc VIP',
    link: '/danh-muc/flash-sale'
  },
  {
    id: '3',
    image: 'https://images.unsplash.com/photo-1493711662062-fa541adb3fc8?w=1200&h=400&fit=crop',
    title: 'Genshin Impact - Acc Full Nhân Vật',
    link: '/danh-muc/genshin-impact'
  },
];

// Mock categories
export const CATEGORIES: GameCategory[] = [
  {
    id: '1', name: 'Thử Vận May Liên Quân', slug: 'thu-van-may-lq',
    image: 'https://shopkhuongleo.net/uploads/05-12-2024/a28d54c0-03fb-4638-aa21-037f59dcdba3.gif',
    description: 'Thử Vận May Liên Quân Vip, tỷ lệ trúng acc ngon cao', accountCount: 304, isHot: true, order: 1
  },
  {
    id: '2', name: 'Săn Acc VIP Chủ Off', slug: 'san-acc-vip-chu-off',
    image: 'https://shopkhuongleo.net/uploads/21-10-2025/30cf7eeb-9b48-4389-9eb5-8e7c27181f08.gif',
    description: 'Săn acc VIP chủ off lâu ngày, an toàn 100%', accountCount: 521, isHot: true, order: 2
  },
  {
    id: '3', name: 'Random Trải Nghiệm', slug: 'random-trai-nghiem',
    image: 'https://shopkhuongleo.net/uploads/05-12-2024/c0eb7780-e375-4b49-9dae-de7daa927eb5.gif',
    description: 'Acc Random giá siêu rẻ để trải nghiệm game', accountCount: 943, order: 3
  },
  {
    id: '4', name: 'Acc Theo Skin', slug: 'acc-lq-theo-skin',
    image: 'https://shopkhuongleo.net/uploads/11-04-2025/d58d732c-0030-4af5-a1ad-5a003c85ec8d.gif',
    description: 'Mua acc Liên Quân có sẵn skin theo ý thích', accountCount: 156, order: 4
  },
  {
    id: '5', name: 'Thử Vận May Free Fire', slug: 'thu-van-may-ff',
    image: 'https://shopkhuongleo.net/uploads/15-11-2023/975db71b-3d35-48d8-b0d0-008d3a5d2574.gif',
    description: 'Thử vận may Free Fire nhận acc có thẻ vô cực', accountCount: 203, isHot: true, order: 5
  },
  {
    id: '6', name: 'Random 7K', slug: 'random-7k',
    image: 'https://shopkhuongleo.net/uploads/05-12-2024/c2155307-f2d9-4a7a-8fee-c1fd582b6510.gif',
    description: 'Random giá rẻ chỉ với 7K', accountCount: 445, order: 6
  },
  {
    id: '7', name: 'Tự Chọn Trên 500K', slug: 'tu-chon-500k',
    image: 'https://shopkhuongleo.net/uploads/16-12-2023/beabe76a-6152-468e-bac3-d75a20158984.gif',
    description: 'Acc VIP tự chọn tầm giá trên 500K', accountCount: 78, order: 7
  },
  {
    id: '8', name: 'Tặng Acc Miễn Phí', slug: 'tang-acc-mien-phi',
    image: 'https://shopkhuongleo.net/uploads/05-12-2024/a41d410c-4a5d-49f6-a640-4380cc2fe207.gif',
    description: 'Tham gia nhận acc miễn phí mỗi ngày', accountCount: 134, order: 8
  },
];

// Category groups for homepage
export const CATEGORY_GROUPS = [
  {
    title: 'Thử Vận May LQ | Shop Nick Tặng Acc Liên Quân 0k',
    slug: 'thu-van-may-lq',
    categories: [
      { id: 'tvm1', name: 'Tặng Acc Liên Quân - Nick Lien Quan Free 2025', slug: 'tang-acc-lq-2025', image: 'https://shopkhuongleo.net/uploads/05-12-2024/a28d54c0-03fb-4638-aa21-037f59dcdba3.gif', description: '', accountCount: 304, order: 1, isHot: true },
      { id: 'tvm2', name: 'SĂN ACC LIÊN QUÂN VIP CHỦ OFF', slug: 'san-acc-lq-vip', image: 'https://shopkhuongleo.net/uploads/21-10-2025/30cf7eeb-9b48-4389-9eb5-8e7c27181f08.gif', description: '', accountCount: 521, order: 2 },
      { id: 'tvm3', name: 'Random Trải Nghiệm', slug: 'random-trai-nghiem', image: 'https://shopkhuongleo.net/uploads/05-12-2024/c0eb7780-e375-4b49-9dae-de7daa927eb5.gif', description: '', accountCount: 943, order: 3 },
      { id: 'tvm4', name: 'Acc Liên Quân Theo Skin', slug: 'acc-lq-theo-skin', image: 'https://shopkhuongleo.net/uploads/11-04-2025/d58d732c-0030-4af5-a1ad-5a003c85ec8d.gif', description: '', accountCount: 156, order: 4 },
    ]
  },
  {
    title: 'Nick Random Thử Vận May',
    slug: 'random',
    categories: [
      { id: 'rd1', name: 'Random 7K', slug: 'random-7k', image: 'https://shopkhuongleo.net/uploads/05-12-2024/c2155307-f2d9-4a7a-8fee-c1fd582b6510.gif', description: '', accountCount: 1200, isHot: true, order: 1 },
      { id: 'rd2', name: 'Random 5K', slug: 'random-5k', image: 'https://shopkhuongleo.net/uploads/05-12-2024/345d0e96-1a8b-485f-b58e-7595f3b45b33.gif', description: '', accountCount: 856, order: 2 },
      { id: 'rd3', name: 'Random 2K', slug: 'random-2k', image: 'https://shopkhuongleo.net/uploads/05-12-2024/7b44cc42-d39f-49da-a01a-95b40c4105be.gif', description: '', accountCount: 432, order: 3 },
      { id: 'rd4', name: 'Random SSS', slug: 'random-sss', image: 'https://shopkhuongleo.net/uploads/16-12-2024/6c9bb861-b067-4e42-808c-05d398bfc47f.gif', description: '', accountCount: 267, order: 4 },
    ]
  },
  {
    title: 'Acc Tự Chọn Đổi Được Thông Tin',
    slug: 'tu-chon',
    categories: [
      { id: 'tc1', name: 'Tặng Acc Liên Quân Miễn Phí', slug: 'tang-acc-mien-phi', image: 'https://shopkhuongleo.net/uploads/05-12-2024/a41d410c-4a5d-49f6-a640-4380cc2fe207.gif', description: '', accountCount: 0, order: 1, outOfStock: true },
      { id: 'tc2', name: 'Nick Liên Quân Flash Sale', slug: 'flash-sale', image: 'https://shopkhuongleo.net/uploads/13-01-2024/30464f67-2d80-453f-91cb-9623ed04c3f8.gif', description: '', accountCount: 43, isHot: true, order: 2 },
      { id: 'tc3', name: 'Tự Chọn Chỉ Từ 50K', slug: 'tu-chon-50k', image: 'https://shopkhuongleo.net/uploads/16-12-2023/31ca9e76-598b-4d8f-9aff-461f6ccc031c.gif', description: '', accountCount: 83, order: 3 },
      { id: 'tc4', name: 'Tự Chọn Trên 500K', slug: 'tu-chon-500k', image: 'https://shopkhuongleo.net/uploads/16-12-2023/beabe76a-6152-468e-bac3-d75a20158984.gif', description: '', accountCount: 55, order: 4 },
    ]
  }
];

// Real images from shopkhuongleo
const REAL_IMAGES = [
  'https://shopkhuongleo.net/uploads/05-12-2024/c2155307-f2d9-4a7a-8fee-c1fd582b6510.gif',
  'https://shopkhuongleo.net/uploads/05-12-2024/345d0e96-1a8b-485f-b58e-7595f3b45b33.gif',
  'https://shopkhuongleo.net/uploads/11-04-2025/d58d732c-0030-4af5-a1ad-5a003c85ec8d.gif',
  'https://shopkhuongleo.net/uploads/05-12-2024/a28d54c0-03fb-4638-aa21-037f59dcdba3.gif',
  'https://shopkhuongleo.net/uploads/21-10-2025/30cf7eeb-9b48-4389-9eb5-8e7c27181f08.gif',
];

const TRAI_NGHIEM_IMAGES = [
  'https://shopkhuongleo.net/uploads/02-05-2026/c5f98a72-4faf-4ab7-8ca4-c33482fed748.webp',
  'https://shopkhuongleo.net/uploads/02-05-2026/b874ac41-b12f-4033-b1e6-df1c6681c641.webp'
];

// Mock game accounts
export const MOCK_ACCOUNTS: GameAccount[] = Array.from({ length: 48 }, (_, i) => {
  const category = CATEGORIES[i % CATEGORIES.length];
  const isTraiNghiem = category.slug === 'random-trai-nghiem';
  
  return {
    id: `acc-${i + 1}`,
    msCode: `${1000000 + (i * 345678) % 9000000}`,
    categoryId: category.id,
    categoryName: category.name,
    images: isTraiNghiem ? [
      TRAI_NGHIEM_IMAGES[i % 2],
      TRAI_NGHIEM_IMAGES[(i + 1) % 2],
      TRAI_NGHIEM_IMAGES[0]
    ] : [
      REAL_IMAGES[i % REAL_IMAGES.length],
      REAL_IMAGES[(i + 1) % REAL_IMAGES.length],
      REAL_IMAGES[(i + 2) % REAL_IMAGES.length],
    ],
    tags: isTraiNghiem ? [
      { label: 'Trúng acc VIP', color: 'orange' as const },
      { label: 'Bao lỗi', color: 'blue' as const },
    ] : [
      { label: 'Trắng thông tin', color: 'green' as const },
      { label: 'Có trang phục VIP', color: 'orange' as const },
      { label: 'Bảo hành 100%', color: 'blue' as const },
    ],
    price: isTraiNghiem ? [15000, 20000, 25000, 30000][i % 4] : [19000, 29000, 50000, 150000, 299000, 500000][i % 6],
    priceATM: isTraiNghiem ? Math.floor([15000, 20000, 25000, 30000][i % 4] * 0.9) : Math.floor([19000, 29000, 50000, 150000, 299000, 500000][i % 6] * 0.9),
    description: isTraiNghiem ? `Thử Vận May Random Trải Nghiệm tỷ lệ trúng nick vip cực ngon. Bao đổi lỗi 100%.` : `Tài khoản ${category.name} trắng thông tin, bao đổi pass, có nhiều skin và tướng VIP. Bảo hành trọn đời.`,
    details: {
      'Rank': ['Cao Thủ', 'Tinh Anh', 'Kim Cương', 'Bạch Kim', 'Vàng'][i % 5],
      'Số tướng': `${30 + (i * 7) % 80}`,
      'Số trang phục': `${20 + (i * 13) % 150}`,
      'Đăng ký': ['Garena Trắng', 'Facebook Mất Số', 'Apple Trắng'][i % 3],
    },
    status: 'available',
    createdAt: new Date('2026-05-01T00:00:00Z').toISOString(),
  };
});

// Top recharger mock data
export const TOP_RECHARGERS: TopRecharger[] = [
  { rank: 1, username: 'ProGamer***', amount: 15000000, avatar: '🥇' },
  { rank: 2, username: 'HuyVip***', amount: 12500000, avatar: '🥈' },
  { rank: 3, username: 'NgocAnh***', amount: 9800000, avatar: '🥉' },
  { rank: 4, username: 'KingOf***', amount: 7200000, avatar: '👑' },
  { rank: 5, username: 'MinhDat***', amount: 5600000, avatar: '⭐' },
  { rank: 6, username: 'TuanAnh***', amount: 4100000, avatar: '💎' },
  { rank: 7, username: 'NhatMinh***', amount: 3800000, avatar: '🔥' },
  { rank: 8, username: 'DucHuy***', amount: 2900000, avatar: '⚡' },
];

// Service items for homepage
export const SERVICE_ITEMS = [
  { icon: '🎮', title: 'Mua Acc Game', description: 'Đa dạng game, giá rẻ', color: 'var(--primary)', link: '/danh-muc/lien-quan' },
  { icon: '🎲', title: 'Random Nick', description: 'Thử vận may giá rẻ', color: 'var(--accent-orange)', link: '/danh-muc/random-lq-9k' },
  { icon: '💰', title: 'Flash Sale', description: 'Giảm giá sốc mỗi ngày', color: '#EAB308', link: '/danh-muc/flash-sale' },
  { icon: '🛡️', title: 'Bảo Hành', description: 'Đổi trả trong 24h', color: '#22C55E', link: '#' },
  { icon: '👑', title: 'Acc VIP', description: 'Tài khoản cao cấp', color: '#A855F7', link: '/danh-muc/tu-chon-500k' },
  { icon: '🎁', title: 'Tặng Acc Free', description: 'Miễn phí mỗi ngày', color: '#EC4899', link: '/danh-muc/tang-acc-mien-phi' },
];

// Format price to VND
export function formatPrice(price: number): string {
  return new Intl.NumberFormat('vi-VN').format(price) + ' đ';
}

// Format large number
export function formatNumber(num: number): string {
  if (num >= 1000000) return (num / 1000000).toFixed(1) + 'M';
  if (num >= 1000) return (num / 1000).toFixed(0) + 'K';
  return num.toString();
}
