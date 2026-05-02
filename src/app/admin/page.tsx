'use client';

import React, { useEffect, useState } from 'react';
import { Row, Col, Card, Statistic, Typography, Table } from 'antd';
import { UserOutlined, ShoppingCartOutlined, DollarOutlined, AppstoreOutlined } from '@ant-design/icons';
import { formatPrice } from '@/lib/constants';

const { Title } = Typography;

export default function AdminDashboardPage() {
  const [stats, setStats] = useState({ users: 0, accounts: 0, categories: 0, revenue: 0 });

  useEffect(() => {
    // In a real app, fetch these from /api/admin/stats
    setStats({ users: 15, accounts: 120, categories: 8, revenue: 2500000 });
  }, []);

  return (
    <div>
      <Title level={3} style={{ marginBottom: 24 }}>Tổng quan</Title>
      <Row gutter={[16, 16]}>
        <Col xs={24} sm={12} lg={6}>
          <Card style={{ borderRadius: 12, border: '1px solid #f0f0f0' }}>
            <Statistic title="Tổng thành viên" value={stats.users} prefix={<UserOutlined style={{ color: '#3B82F6' }} />} />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card style={{ borderRadius: 12, border: '1px solid #f0f0f0' }}>
            <Statistic title="Danh mục" value={stats.categories} prefix={<AppstoreOutlined style={{ color: '#A855F7' }} />} />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card style={{ borderRadius: 12, border: '1px solid #f0f0f0' }}>
            <Statistic title="Tài khoản Game" value={stats.accounts} prefix={<ShoppingCartOutlined style={{ color: 'var(--accent-orange)' }} />} />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card style={{ borderRadius: 12, border: '1px solid #f0f0f0' }}>
            <Statistic title="Doanh thu" value={stats.revenue} prefix={<DollarOutlined style={{ color: '#22C55E' }} />} formatter={v => formatPrice(v as number)} />
          </Card>
        </Col>
      </Row>

      <div style={{ marginTop: 32 }}>
        <Title level={4}>Giao dịch gần đây</Title>
        <Table
          dataSource={[]} // Mock data or fetch real
          columns={[
            { title: 'Người dùng', dataIndex: 'user', key: 'user' },
            { title: 'Loại GD', dataIndex: 'type', key: 'type' },
            { title: 'Số tiền', dataIndex: 'amount', key: 'amount' },
            { title: 'Thời gian', dataIndex: 'time', key: 'time' },
          ]}
          pagination={false}
          style={{ border: '1px solid #f0f0f0', borderRadius: 8 }}
        />
      </div>
    </div>
  );
}
