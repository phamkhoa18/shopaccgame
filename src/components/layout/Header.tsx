'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Layout, Menu, Button, Badge, Dropdown, Space, Drawer, Avatar, Typography, Input } from 'antd';
import {
  HomeOutlined,
  HistoryOutlined,
  AppstoreOutlined,
  UserOutlined,
  WalletOutlined,
  DollarOutlined,
  ReadOutlined,
  MenuOutlined,
  SearchOutlined,
  ShoppingCartOutlined,
  BellOutlined,
  MoonOutlined,
  SunOutlined,
  DownOutlined,
  LoginOutlined,
} from '@ant-design/icons';
import { motion, AnimatePresence } from 'framer-motion';
import { useSession, signOut } from 'next-auth/react';
import { useTheme } from 'next-themes';
import { SHOP_NAME, NAV_ITEMS, formatPrice } from '@/lib/constants';

const { Header: AntHeader } = Layout;
const { Text } = Typography;

const iconMap: Record<string, React.ReactNode> = {
  Home: <HomeOutlined />,
  History: <HistoryOutlined />,
  Layers: <AppstoreOutlined />,
  User: <UserOutlined />,
  Wallet: <WalletOutlined />,
  DollarSign: <DollarOutlined />,
  Newspaper: <ReadOutlined />,
};

