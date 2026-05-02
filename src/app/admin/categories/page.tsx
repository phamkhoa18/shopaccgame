'use client';

import React, { useState, useEffect } from 'react';
import { Table, Button, Space, Typography, Modal, Form, Input, Switch, message, Image } from 'antd';
import { PlusOutlined, EditOutlined, DeleteOutlined } from '@ant-design/icons';

const { Title } = Typography;

export default function AdminCategories() {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [form] = Form.useForm();

  const fetchCategories = async () => {
    setLoading(true);
    const res = await fetch('/api/categories');
    const data = await res.json();
    setCategories(data);
    setLoading(false);
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  const handleAdd = async (values: any) => {
    const res = await fetch('/api/categories', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(values),
    });
    if (res.ok) {
      message.success('Thêm danh mục thành công');
      setModalOpen(false);
      form.resetFields();
      fetchCategories();
    } else {
      message.error('Có lỗi xảy ra');
    }
  };

  const columns = [
    { title: 'Tên danh mục', dataIndex: 'name', key: 'name', render: (text: string, record: any) => (
      <Space>
        <Image src={record.image} width={40} height={40} style={{ borderRadius: 8, objectFit: 'cover' }} />
        <span style={{ fontWeight: 600 }}>{text}</span>
      </Space>
    )},
    { title: 'Slug', dataIndex: 'slug', key: 'slug' },
    { title: 'Trạng thái', dataIndex: 'isActive', key: 'isActive', render: (v: boolean) => <Switch checked={v} /> },
    { title: 'HOT', dataIndex: 'isHot', key: 'isHot', render: (v: boolean) => <Switch checked={v} /> },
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
        <Title level={3} style={{ margin: 0 }}>Quản lý Danh mục Game</Title>
        <Button type="primary" icon={<PlusOutlined />} onClick={() => setModalOpen(true)}>Thêm mới</Button>
      </div>

      <Table
        dataSource={categories}
        columns={columns}
        rowKey="_id"
        loading={loading}
      />

      <Modal
        title="Thêm danh mục mới"
        open={modalOpen}
        onCancel={() => setModalOpen(false)}
        onOk={() => form.submit()}
      >
        <Form form={form} layout="vertical" onFinish={handleAdd}>
          <Form.Item name="name" label="Tên danh mục" rules={[{ required: true }]}><Input /></Form.Item>
          <Form.Item name="slug" label="Đường dẫn (slug)" rules={[{ required: true }]}><Input /></Form.Item>
          <Form.Item name="image" label="URL Hình ảnh" rules={[{ required: true }]}><Input /></Form.Item>
          <Form.Item name="description" label="Mô tả"><Input.TextArea /></Form.Item>
          <Form.Item name="isActive" label="Hiển thị" valuePropName="checked" initialValue={true}><Switch /></Form.Item>
          <Form.Item name="isHot" label="Đánh dấu HOT" valuePropName="checked" initialValue={false}><Switch /></Form.Item>
        </Form>
      </Modal>
    </div>
  );
}
