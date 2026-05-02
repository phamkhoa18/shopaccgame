'use client';

import React, { useState, useEffect } from 'react';
import { Table, Button, Space, Typography, Tag, Avatar } from 'antd';
import { EditOutlined, DeleteOutlined, LockOutlined, UnlockOutlined } from '@ant-design/icons';
import { formatPrice } from '@/lib/constants';

const { Title } = Typography;

export default function AdminUsers() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  // Thêm mock data trước vì chưa có API Get Users
  useEffect(() => {
    setLoading(true);
    setTimeout(() => {
      setUsers([
        { _id: '1', username: 'Admin', email: 'admin@shop.com', role: 'admin', balance: 9999999, createdAt: '2026-05-01' },
        { _id: '2', username: 'Khách', email: 'khach@shop.com', role: 'user', balance: 50000, createdAt: '2026-05-02' },
      ] as any);
      setLoading(false);
    }, 1000);
  }, []);

  const columns = [
    { title: 'Người dùng', dataIndex: 'username', key: 'username', render: (t: string) => (
      <Space>
        <Avatar>{t[0]}</Avatar>
        <span style={{ fontWeight: 600 }}>{t}</span>
      </Space>
    )},
    { title: 'Email', dataIndex: 'email', key: 'email' },
    { title: 'Quyền', dataIndex: 'role', key: 'role', render: (r: string) => (
      <Tag color={r === 'admin' ? 'red' : 'blue'}>{r.toUpperCase()}</Tag>
    )},
    { title: 'Số dư', dataIndex: 'balance', key: 'balance', render: (v: number) => <span style={{ color: '#22C55E', fontWeight: 600 }}>{formatPrice(v)}</span> },
    { title: 'Ngày tham gia', dataIndex: 'createdAt', key: 'createdAt', render: (v: string) => new Date(v).toLocaleDateString() },
    { title: 'Thao tác', key: 'action', render: () => (
      <Space>
        <Button icon={<EditOutlined />} type="default" />
        <Button icon={<LockOutlined />} danger />
      </Space>
    )},
  ];

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 24 }}>
        <Title level={3} style={{ margin: 0 }}>Quản lý Người dùng</Title>
      </div>

      <Table
        dataSource={users}
        columns={columns}
        rowKey="_id"
        loading={loading}
      />
    </div>
  );
}
