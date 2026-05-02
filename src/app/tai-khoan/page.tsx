'use client';

import React from 'react';
import { Layout, Card, Avatar, Button, Form, Input, Breadcrumb, Typography, Row, Col, Space, Statistic, Divider, Upload } from 'antd';
import { HomeOutlined, UserOutlined, WalletOutlined, EditOutlined, LockOutlined, CameraOutlined, MailOutlined, PhoneOutlined } from '@ant-design/icons';
import { motion } from 'framer-motion';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import FloatingWidgets from '@/components/layout/FloatingWidgets';
import { formatPrice } from '@/lib/constants';

const { Content } = Layout;
const { Title, Text } = Typography;

export default function AccountPage() {
  return (
    <Layout style={{ minHeight: '100vh', background: 'var(--bg-main)' }}>
      <Header />
      <Content style={{ maxWidth: 1000, margin: '0 auto', padding: '24px 16px', width: '100%' }}>
        <Breadcrumb style={{ marginBottom: 20 }} items={[{ title: <a href="/"><HomeOutlined /> Trang chủ</a> }, { title: <><UserOutlined /> Tài khoản</> }]} />
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <Title level={2} style={{ fontWeight: 800, color: '#1E293B', marginBottom: 24 }}>
            <UserOutlined style={{ color: 'var(--primary)', marginRight: 10 }} /> Tài Khoản Của Tôi
          </Title>
        </motion.div>
        <Row gutter={[24, 24]}>
          <Col xs={24} md={8}>
            <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1 }}>
              <Card style={{ borderRadius: 16, textAlign: 'center', border: '1px solid #f0f0f0' }}>
                <div style={{ position: 'relative', display: 'inline-block', marginBottom: 16 }}>
                  <Avatar size={100} style={{ background: 'linear-gradient(135deg, var(--primary), var(--accent-orange))', fontSize: 40, fontWeight: 800 }}>K</Avatar>
                  <Button shape="circle" size="small" icon={<CameraOutlined />} style={{ position: 'absolute', bottom: 0, right: 0, background: 'var(--primary)', color: '#fff', border: 'none' }} />
                </div>
                <Title level={4} style={{ margin: '0 0 4px' }}>Khách</Title>
                <Text type="secondary">khach@email.com</Text>
                <Divider />
                <Row gutter={16}>
                  <Col span={12}><Statistic title="Số dư" value={0} suffix="đ" valueStyle={{ fontSize: 16, fontWeight: 800, color: 'var(--primary)' }} /></Col>
                  <Col span={12}><Statistic title="Đã mua" value={4} suffix="acc" valueStyle={{ fontSize: 16, fontWeight: 800, color: '#3B82F6' }} /></Col>
                </Row>
                <Button type="primary" icon={<WalletOutlined />} block style={{ marginTop: 16, borderRadius: 10, height: 42, fontWeight: 700, background: 'linear-gradient(135deg, var(--primary), var(--primary-hover))', border: 'none' }} href="/nap-tien">
                  Nạp Tiền
                </Button>
              </Card>
            </motion.div>
          </Col>
          <Col xs={24} md={16}>
            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 }}>
              <Card title={<span style={{ fontWeight: 700 }}><EditOutlined /> Thông tin cá nhân</span>} style={{ borderRadius: 16, border: '1px solid #f0f0f0', marginBottom: 20 }}>
                <Form layout="vertical">
                  <Row gutter={16}>
                    <Col xs={24} md={12}><Form.Item label="Tên hiển thị"><Input prefix={<UserOutlined />} defaultValue="Khách" style={{ borderRadius: 10, height: 42 }} /></Form.Item></Col>
                    <Col xs={24} md={12}><Form.Item label="Email"><Input prefix={<MailOutlined />} defaultValue="khach@email.com" style={{ borderRadius: 10, height: 42 }} /></Form.Item></Col>
                    <Col xs={24} md={12}><Form.Item label="Số điện thoại"><Input prefix={<PhoneOutlined />} placeholder="0xxx xxx xxx" style={{ borderRadius: 10, height: 42 }} /></Form.Item></Col>
                  </Row>
                  <Button type="primary" style={{ borderRadius: 10, height: 42, fontWeight: 700, background: 'linear-gradient(135deg, var(--primary), var(--primary-hover))', border: 'none' }}>Lưu thay đổi</Button>
                </Form>
              </Card>
              <Card title={<span style={{ fontWeight: 700 }}><LockOutlined /> Đổi mật khẩu</span>} style={{ borderRadius: 16, border: '1px solid #f0f0f0' }}>
                <Form layout="vertical">
                  <Form.Item label="Mật khẩu hiện tại"><Input.Password style={{ borderRadius: 10, height: 42 }} /></Form.Item>
                  <Row gutter={16}>
                    <Col xs={24} md={12}><Form.Item label="Mật khẩu mới"><Input.Password style={{ borderRadius: 10, height: 42 }} /></Form.Item></Col>
                    <Col xs={24} md={12}><Form.Item label="Xác nhận mật khẩu"><Input.Password style={{ borderRadius: 10, height: 42 }} /></Form.Item></Col>
                  </Row>
                  <Button type="primary" style={{ borderRadius: 10, height: 42, fontWeight: 700, background: 'linear-gradient(135deg, var(--primary), var(--primary-hover))', border: 'none' }}>Đổi mật khẩu</Button>
                </Form>
              </Card>
            </motion.div>
          </Col>
        </Row>
      </Content>
      <Footer />
      <FloatingWidgets />
    </Layout>
  );
}
