'use client';

import React from 'react';
import Link from 'next/link';
import { Layout, Row, Col, Space, Typography, Divider, Button } from 'antd';
import {
  FacebookOutlined,
  SendOutlined,
  PhoneOutlined,
  MailOutlined,
  EnvironmentOutlined,
  HeartFilled,
} from '@ant-design/icons';
import { motion } from 'framer-motion';
import { SHOP_NAME } from '@/lib/constants';

const { Footer: AntFooter } = Layout;
const { Title, Text, Paragraph } = Typography;

const quickLinks = [
  { label: 'Trang Chủ', href: '/' },
  { label: 'Liên Quân Mobile', href: '/danh-muc/lien-quan' },
  { label: 'Free Fire', href: '/danh-muc/free-fire' },
  { label: 'Genshin Impact', href: '/danh-muc/genshin-impact' },
  { label: 'PUBG Mobile', href: '/danh-muc/pubg-mobile' },
  { label: 'Valorant', href: '/danh-muc/valorant' },
];

const policies = [
  { label: 'Chính sách bảo hành', href: '#' },
  { label: 'Điều khoản sử dụng', href: '#' },
  { label: 'Chính sách hoàn tiền', href: '#' },
  { label: 'Hướng dẫn mua hàng', href: '#' },
  { label: 'Câu hỏi thường gặp', href: '#' },
];

export default function Footer() {
  return (
    <AntFooter
      style={{
        background: 'linear-gradient(180deg, #1E293B 0%, #0F172A 100%)',
        padding: '48px 24px 0',
        marginTop: 48,
      }}
    >
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <Row gutter={[48, 32]}>
          {/* Brand Column */}
          <Col xs={24} md={8}>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
            >
              <Space align="center" style={{ marginBottom: 16 }}>
                <img src="/logo_game.png" alt="Logo" style={{ height: 48, objectFit: 'contain' }} />
              </Space>
              <Paragraph style={{ color: '#94A3B8', fontSize: 13, lineHeight: 1.8, marginBottom: 20 }}>
                {SHOP_NAME} - Shop Acc Game Tự Động Đảm Bảo An Toàn Uy Tín.
                Hiện tại shop có nhiều loại acc game phổ biến nhất, cam kết uy tín, giá rẻ nhất thị trường.
              </Paragraph>

              <Title level={5} style={{ color: '#E2E8F0', fontSize: 14, marginBottom: 12 }}>
                LIÊN HỆ HỖ TRỢ
              </Title>
              <Space style={{ display: 'flex', flexDirection: 'column' }} size={8}>
                <Button
                  icon={<FacebookOutlined />}
                  style={{
                    background: '#1877F2',
                    color: '#fff',
                    border: 'none',
                    borderRadius: 8,
                    fontWeight: 600,
                  }}
                  href="https://facebook.com"
                  target="_blank"
                >
                  Facebook
                </Button>
                <Button
                  icon={<SendOutlined />}
                  style={{
                    background: '#0088CC',
                    color: '#fff',
                    border: 'none',
                    borderRadius: 8,
                    fontWeight: 600,
                  }}
                  href="https://t.me"
                  target="_blank"
                >
                  Telegram
                </Button>
                <Button
                  icon={<PhoneOutlined />}
                  style={{
                    background: '#334155',
                    color: '#fff',
                    border: '1px solid #475569',
                    borderRadius: 8,
                    fontWeight: 600,
                  }}
                >
                  0325412897 (SMS)
                </Button>
              </Space>
            </motion.div>
          </Col>

          {/* Quick Links */}
          <Col xs={12} md={8}>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              viewport={{ once: true }}
            >
              <Title level={5} style={{ color: '#E2E8F0', fontSize: 14, marginBottom: 16 }}>
                DANH MỤC GAME
              </Title>
              <Space style={{ display: 'flex', flexDirection: 'column' }} size={10}>
                {quickLinks.map((link) => (
                  <Link key={link.href} href={link.href}
                    style={{ color: '#94A3B8', fontSize: 13, textDecoration: 'none', transition: 'color 0.2s' }}>
                    {link.label}
                  </Link>
                ))}
              </Space>
            </motion.div>
          </Col>

          {/* Policies */}
          <Col xs={12} md={8}>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <Title level={5} style={{ color: '#E2E8F0', fontSize: 14, marginBottom: 16 }}>
                CHÍNH SÁCH
              </Title>
              <Space style={{ display: 'flex', flexDirection: 'column' }} size={10}>
                {policies.map((link) => (
                  <Link key={link.label} href={link.href}
                    style={{ color: '#94A3B8', fontSize: 13, textDecoration: 'none' }}>
                    {link.label}
                  </Link>
                ))}
              </Space>
            </motion.div>
          </Col>
        </Row>

        <Divider style={{ borderColor: '#334155', margin: '32px 0 16px' }} />

        <div style={{
          textAlign: 'center',
          paddingBottom: 24,
          color: '#64748B',
          fontSize: 12,
        }}>
          © {new Date().getFullYear()} {SHOP_NAME}. Made with <HeartFilled style={{ color: 'var(--primary)' }} /> All Rights Reserved.
        </div>
      </div>
    </AntFooter>
  );
}
