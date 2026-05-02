'use client';

import React from 'react';
import { Layout, Card, Table, Tag, Breadcrumb, Typography, Space, Button, Input } from 'antd';
import { HomeOutlined, HistoryOutlined, EyeOutlined, SearchOutlined, ShoppingOutlined } from '@ant-design/icons';
import { motion } from 'framer-motion';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import FloatingWidgets from '@/components/layout/FloatingWidgets';
import { formatPrice } from '@/lib/constants';

const { Content } = Layout;
const { Title } = Typography;

const mockOrders = [
  { id: 'ORD001', date: '02/05/2026', msCode: '17631164', category: 'Liên Quân', price: 9900, status: 'completed' },
  { id: 'ORD002', date: '01/05/2026', msCode: '57637095', category: 'Free Fire', price: 19900, status: 'completed' },
  { id: 'ORD003', date: '30/04/2026', msCode: '74695492', category: 'Genshin', price: 49900, status: 'pending' },
  { id: 'ORD004', date: '28/04/2026', msCode: '91713835', category: 'Valorant', price: 29900, status: 'failed' },
];

const statusMap: Record<string, { color: string; text: string }> = {
  completed: { color: 'green', text: 'Thành công' },
  pending: { color: 'orange', text: 'Đang xử lý' },
  failed: { color: 'red', text: 'Thất bại' },
};

const columns = [
  { title: 'Mã đơn', dataIndex: 'id', key: 'id', render: (v: string) => <span style={{ fontWeight: 700, color: '#3B82F6' }}>{v}</span> },
  { title: 'Ngày', dataIndex: 'date', key: 'date' },
  { title: 'Mã Acc', dataIndex: 'msCode', key: 'msCode', render: (v: string) => <Tag style={{ background: 'linear-gradient(135deg, #EC4899, var(--primary))', color: '#fff', border: 'none', fontWeight: 700, borderRadius: 6 }}>MS: {v}</Tag> },
  { title: 'Game', dataIndex: 'category', key: 'category', render: (v: string) => <Tag color="blue" style={{ borderRadius: 6, fontWeight: 600 }}>{v}</Tag> },
  { title: 'Giá', dataIndex: 'price', key: 'price', render: (v: number) => <span style={{ color: 'var(--primary)', fontWeight: 700 }}>{formatPrice(v)}</span> },
  { title: 'Trạng thái', dataIndex: 'status', key: 'status', render: (s: string) => <Tag color={statusMap[s]?.color} style={{ borderRadius: 6, fontWeight: 600 }}>{statusMap[s]?.text}</Tag> },
  { title: '', key: 'action', render: (_: unknown, r: typeof mockOrders[0]) => <Button type="link" icon={<EyeOutlined />} disabled={r.status !== 'completed'}>{r.status === 'completed' ? 'Xem' : '---'}</Button> },
];

export default function HistoryPage() {
  return (
    <Layout style={{ minHeight: '100vh', background: 'var(--bg-main)' }}>
      <Header />
      <Content style={{ maxWidth: 1200, margin: '0 auto', padding: '24px 16px', width: '100%' }}>
        <Breadcrumb style={{ marginBottom: 20 }} items={[{ title: <a href="/"><HomeOutlined /> Trang chủ</a> }, { title: <><HistoryOutlined /> Lịch sử mua</> }]} />
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <Title level={2} style={{ fontWeight: 800, color: '#1E293B', marginBottom: 24 }}>
            <HistoryOutlined style={{ color: 'var(--primary)', marginRight: 10 }} /> Lịch Sử Mua Nick
          </Title>
        </motion.div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 16, marginBottom: 24 }}>
          {[{ label: 'Tổng đơn', value: '4', color: '#3B82F6', icon: <ShoppingOutlined /> }, { label: 'Thành công', value: '2', color: '#22C55E', icon: <EyeOutlined /> }, { label: 'Tổng chi', value: formatPrice(109600), color: 'var(--primary)', icon: <HistoryOutlined /> }].map((s, i) => (
            <Card key={i} style={{ borderRadius: 14, border: '1px solid #f0f0f0' }}>
              <Space><div style={{ width: 42, height: 42, borderRadius: 12, background: `${s.color}15`, color: s.color, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18 }}>{s.icon}</div><div><div style={{ fontSize: 12, color: '#94A3B8' }}>{s.label}</div><div style={{ fontSize: 18, fontWeight: 800 }}>{s.value}</div></div></Space>
            </Card>
          ))}
        </div>
        <Card style={{ borderRadius: 16, border: '1px solid #f0f0f0' }}>
          <Input placeholder="Tìm theo mã đơn..." prefix={<SearchOutlined />} style={{ width: 300, borderRadius: 10, height: 40, marginBottom: 16 }} allowClear />
          <Table columns={columns} dataSource={mockOrders} rowKey="id" pagination={{ pageSize: 10 }} scroll={{ x: 700 }} />
        </Card>
      </Content>
      <Footer />
      <FloatingWidgets />
    </Layout>
  );
}