export default function Header() {
  const { data: session, status } = useSession();
  const { theme, setTheme, resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    setMounted(true);
    const handleScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = NAV_ITEMS.map((item) => {
    if (item.children) {
      return {
        key: item.href,
        label: (
          <Dropdown
            menu={{
              items: item.children.map((child) => ({
                key: child.href,
                label: <Link href={child.href}>{child.label}</Link>,
              })),
            }}
            placement="bottomLeft"
          >
            <Space style={{ cursor: 'pointer', color: 'inherit' }}>
              {item.icon && iconMap[item.icon]}
              <span>{item.label}</span>
              <DownOutlined style={{ fontSize: 10 }} />
            </Space>
          </Dropdown>
        ),
      };
    }
    return {
      key: item.href,
      label: (
        <Link href={item.href} style={{ color: 'inherit' }}>
          <Space>
            {item.icon && iconMap[item.icon]}
            <span>{item.label}</span>
          </Space>
        </Link>
      ),
    };
  });

  return (
    <>
      {/* Announcement Bar */}
      <div
        style={{
          background: 'linear-gradient(90deg, var(--primary), var(--accent-orange), var(--primary))',
          color: '#fff',
          padding: '6px 0',
          fontSize: 13,
          fontWeight: 500,
          overflow: 'hidden',
          whiteSpace: 'nowrap',
        }}
      >
        <div className="animate-marquee" style={{ display: 'inline-block' }}>
          🎮 Chào mừng đến với {SHOP_NAME} - Shop Acc Game Uy Tín Hàng Đầu Việt Nam! 🔥 Flash Sale giảm đến 50% 💰 Nạp tiền tặng 10% giá trị 🎁 Tặng acc miễn phí mỗi ngày!
        </div>
      </div>

      {/* Main Header */}
      <AntHeader
        style={{
          position: 'sticky',
          top: 0,
          zIndex: 1000,
          width: '100%',
          background: scrolled ? 'var(--bg-header-scrolled)' : 'var(--bg-header)',
          backdropFilter: scrolled ? 'blur(16px)' : 'none',
          WebkitBackdropFilter: scrolled ? 'blur(16px)' : 'none',
          boxShadow: scrolled ? 'var(--header-shadow)' : 'none',
          padding: '0 24px',
          height: 64,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          transition: 'all 0.3s ease',
          borderBottom: scrolled ? 'none' : '1px solid var(--border-color)',
        }}
      >
        {/* Logo */}
        <Link href="/" style={{ display: 'flex', alignItems: 'center', gap: 10, textDecoration: 'none' }}>
          <motion.div
            whileHover={{ scale: 1.05 }}
            transition={{ type: 'spring', stiffness: 400, damping: 10 }}
            style={{
              height: 48,
              display: 'flex',
              alignItems: 'center',
            }}
          >
            <img src="/logo_game.png" alt="Logo" style={{ height: '100%', objectFit: 'contain' }} />
          </motion.div>
        </Link>

        {/* Desktop Navigation */}
        <div style={{ flex: 1, display: 'flex', justifyContent: 'center' }} className="hidden-mobile">
          <Menu
            mode="horizontal"
            items={navItems}
            style={{
              border: 'none',
              background: 'transparent',
              fontSize: 13,
              fontWeight: 600,
            }}
            selectable={false}
          />
        </div>

        {/* Right Actions */}
        <Space size={8}>
          {mounted && (
            <Button
              type="text"
              icon={resolvedTheme === 'dark' ? <SunOutlined /> : <MoonOutlined />}
              onClick={() => setTheme(resolvedTheme === 'dark' ? 'light' : 'dark')}
              style={{ fontSize: 16, color: 'var(--text-primary)' }}
            />
          )}
          <Badge count={0} size="small">
            <Button type="text" icon={<BellOutlined />} style={{ fontSize: 16, color: 'var(--text-primary)' }} />
          </Badge>

          {/* User / Login */}
          {status === 'loading' ? (
            <Button type="text" loading />
          ) : session ? (
            <Dropdown
              menu={{
                items: [
                  { key: 'profile', label: <Link href="/tai-khoan">Tài khoản</Link>, icon: <UserOutlined /> },
                  { key: 'history', label: <Link href="/lich-su">Lịch sử mua</Link>, icon: <HistoryOutlined /> },
                  { key: 'deposit', label: <Link href="/nap-tien">Nạp tiền</Link>, icon: <WalletOutlined /> },
                  ...(session.user.role === 'admin' ? [{ key: 'admin', label: <Link href="/admin">Quản trị viên</Link>, icon: <AppstoreOutlined /> }] : []),
                  { type: 'divider' as const },
                  { key: 'logout', label: 'Đăng xuất', danger: true, onClick: () => signOut() },
                ],
              }}
            >
              <Space style={{ cursor: 'pointer', background: 'var(--bg-card-hover)', padding: '4px 12px', borderRadius: 20 }}>
                <Avatar size={28} style={{ background: 'linear-gradient(135deg, var(--primary), var(--accent-orange))' }} src={session.user.image}>
                  {session.user.name?.[0]?.toUpperCase() || 'U'}
                </Avatar>
                <div style={{ lineHeight: 1.2 }}>
                  <div style={{ fontSize: 12, fontWeight: 600, color: 'var(--text-primary)' }}>{session.user.name}</div>
                  <div style={{ fontSize: 11, color: 'var(--primary)', fontWeight: 700 }}>{formatPrice((session.user as any).balance || 0)}</div>
                </div>
              </Space>
            </Dropdown>
          ) : (
            <Link href="/dang-nhap">
              <Button type="primary" icon={<LoginOutlined />} style={{ borderRadius: 20, fontWeight: 600 }}>
                Đăng Nhập
              </Button>
            </Link>
          )}

          {/* Mobile Menu Button */}
          <Button
            type="text"
            icon={<MenuOutlined />}
            onClick={() => setMobileOpen(true)}
            className="show-mobile"
            style={{ display: 'none' }}
          />
        </Space>
      </AntHeader>

      {/* Mobile Drawer */}
      <Drawer
        title={
          <Space>
            <img src="/logo_game.png" alt="Logo" style={{ height: 32, objectFit: 'contain' }} />
          </Space>
        }
        placement="left"
        onClose={() => setMobileOpen(false)}
        open={mobileOpen}
        size="default"
        styles={{ body: { background: 'var(--bg-header)' }, header: { background: 'var(--bg-header)', borderBottom: '1px solid var(--border-color)' } }}
      >
        <Menu
          mode="inline"
          style={{ background: 'var(--bg-header)', borderRight: 'none' }}
          items={NAV_ITEMS.map(item => ({
            key: item.href,
            icon: item.icon ? iconMap[item.icon] : undefined,
            label: <Link href={item.href} onClick={() => setMobileOpen(false)}>{item.label}</Link>,
            children: item.children?.map(child => ({
              key: child.href,
              label: <Link href={child.href} onClick={() => setMobileOpen(false)}>{child.label}</Link>,
            })),
          }))}
        />
        <div style={{ padding: '20px 16px', borderTop: '1px solid var(--border-color)', marginTop: 16 }}>
          {session ? (
            <Button danger block icon={<LoginOutlined />} size="large" onClick={() => signOut()}
              style={{ borderRadius: 12, height: 44, fontWeight: 600 }}>
              Đăng Xuất
            </Button>
          ) : (
            <Link href="/dang-nhap" onClick={() => setMobileOpen(false)}>
              <Button type="primary" block icon={<LoginOutlined />} size="large"
                style={{ background: 'var(--primary)', borderColor: 'var(--primary)', borderRadius: 12, height: 44, fontWeight: 600 }}>
                Đăng Nhập / Đăng Ký
              </Button>
            </Link>
          )}
        </div>
      </Drawer>

      <style jsx global>{`
        @media (max-width: 768px) {
          .hidden-mobile { display: none !important; }
          .show-mobile { display: inline-flex !important; }
        }
        @media (min-width: 769px) {
          .show-mobile { display: none !important; }
        }
        .ant-menu-horizontal > .ant-menu-item::after,
        .ant-menu-horizontal > .ant-menu-submenu::after {
          border-bottom: none !important;
        }
        .ant-menu-horizontal > .ant-menu-item:hover {
          color: var(--primary) !important;
        }
      `}</style>
    </>
  );
}
