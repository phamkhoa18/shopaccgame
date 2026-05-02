'use client';

import React, { useState } from 'react';
import {
  Layout, Card, Row, Col, Button, InputNumber, Radio, Space, Typography,
  Table, Tag, Breadcrumb, Divider, QRCode, Statistic, Alert
} from 'antd';
import {
  HomeOutlined, WalletOutlined, CreditCardOutlined, BankOutlined,
  MobileOutlined, DollarOutlined, CheckCircleOutlined, CopyOutlined,
} from '@ant-design/icons';
import { motion } from 'framer-motion';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import FloatingWidgets from '@/components/layout/FloatingWidgets';
import { formatPrice } from '@/lib/constants';

const { Content } = Layout;
const { Title, Text, Paragraph } = Typography;

const presetAmounts = [20000, 50000, 100000, 200000, 500000, 1000000];

const mockTransactions = [
  { id: '1', date: '02/05/2026 18:30', method: 'ATM Banking', amount: 200000, status: 'completed', ref: 'TXN001' },
  { id: '2', date: '01/05/2026 10:15', method: 'Momo', amount: 100000, status: 'completed', ref: 'TXN002' },
  { id: '3', date: '30/04/2026 22:45', method: 'Thẻ cào', amount: 50000, status: 'pending', ref: 'TXN003' },
];

