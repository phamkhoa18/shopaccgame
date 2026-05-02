'use client';

import React from 'react';
import { Layout, Card, Breadcrumb, Typography, Timeline, Tag, Space, Statistic, Row, Col } from 'antd';
import { HomeOutlined, DollarOutlined, ArrowUpOutlined, ArrowDownOutlined, WalletOutlined, ShoppingOutlined, UndoOutlined } from '@ant-design/icons';
import { motion } from 'framer-motion';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import FloatingWidgets from '@/components/layout/FloatingWidgets';
import { formatPrice } from '@/lib/constants';

const { Content } = Layout;
const { Title, Text } = Typography;

const transactions = [
  { type: 'purchase', desc: 'Mua acc Liên Quân #17631164', amount: -9900, balance: 190100, time: '02/05/2026 18:45', icon: <ShoppingOutlined /> },
  { type: 'deposit', desc: 'Nạp tiền qua ATM Banking', amount: 200000, balance: 200000, time: '02/05/2026 18:30', icon: <WalletOutlined /> },
  { type: 'purchase', desc: 'Mua acc Free Fire #57637095', amount: -19900, balance: 0, time: '01/05/2026 11:20', icon: <ShoppingOutlined /> },
  { type: 'deposit', desc: 'Nạp tiền qua Momo', amount: 100000, balance: 19900, time: '01/05/2026 10:15', icon: <WalletOutlined /> },
  { type: 'refund', desc: 'Hoàn tiền acc #44821956 (lỗi)', amount: 29900, balance: -80100, time: '29/04/2026 22:00', icon: <UndoOutlined /> },
];

const typeConfig: Record<string, { color: string; label: string; tagColor: string }> = {
  deposit: { color: '#22C55E', label: 'Nạp tiền', tagColor: 'green' },
  purchase: { color: 'var(--primary)', label: 'Mua hàng', tagColor: 'red' },
  refund: { color: '#3B82F6', label: 'Hoàn tiền', tagColor: 'blue' },
};

export default function TransactionFlowPage() {
  return (
    <Layout style={{ minHeight: '100vh', background: 'var(--bg-main)' }}>
      <Header />
      <Content style={{ maxWidth: 900, margin: '0 auto', padding: '24px 16px', width: '100%' }}>
        <Breadcrumb style={{ marginBottom: 20 }} items={[{ title: <a href="/"><HomeOutlined /> Trang chủ</a> }, { title: <><DollarOutlined /> Dòng tiền</> }]} />
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <Title level={2} style={{ fontWeight: 800, marginBottom: 24 }}><DollarOutlined style={{ color: 'var(--primary)', marginRight: 10 }} /> Dòng Tiền</Title>
        </motion.div>
        <Row gutter={[16, 16]} style={{ marginBottom: 24 }}>
          {[
            { title: 'Tổng nạp', value: 300000, color: '#22C55E', icon: <ArrowUpOutlined /> },
            { title: 'Tổng chi', value: 29800, color: 'var(--primary)', icon: <ArrowDownOutlined /> },
            { title: 'Hoàn tiền', value: 29900, color: '#3B82F6', icon: <UndoOutlined /> },
          ].map((s, i) => (
            <Col xs={24} sm={8} key={i}>
              <Card style={{ borderRadius: 14, border: '1px solid #f0f0f0' }}>
                <Statistic title={s.title} value={s.value} suffix="đ" prefix={s.icon} valueStyle={{ color: s.color, fontWeight: 800, fontSize: 18 }} />
              </Card>
            </Col>
          ))}
        </Row>
        <Card style={{ borderRadius: 16, border: '1px solid #f0f0f0' }} title={<span style={{ fontWeight: 700 }}>📈 Chi tiết giao dịch</span>}>
          <Timeline items={transactions.map((t, i) => {
            const cfg = typeConfig[t.type];
            return {
              color: cfg.color,
              dot: <div style={{ background: `${cfg.color}20`, color: cfg.color, width: 32, height: 32, borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 14 }}>{t.icon}</div>,
              children: (
                <motion.div key={i} initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.1 }}
                  style={{ background: '#F8FAFC', borderRadius: 12, padding: '12px 16px', marginBottom: 4 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', flexWrap: 'wrap', gap: 8 }}>
                    <div>
                      <Tag color={cfg.tagColor} style={{ borderRadius: 6, fontWeight: 600, marginBottom: 4 }}>{cfg.label}</Tag>
                      <div style={{ fontWeight: 600, color: '#1E293B', fontSize: 13 }}>{t.desc}</div>
                      <Text type="secondary" style={{ fontSize: 11 }}>{t.time}</Text>
                    </div>
                    <div style={{ textAlign: 'right' }}>
                      <div style={{ fontSize: 15, fontWeight: 800, color: t.amount > 0 ? '#22C55E' : 'var(--primary)' }}>
                        {t.amount > 0 ? '+' : ''}{formatPrice(t.amount)}
                      </div>
                      <div style={{ fontSize: 11, color: '#94A3B8' }}>Số dư: {formatPrice(t.balance)}</div>
                    </div>
                  </div>
                </motion.div>
              ),
            };
          })} />
        </Card>
      </Content>
      <Footer />
      <FloatingWidgets />
    </Layout>
  );
}
