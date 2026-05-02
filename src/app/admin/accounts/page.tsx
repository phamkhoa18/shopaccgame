'use client';

import React, { useState, useEffect } from 'react';
import { Table, Button, Space, Typography, Modal, Form, Input, InputNumber, Select, message, Tag } from 'antd';
import { PlusOutlined, EditOutlined, DeleteOutlined } from '@ant-design/icons';
import { formatPrice } from '@/lib/constants';

const { Title } = Typography;

export default function AdminAccounts() {
  const [accounts, setAccounts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [form] = Form.useForm();

  const fetchData = async () => {
    setLoading(true);
    const [accRes, catRes] = await Promise.all([
      fetch('/api/accounts'),
      fetch('/api/categories')
    ]);
    const accData = await accRes.json();
    const catData = await catRes.json();
    setAccounts(accData);
    setCategories(catData);
    setLoading(false);
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleAdd = async (values: any) => {
    // Transform arrays/maps
    const formattedValues = {
      ...values,
      images: values.images ? values.images.split(',').map((s: string) => s.trim()) : [],
      tags: values.tags ? values.tags.split(',').map((s: string) => ({ label: s.trim(), color: 'blue' })) : [],
      details: {}, // Simplification for MVP
    };

    const res = await fetch('/api/accounts', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(formattedValues),
    });

    if (res.ok) {
      message.success('Thêm tài khoản thành công');
      setModalOpen(false);
      form.resetFields();
      fetchData();
    } else {
      message.error('Có lỗi xảy ra');
    }
  };

  const columns = [
    { title: 'Mã Acc', dataIndex: 'msCode', key: 'msCode', render: (t: string) => <Tag color="blue">{t}</Tag> },
    { title: 'Danh mục', dataIndex: ['category', 'name'], key: 'category' },
    { title: 'Giá', dataIndex: 'price', key: 'price', render: (v: number) => <span style={{ color: 'var(--primary)', fontWeight: 600 }}>{formatPrice(v)}</span> },
    { title: 'Giá ATM', dataIndex: 'priceATM', key: 'priceATM', render: (v: number) => <span>{formatPrice(v)}</span> },
    { title: 'Trạng thái', dataIndex: 'status', key: 'status', render: (s: string) => {
      const colors: any = { available: 'green', sold: 'red', reserved: 'orange' };
      const labels: any = { available: 'Đang bán', sold: 'Đã bán', reserved: 'Đang giữ' };
      return <Tag color={colors[s]}>{labels[s]}</Tag>;
    }},
    { title: 'Thao tác', key: 'action', render: () => (
      <Space>
        <Button icon={<EditOutlined />} type="default" />
        <Button icon={<DeleteOutlined />} danger />
      </Space>
    )},
  ];

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 24 }}>
        <Title level={3} style={{ margin: 0 }}>Quản lý Tài khoản Game</Title>
        <Button type="primary" icon={<PlusOutlined />} onClick={() => setModalOpen(true)}>Thêm Acc</Button>
      </div>

      <Table
        dataSource={accounts}
        columns={columns}
        rowKey="_id"
        loading={loading}
      />

      <Modal
        title="Thêm tài khoản mới"
        open={modalOpen}
        onCancel={() => setModalOpen(false)}
        onOk={() => form.submit()}
        width={700}
      >
        <Form form={form} layout="vertical" onFinish={handleAdd}>
          <Space style={{ display: 'flex', marginBottom: 8 }} align="baseline">
            <Form.Item name="msCode" label="Mã số (MS)" rules={[{ required: true }]}><Input /></Form.Item>
            <Form.Item name="category" label="Danh mục" rules={[{ required: true }]}>
              <Select style={{ width: 200 }}>
                {categories.map((c: any) => <Select.Option key={c._id} value={c._id}>{c.name}</Select.Option>)}
              </Select>
            </Form.Item>
          </Space>
          <Space style={{ display: 'flex', marginBottom: 8 }} align="baseline">
            <Form.Item name="price" label="Giá bán (Thẻ cào)" rules={[{ required: true }]}><InputNumber style={{ width: 200 }} /></Form.Item>
            <Form.Item name="priceATM" label="Giá ATM/Momo" rules={[{ required: true }]}><InputNumber style={{ width: 200 }} /></Form.Item>
          </Space>
          <Form.Item name="images" label="Hình ảnh (các URL cách nhau dấu phẩy)" rules={[{ required: true }]}><Input.TextArea /></Form.Item>
          <Form.Item name="tags" label="Thẻ Tags (cách nhau dấu phẩy)"><Input placeholder="Trắng thông tin, VIP..." /></Form.Item>
          <Form.Item name="description" label="Mô tả"><Input.TextArea /></Form.Item>
          <Form.Item name="accountData" label="Thông tin đăng nhập (Tài khoản|Mật khẩu)" rules={[{ required: true }]}><Input /></Form.Item>
        </Form>
      </Modal>
    </div>
  );
}
