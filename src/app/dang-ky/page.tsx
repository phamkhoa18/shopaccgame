'use client';

import React from 'react';
import { Card, Form, Input, Button, Checkbox, Divider, Typography, Space } from 'antd';
import { UserOutlined, LockOutlined, MailOutlined, GoogleOutlined, FacebookOutlined } from '@ant-design/icons';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { SHOP_NAME } from '@/lib/constants';

const { Title, Text } = Typography;

export default function RegisterPage() {
  const router = useRouter();
  const [loading, setLoading] = React.useState(false);

  const onFinish = async (values: any) => {
    if (values.password !== values.confirmPassword) {
      alert('Mật khẩu xác nhận không khớp');
      return;
    }

    setLoading(true);
    try {
      const res = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          username: values.username,
          email: values.email,
          password: values.password,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        alert(data.message || 'Đăng ký thất bại');
      } else {
        alert('Đăng ký thành công! Hãy đăng nhập.');
        router.push('/dang-nhap');
      }
    } catch (error) {
      alert('Lỗi hệ thống');
    }
    setLoading(false);
  };

  return (
    <div style={{ minHeight: '100vh', background: 'linear-gradient(135deg, #0F172A 0%, #1E293B 50%, #334155 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 16 }}>
      <motion.div initial={{ opacity: 0, y: 30, scale: 0.95 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ duration: 0.5 }}>
        <Card style={{ width: 420, borderRadius: 24, boxShadow: '0 25px 50px rgba(0,0,0,0.3)', border: 'none' }}>
          <div style={{ textAlign: 'center', marginBottom: 24 }}>
            <motion.div whileHover={{ scale: 1.05 }} style={{ height: 56, marginBottom: 12, display: 'flex', justifyContent: 'center' }}>
              <img src="/logo_game.png" alt="Logo" style={{ height: '100%', objectFit: 'contain' }} />
            </motion.div>
            <Title level={3} style={{ margin: '0 0 4px', fontWeight: 800 }}>Đăng Ký Tài Khoản</Title>
            <Text type="secondary">Tạo tài khoản tại {SHOP_NAME}</Text>
          </div>
          <Form layout="vertical" size="large" onFinish={onFinish}>
            <Form.Item name="username" rules={[{ required: true, message: 'Vui lòng nhập tên' }]}>
              <Input prefix={<UserOutlined />} placeholder="Tên hiển thị" style={{ borderRadius: 12, height: 48 }} />
            </Form.Item>
            <Form.Item name="email" rules={[{ required: true, type: 'email', message: 'Email không hợp lệ' }]}>
              <Input prefix={<MailOutlined />} placeholder="Email" style={{ borderRadius: 12, height: 48 }} />
            </Form.Item>
            <Form.Item name="password" rules={[{ required: true, min: 6, message: 'Mật khẩu ít nhất 6 ký tự' }]}>
              <Input.Password prefix={<LockOutlined />} placeholder="Mật khẩu" style={{ borderRadius: 12, height: 48 }} />
            </Form.Item>
            <Form.Item name="confirmPassword" rules={[{ required: true, message: 'Xác nhận mật khẩu' }]}>
              <Input.Password prefix={<LockOutlined />} placeholder="Xác nhận mật khẩu" style={{ borderRadius: 12, height: 48 }} />
            </Form.Item>
            <Form.Item name="agree" valuePropName="checked">
              <Checkbox><Text style={{ fontSize: 13 }}>Tôi đồng ý với <a style={{ color: 'var(--primary)' }}>điều khoản sử dụng</a></Text></Checkbox>
            </Form.Item>
            <Button type="primary" htmlType="submit" block style={{ height: 50, borderRadius: 14, fontWeight: 800, fontSize: 15, background: 'linear-gradient(135deg, var(--primary), var(--primary-hover))', border: 'none', boxShadow: '0 6px 20px var(--accent-glow)' }}>
              ĐĂNG KÝ
            </Button>
          </Form>
          <Divider style={{ margin: '20px 0', color: '#94A3B8', fontSize: 12 }}>Hoặc đăng ký với</Divider>
          <Space style={{ width: '100%', justifyContent: 'center' }} size={12}>
            <Button icon={<GoogleOutlined />} size="large" style={{ borderRadius: 12, height: 44, width: 140, fontWeight: 600 }}>Google</Button>
            <Button icon={<FacebookOutlined />} size="large" style={{ borderRadius: 12, height: 44, width: 140, fontWeight: 600, background: '#1877F2', color: '#fff', border: 'none' }}>Facebook</Button>
          </Space>
          <div style={{ textAlign: 'center', marginTop: 20 }}>
            <Text type="secondary">Đã có tài khoản? </Text>
            <Link href="/dang-nhap" style={{ color: 'var(--primary)', fontWeight: 700 }}>Đăng nhập</Link>
          </div>
        </Card>
      </motion.div>
    </div>
  );
}
