'use client';

import React from 'react';
import { Layout, Card, Breadcrumb, Typography, Tag, Space, Divider, Row, Col } from 'antd';
import { HomeOutlined, ReadOutlined, ClockCircleOutlined, EyeOutlined, FireOutlined } from '@ant-design/icons';
import { motion } from 'framer-motion';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import FloatingWidgets from '@/components/layout/FloatingWidgets';

const { Content } = Layout;
const { Title, Paragraph, Text } = Typography;

const articles = [
  { id: 1, title: 'Hướng dẫn mua acc game an toàn tại ShopAccVN', date: '02/05/2026', views: 1250, category: 'Hướng dẫn', image: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?w=400&h=250&fit=crop', excerpt: 'Bài viết hướng dẫn chi tiết cách mua acc game an toàn, đảm bảo quyền lợi cho người mua.' },
  { id: 2, title: 'Top 5 tướng Liên Quân mạnh nhất meta hiện tại', date: '01/05/2026', views: 3420, category: 'Tin tức', isHot: true, image: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?w=400&h=250&fit=crop', excerpt: 'Cập nhật meta mới nhất, những vị tướng đang thống trị rank cao.' },
  { id: 3, title: 'Flash Sale tháng 5 - Giảm đến 50% tất cả acc', date: '30/04/2026', views: 5100, category: 'Khuyến mãi', isHot: true, image: 'https://images.unsplash.com/photo-1493711662062-fa541adb3fc8?w=400&h=250&fit=crop', excerpt: 'Chương trình khuyến mãi đặc biệt nhân dịp tháng 5, giảm giá sốc toàn bộ acc.' },
  { id: 4, title: 'Genshin Impact 5.0 update - Những thay đổi quan trọng', date: '28/04/2026', views: 2800, category: 'Tin tức', image: 'https://images.unsplash.com/photo-1618336753974-aae8e04506aa?w=400&h=250&fit=crop', excerpt: 'Tổng hợp những thay đổi quan trọng trong bản cập nhật Genshin Impact 5.0.' },
  { id: 5, title: 'Cách nạp tiền nhanh nhất vào ShopAccVN', date: '25/04/2026', views: 890, category: 'Hướng dẫn', image: 'https://images.unsplash.com/photo-1560419015-7c427e8ae5ba?w=400&h=250&fit=crop', excerpt: 'Hướng dẫn các phương thức nạp tiền phổ biến.' },
  { id: 6, title: 'Valorant Episode 10 - Rank mới và hệ thống phần thưởng', date: '22/04/2026', views: 1560, category: 'Tin tức', image: 'https://images.unsplash.com/photo-1589241062272-c0a000072dfa?w=400&h=250&fit=crop', excerpt: 'Chi tiết hệ thống rank mới và phần thưởng đặc biệt.' },
];

const catColor: Record<string, string> = { 'Hướng dẫn': 'blue', 'Tin tức': 'green', 'Khuyến mãi': 'red' };

export default function NewsPage() {
  return (
    <Layout style={{ minHeight: '100vh', background: 'var(--bg-main)' }}>
      <Header />
      <Content style={{ maxWidth: 1200, margin: '0 auto', padding: '24px 16px', width: '100%' }}>
        <Breadcrumb style={{ marginBottom: 20 }} items={[{ title: <a href="/"><HomeOutlined /> Trang chủ</a> }, { title: <><ReadOutlined /> Tin tức</> }]} />
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <Title level={2} style={{ fontWeight: 800, marginBottom: 24 }}><ReadOutlined style={{ color: 'var(--primary)', marginRight: 10 }} /> Tin Tức & Hướng Dẫn</Title>
        </motion.div>
        <Row gutter={[20, 20]}>
          {articles.map((art, i) => (
            <Col xs={24} sm={12} md={8} key={art.id}>
              <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }}>
                <Card hoverable className="card-hover" style={{ borderRadius: 16, overflow: 'hidden', border: '1px solid #f0f0f0', height: '100%' }}
                  cover={<div className="img-zoom" style={{ height: 180, position: 'relative' }}><img src={art.image} alt={art.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />{art.isHot && <Tag color="red" style={{ position: 'absolute', top: 10, left: 10, borderRadius: 6, fontWeight: 700 }}><FireOutlined /> HOT</Tag>}</div>}>
                  <Tag color={catColor[art.category]} style={{ borderRadius: 6, fontWeight: 600, marginBottom: 8 }}>{art.category}</Tag>
                  <Title level={5} style={{ marginBottom: 8, fontSize: 14, lineHeight: 1.5 }}>{art.title}</Title>
                  <Paragraph type="secondary" style={{ fontSize: 12, marginBottom: 12 }} ellipsis={{ rows: 2 }}>{art.excerpt}</Paragraph>
                  <Space split={<Divider type="vertical" />} style={{ fontSize: 11, color: '#94A3B8' }}>
                    <span><ClockCircleOutlined /> {art.date}</span>
                    <span><EyeOutlined /> {art.views}</span>
                  </Space>
                </Card>
              </motion.div>
            </Col>
          ))}
        </Row>
      </Content>
      <Footer />
      <FloatingWidgets />
    </Layout>
  );
}
