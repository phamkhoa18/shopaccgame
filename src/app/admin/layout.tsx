'use client';

import React, { useState } from 'react';
import { Layout, Menu, Button, Typography, Dropdown, Space, Avatar } from 'antd';
import {
  DashboardOutlined,
  AppstoreOutlined,
  UserOutlined,
  ShoppingCartOutlined,
  MenuUnfoldOutlined,
  MenuFoldOutlined,
  LogoutOutlined,
  HomeOutlined,
} from '@ant-design/icons';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useSession, signOut } from 'next-auth/react';
import { useRouter } from 'next/navigation';

const { Header, Sider, Content } = Layout;
const { Title } = Typography;

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const [collapsed, setCollapsed] = useState(false);
  const pathname = usePathname();
  const { data: session, status } = useSession();
  const router = useRouter();

  if (status === 'loading') {
    return <div style={{ height: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>Đang tải...</div>;
  }

  if (!session || (session.user as any).role !== 'admin') {
    return (
      <div style={{ height: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
        <Title level={3}>Bạn không có quyền truy cập trang này</Title>
        <Button type="primary" onClick={() => router.push('/')}>Về trang chủ</Button>
      </div>
    );
  }

  const menuItems = [
    { key: '/admin', icon: <DashboardOutlined />, label: <Link href="/admin">Tổng quan</Link> },
    { key: '/admin/categories', icon: <AppstoreOutlined />, label: <Link href="/admin/categories">Danh mục Game</Link> },
    { key: '/admin/accounts', icon: <ShoppingCartOutlined />, label: <Link href="/admin/accounts">Tài khoản Game</Link> },
    { key: '/admin/users', icon: <UserOutlined />, label: <Link href="/admin/users">Người dùng</Link> },
  ];

  return (
    <Layout style={{ minHeight: '100vh' }}>
      <Sider trigger={null} collapsible collapsed={collapsed} theme="dark" width={260}>
        <div style={{ height: 64, margin: 16, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          {collapsed ? (
            <img src="/logo_game.png" alt="Logo" style={{ height: 32, objectFit: 'contain' }} />
          ) : (
            <Space>
              <img src="/logo_game.png" alt="Logo" style={{ height: 32, objectFit: 'contain' }} />
              <span style={{ color: '#fff', fontWeight: 800, fontSize: 16 }}>ADMIN</span>
            </Space>
          )}
        </div>
        <Menu
          theme="dark"
          mode="inline"
          selectedKeys={[pathname]}
          items={menuItems}
        />
      </Sider>
      <Layout>
        <Header style={{ padding: '0 24px', background: '#fff', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #f0f0f0' }}>
          <Space>
            <Button
              type="text"
              icon={collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
              onClick={() => setCollapsed(!collapsed)}
              style={{ fontSize: '16px', width: 64, height: 64, marginLeft: -24 }}
            />
            <Link href="/">
              <Button icon={<HomeOutlined />} type="dashed">Xem Website</Button>
            </Link>
          </Space>
          <Dropdown
            menu={{
              items: [
                { key: 'logout', label: 'Đăng xuất', icon: <LogoutOutlined />, onClick: () => signOut() },
              ],
            }}
          >
            <Space style={{ cursor: 'pointer' }}>
              <Avatar src={session.user.image}>{session.user.name?.[0]}</Avatar>
              <span style={{ fontWeight: 600 }}>{session.user.name}</span>
            </Space>
          </Dropdown>
        </Header>
        <Content style={{ margin: '24px', padding: 24, minHeight: 280, background: '#fff', borderRadius: 12 }}>
          {children}
        </Content>
      </Layout>
    </Layout>
  );
}
