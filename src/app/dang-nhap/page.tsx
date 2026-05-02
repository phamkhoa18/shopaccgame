'use client';

import React from 'react';
import { Card, Form, Input, Button, Checkbox, Divider, Typography, Space } from 'antd';
import { UserOutlined, LockOutlined, MailOutlined, GoogleOutlined, FacebookOutlined } from '@ant-design/icons';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { signIn } from 'next-auth/react';
import { SHOP_NAME } from '@/lib/constants';

const { Title, Text } = Typography;

export default function LoginPage() {
  const router = useRouter();
  const [loading, setLoading] = React.useState(false);

  const onFinish = async (values: any) => {
    setLoading(true);
    const res = await signIn('credentials', {
      email: values.email,
      password: values.password,
      redirect: false,
    });

    if (res?.error) {
      alert('Đăng nhập thất bại: ' + res.error);
    } else {
      router.push('/');
      router.refresh();
    }
    setLoading(false);
  };

  return (
    <div style={{ minHeight: '100vh', background: 'linear-gradient(135deg, #0F172A 0%, #1E293B 50%, #334155 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 16 }}>
      <motion.div initial={{ opacity: 0, y: 30, scale: 0.95 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ duration: 0.5 }}>
        <Card style={{ width: 420, borderRadius: 24, boxShadow: '0 25px 50px rgba(0,0,0,0.3)', border: 'none', overflow: 'hidden' }}>
          <div style={{ textAlign: 'center', marginBottom: 24 }}>
            <motion.div whileHover={{ scale: 1.05 }} style={{ height: 56, marginBottom: 12, display: 'flex', justifyContent: 'center' }}>
              <img src="/logo_game.png" alt="Logo" style={{ height: '100%', objectFit: 'contain' }} />
            </motion.div>
            <Title level={3} style={{ margin: '0 0 4px', fontWeight: 800 }}>Đăng Nhập</Title>
            <Text type="secondary">Chào mừng trở lại {SHOP_NAME}!</Text>
          </div>
          <Form layout="vertical" size="large" onFinish={onFinish}>
            <Form.Item name="email" rules={[{ required: true, message: 'Vui lòng nhập email' }]}>
              <Input prefix={<MailOutlined />} placeholder="Email" style={{ borderRadius: 12, height: 48 }} />
            </Form.Item>
            <Form.Item name="password" rules={[{ required: true, message: 'Vui lòng nhập mật khẩu' }]}>
              <Input.Password prefix={<LockOutlined />} placeholder="Mật khẩu" style={{ borderRadius: 12, height: 48 }} />
            </Form.Item>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 16 }}>
              <Checkbox>Ghi nhớ</Checkbox>
              <a style={{ color: 'var(--primary)', fontWeight: 600, fontSize: 13 }}>Quên mật khẩu?</a>
            </div>
            <Button type="primary" htmlType="submit" block style={{ height: 50, borderRadius: 14, fontWeight: 800, fontSize: 15, background: 'linear-gradient(135deg, var(--primary), var(--primary-hover))', border: 'none', boxShadow: '0 6px 20px var(--accent-glow)' }}>
              ĐĂNG NHẬP
            </Button>
          </Form>
          <Divider style={{ margin: '20px 0', color: '#94A3B8', fontSize: 12 }}>Hoặc đăng nhập với</Divider>
          <Space style={{ width: '100%', justifyContent: 'center' }} size={12}>
            <Button icon={<GoogleOutlined />} size="large" style={{ borderRadius: 12, height: 44, width: 140, fontWeight: 600 }}>Google</Button>
            <Button icon={<FacebookOutlined />} size="large" style={{ borderRadius: 12, height: 44, width: 140, fontWeight: 600, background: '#1877F2', color: '#fff', border: 'none' }}>Facebook</Button>
          </Space>
          <div style={{ textAlign: 'center', marginTop: 20 }}>
            <Text type="secondary">Chưa có tài khoản? </Text>
            <Link href="/dang-ky" style={{ color: 'var(--primary)', fontWeight: 700 }}>Đăng ký ngay</Link>
          </div>
        </Card>
      </motion.div>
    </div>
  );
}