export default function DepositPage() {
  const [amount, setAmount] = useState<number>(100000);
  const [method, setMethod] = useState('atm');

  const columns = [
    { title: 'Thời gian', dataIndex: 'date', key: 'date' },
    { title: 'Phương thức', dataIndex: 'method', key: 'method' },
    {
      title: 'Số tiền',
      dataIndex: 'amount',
      key: 'amount',
      render: (v: number) => <span style={{ color: '#22C55E', fontWeight: 700 }}>+{formatPrice(v)}</span>,
    },
    {
      title: 'Trạng thái',
      dataIndex: 'status',
      key: 'status',
      render: (s: string) => (
        <Tag color={s === 'completed' ? 'green' : 'orange'} style={{ borderRadius: 6, fontWeight: 600 }}>
          {s === 'completed' ? 'Thành công' : 'Đang xử lý'}
        </Tag>
      ),
    },
    { title: 'Mã GD', dataIndex: 'ref', key: 'ref' },
  ];

  return (
    <Layout style={{ minHeight: '100vh', background: 'var(--bg-main)' }}>
      <Header />
      <Content style={{ maxWidth: 1200, margin: '0 auto', padding: '24px 16px', width: '100%' }}>
        <Breadcrumb
          style={{ marginBottom: 20 }}
          items={[
            { title: <a href="/"><HomeOutlined /> Trang chủ</a> },
            { title: <><WalletOutlined /> Nạp tiền</> },
          ]}
        />

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <Title level={2} style={{ fontWeight: 800, color: '#1E293B', marginBottom: 24 }}>
            <WalletOutlined style={{ color: 'var(--primary)', marginRight: 10 }} />
            Nạp Tiền
          </Title>
        </motion.div>

        <Row gutter={[24, 24]}>
          {/* Deposit Form */}
          <Col xs={24} md={14}>
            <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1 }}>
              <Card
                style={{ borderRadius: 16, border: '1px solid #f0f0f0', boxShadow: '0 1px 3px rgba(0,0,0,0.06)' }}
                title={<span style={{ fontWeight: 700 }}>💰 Chọn số tiền nạp</span>}
              >
                {/* Preset amounts */}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 12, marginBottom: 20 }}>
                  {presetAmounts.map((preset) => (
                    <Button
                      key={preset}
                      type={amount === preset ? 'primary' : 'default'}
                      size="large"
                      onClick={() => setAmount(preset)}
                      style={{
                        height: 52,
                        borderRadius: 12,
                        fontWeight: 700,
                        fontSize: 14,
                        ...(amount === preset ? {
                          background: 'linear-gradient(135deg, var(--primary), var(--primary-hover))',
                          border: 'none',
                          boxShadow: '0 4px 12px rgba(239,68,68,0.3)',
                        } : {
                          borderColor: '#E2E8F0',
                        }),
                      }}
                    >
                      {formatPrice(preset)}
                    </Button>
                  ))}
                </div>

                {/* Custom Amount */}
                <div style={{ marginBottom: 24 }}>
                  <Text style={{ fontSize: 13, fontWeight: 600, color: '#64748B', marginBottom: 8, display: 'block' }}>
                    Hoặc nhập số tiền tùy ý:
                  </Text>
                  <InputNumber
                    value={amount}
                    onChange={(v) => setAmount(v || 0)}
                    min={10000}
                    max={10000000}
                    step={10000}
                    formatter={(v) => `${v}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',')}
                    parser={(v) => Number(v?.replace(/,/g, '') || 0)}
                    style={{ width: '100%', height: 48 }}
                    size="large"
                    addonAfter="đ"
                  />
                </div>

                <Divider />

                {/* Payment Method */}
                <div>
                  <Text style={{ fontSize: 13, fontWeight: 600, color: '#64748B', marginBottom: 12, display: 'block' }}>
                    Phương thức thanh toán:
                  </Text>
                  <Radio.Group value={method} onChange={(e) => setMethod(e.target.value)} style={{ width: '100%' }}>
                    <Space style={{ display: 'flex', flexDirection: 'column', width: '100%' }}>
                      {[
                        { value: 'atm', icon: <BankOutlined />, label: 'ATM / Internet Banking', desc: 'Chuyển khoản ngân hàng' },
                        { value: 'momo', icon: <MobileOutlined />, label: 'Ví Momo', desc: 'Thanh toán qua ví Momo' },
                        { value: 'card', icon: <CreditCardOutlined />, label: 'Thẻ cào điện thoại', desc: 'Viettel, Mobifone, Vinaphone' },
                      ].map((opt) => (
                        <Radio key={opt.value} value={opt.value} style={{
                          width: '100%',
                          padding: '12px 16px',
                          borderRadius: 12,
                          border: method === opt.value ? '2px solid var(--primary)' : '1px solid #E2E8F0',
                          background: method === opt.value ? '#FEE2E2' : '#fff',
                          transition: 'all 0.2s',
                        }}>
                          <Space>
                            <span style={{ fontSize: 18 }}>{opt.icon}</span>
                            <div>
                              <div style={{ fontWeight: 700, color: '#1E293B' }}>{opt.label}</div>
                              <div style={{ fontSize: 12, color: '#94A3B8' }}>{opt.desc}</div>
                            </div>
                          </Space>
                        </Radio>
                      ))}
                    </Space>
                  </Radio.Group>
                </div>

                <Button
                  type="primary"
                  size="large"
                  block
                  icon={<WalletOutlined />}
                  style={{
                    marginTop: 24,
                    height: 52,
                    borderRadius: 14,
                    fontWeight: 800,
                    fontSize: 15,
                    background: 'linear-gradient(135deg, var(--primary), var(--primary-hover))',
                    border: 'none',
                    boxShadow: '0 6px 20px var(--accent-glow)',
                  }}
                >
                  NẠP {formatPrice(amount)}
                </Button>
              </Card>
            </motion.div>
          </Col>

          {/* QR / Summary */}
          <Col xs={24} md={10}>
            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 }}>
              <Card
                style={{ borderRadius: 16, border: '1px solid #f0f0f0', boxShadow: '0 1px 3px rgba(0,0,0,0.06)', marginBottom: 20 }}
                title={<span style={{ fontWeight: 700 }}>📊 Thông tin tài khoản</span>}
              >
                <Row gutter={16}>
                  <Col span={12}>
                    <Statistic
                      title="Số dư hiện tại"
                      value={0}
                      suffix="đ"
                      valueStyle={{ color: 'var(--primary)', fontWeight: 800, fontSize: 20 }}
                    />
                  </Col>
                  <Col span={12}>
                    <Statistic
                      title="Tổng đã nạp"
                      value={350000}
                      suffix="đ"
                      valueStyle={{ color: '#22C55E', fontWeight: 800, fontSize: 20 }}
                    />
                  </Col>
                </Row>
              </Card>

              <Card
                style={{ borderRadius: 16, border: '1px solid #f0f0f0', boxShadow: '0 1px 3px rgba(0,0,0,0.06)' }}
                title={<span style={{ fontWeight: 700 }}>📱 Quét mã QR</span>}
              >
                <div style={{ textAlign: 'center' }}>
                  <QRCode
                    value={`SHOPACCVN-DEPOSIT-${amount}`}
                    size={200}
                    style={{ margin: '0 auto 16px' }}
                  />
                  <Alert
                    type="info"
                    message={`Nội dung CK: SHOPACCVN NAP ${amount}`}
                    style={{ borderRadius: 10, marginBottom: 12 }}
                    action={<Button size="small" icon={<CopyOutlined />}>Copy</Button>}
                  />
                  <Text type="secondary" style={{ fontSize: 12 }}>
                    Quét mã QR hoặc chuyển khoản theo thông tin trên
                  </Text>
                </div>
              </Card>
            </motion.div>
          </Col>
        </Row>

        {/* Transaction History */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
          <Card
            style={{ borderRadius: 16, marginTop: 24, border: '1px solid #f0f0f0', boxShadow: '0 1px 3px rgba(0,0,0,0.06)' }}
            title={<span style={{ fontWeight: 700 }}>📋 Lịch sử nạp tiền</span>}
          >
            <Table
              columns={columns}
              dataSource={mockTransactions}
              rowKey="id"
              pagination={false}
              scroll={{ x: 600 }}
            />
          </Card>
        </motion.div>
      </Content>
      <Footer />
      <FloatingWidgets />
    </Layout>
  );
}
