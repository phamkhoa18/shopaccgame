'use client';

import React, { useState } from 'react';
import { useParams } from 'next/navigation';
import {
  Layout, Breadcrumb, Button, Tag, Divider, InputNumber, Image, Space, Typography, Descriptions, Modal, message, Card
} from 'antd';
import {
  HomeOutlined, ShoppingCartOutlined, SafetyCertificateOutlined, CheckCircleOutlined,
  CreditCardOutlined, HeartOutlined, ShareAltOutlined, LeftOutlined, RightOutlined,
} from '@ant-design/icons';
import { motion } from 'framer-motion';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import FloatingWidgets from '@/components/layout/FloatingWidgets';
import AccountGrid from '@/components/account/AccountGrid';
import { MOCK_ACCOUNTS, formatPrice } from '@/lib/constants';

const { Content } = Layout;
const { Title, Text, Paragraph } = Typography;

const tagColorMap: Record<string, string> = {
  green: '#22C55E', orange: 'var(--accent-orange)', blue: '#3B82F6',
  purple: '#A855F7', red: 'var(--primary)', cyan: '#06B6D4', pink: '#EC4899',
};
const tagBgMap: Record<string, string> = {
  green: '#DCFCE7', orange: '#FFF7ED', blue: '#DBEAFE',
  purple: '#F3E8FF', red: '#FEE2E2', cyan: '#CFFAFE', pink: '#FCE7F3',
};

export default function ProductDetailPage() {
  const params = useParams();
  const id = params.id as string;
  const [messageApi, contextHolder] = message.useMessage();

  const account = MOCK_ACCOUNTS.find(a => a.id === id) || MOCK_ACCOUNTS[0];
  const relatedAccounts = MOCK_ACCOUNTS.filter(a => a.id !== account.id).slice(0, 4);

  const [selectedImage, setSelectedImage] = useState(0);
  const [buyModal, setBuyModal] = useState(false);

  const handleBuy = () => {
    setBuyModal(false);
    messageApi.success('Đặt hàng thành công! Vui lòng kiểm tra lịch sử mua hàng.');
  };

  return (
    <Layout style={{ minHeight: '100vh', background: 'var(--bg-main)' }}>
      {contextHolder}
      <Header />

      <Content style={{ maxWidth: 1200, margin: '0 auto', padding: '24px 16px', width: '100%' }}>
        {/* Breadcrumb */}
        <Breadcrumb
          style={{ marginBottom: 20 }}
          items={[
            { title: <a href="/"><HomeOutlined /> Trang chủ</a> },
            { title: <a href={`/danh-muc/lien-quan`}>{account.categoryName}</a> },
            { title: `MS: ${account.msCode}` },
          ]}
        />

        {/* Product Detail Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div style={{
            background: '#fff',
            borderRadius: 20,
            overflow: 'hidden',
            boxShadow: '0 1px 3px rgba(0,0,0,0.06)',
            border: '1px solid #f0f0f0',
          }}>
            <div style={{ display: 'flex', flexWrap: 'wrap' }}>
              {/* Image Gallery - Left */}
              <div style={{ flex: '1 1 400px', padding: 24 }}>
                {/* Main Image */}
                <div style={{
                  position: 'relative',
                  borderRadius: 16,
                  overflow: 'hidden',
                  marginBottom: 12,
                  background: '#F8FAFC',
                }}>
                  <Image
                    src={account.images[selectedImage]}
                    alt={`Account ${account.msCode}`}
                    style={{ width: '100%', height: 350, objectFit: 'cover', borderRadius: 16 }}
                    preview={{ mask: 'Xem ảnh lớn' }}
                  />
                  <div style={{
                    position: 'absolute', top: 12, right: 12,
                    background: 'linear-gradient(135deg, #EC4899, var(--primary))',
                    color: '#fff', padding: '4px 12px', borderRadius: 8,
                    fontSize: 13, fontWeight: 700,
                  }}>
                    MS: {account.msCode}
                  </div>
                </div>

                {/* Thumbnails */}
                <div style={{ display: 'flex', gap: 8 }}>
                  {account.images.map((img, idx) => (
                    <div
                      key={idx}
                      onClick={() => setSelectedImage(idx)}
                      style={{
                        width: 72,
                        height: 54,
                        borderRadius: 10,
                        overflow: 'hidden',
                        cursor: 'pointer',
                        border: selectedImage === idx ? '2px solid var(--primary)' : '2px solid transparent',
                        opacity: selectedImage === idx ? 1 : 0.7,
                        transition: 'all 0.2s',
                      }}
                    >
                      <img src={img} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                    </div>
                  ))}
                </div>
              </div>

              {/* Details - Right */}
              <div style={{ flex: '1 1 400px', padding: '24px 24px 24px 0' }}>
                <Tag
                  style={{
                    background: 'linear-gradient(135deg, #3B82F6, #2563EB)',
                    color: '#fff', border: 'none', fontWeight: 700,
                    padding: '4px 12px', borderRadius: 6, fontSize: 12, marginBottom: 12,
                  }}
                >
                  {account.categoryName}
                </Tag>

                <Title level={3} style={{ margin: '0 0 16px', fontWeight: 800, color: '#1E293B' }}>
                  Account #{account.msCode}
                </Title>

                {/* Tags */}
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 20 }}>
                  {account.tags.map((tag, idx) => (
                    <div key={idx} style={{
                      background: tagBgMap[tag.color] || '#F1F5F9',
                      color: tagColorMap[tag.color] || '#64748B',
                      padding: '6px 12px', borderRadius: 8, fontSize: 12, fontWeight: 600,
                      display: 'flex', alignItems: 'center', gap: 6,
                    }}>
                      <CheckCircleOutlined style={{ fontSize: 12 }} />
                      {tag.label}
                    </div>
                  ))}
                </div>

                {/* Details Table */}
                <Card size="small" style={{ borderRadius: 12, marginBottom: 20, background: '#F8FAFC', border: '1px solid #E2E8F0' }}>
                  <Descriptions column={2} size="small">
                    {Object.entries(account.details).map(([key, value]) => (
                      <Descriptions.Item key={key} label={<span style={{ fontWeight: 600, color: '#64748B' }}>{key}</span>}>
                        <span style={{ fontWeight: 700, color: '#1E293B' }}>{value}</span>
                      </Descriptions.Item>
                    ))}
                  </Descriptions>
                </Card>

                {/* Description */}
                <Paragraph style={{ color: '#64748B', fontSize: 13, marginBottom: 20, lineHeight: 1.8 }}>
                  {account.description}
                </Paragraph>

                <Divider style={{ margin: '16px 0' }} />

                {/* Price */}
                <div style={{ marginBottom: 20 }}>
                  <div style={{
                    display: 'flex', alignItems: 'center', gap: 12,
                    background: 'linear-gradient(135deg, #FEE2E2, #FFF1F2)',
                    padding: '14px 20px', borderRadius: 14, marginBottom: 10,
                  }}>
                    <CreditCardOutlined style={{ fontSize: 22, color: 'var(--primary)' }} />
                    <div>
                      <div style={{ fontSize: 11, color: '#94A3B8', fontWeight: 500 }}>Giá bán</div>
                      <div style={{ fontSize: 24, fontWeight: 900, color: 'var(--primary)' }}>
                        {formatPrice(account.price)}
                      </div>
                    </div>
                  </div>
                  <div style={{
                    display: 'flex', alignItems: 'center', gap: 12,
                    border: '1px solid #E2E8F0', padding: '10px 20px', borderRadius: 14,
                  }}>
                    <CreditCardOutlined style={{ fontSize: 18, color: '#64748B' }} />
                    <div>
                      <span style={{ fontSize: 13, color: '#64748B' }}>Giá ATM: </span>
                      <span style={{ fontSize: 16, fontWeight: 800, color: '#1E293B' }}>{formatPrice(account.priceATM)}</span>
                    </div>
                  </div>
                </div>

                {/* Actions */}
                <Space size={12} style={{ width: '100%' }}>
                  <Button
                    type="primary"
                    size="large"
                    icon={<ShoppingCartOutlined />}
                    onClick={() => setBuyModal(true)}
                    style={{
                      flex: 1,
                      height: 52,
                      borderRadius: 14,
                      fontWeight: 800,
                      fontSize: 15,
                      background: 'linear-gradient(135deg, var(--primary), var(--primary-hover))',
                      border: 'none',
                      boxShadow: '0 6px 20px rgba(239, 68, 68, 0.4)',
                    }}
                  >
                    THANH TOÁN NGAY
                  </Button>
                  <Button
                    size="large"
                    icon={<HeartOutlined />}
                    style={{ height: 52, width: 52, borderRadius: 14, borderColor: '#E2E8F0' }}
                  />
                  <Button
                    size="large"
                    icon={<ShareAltOutlined />}
                    style={{ height: 52, width: 52, borderRadius: 14, borderColor: '#E2E8F0' }}
                  />
                </Space>

                {/* Trust badges */}
                <div style={{ display: 'flex', gap: 16, marginTop: 20, flexWrap: 'wrap' }}>
                  {[
                    { icon: <SafetyCertificateOutlined />, text: 'Bảo hành 24h' },
                    { icon: <CheckCircleOutlined />, text: 'Tự động giao hàng' },
                    { icon: <CreditCardOutlined />, text: 'Thanh toán an toàn' },
                  ].map((item, idx) => (
                    <div key={idx} style={{
                      display: 'flex', alignItems: 'center', gap: 6,
                      color: '#22C55E', fontSize: 12, fontWeight: 600,
                    }}>
                      {item.icon} {item.text}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Related Products */}
        <div style={{ marginTop: 48 }}>
          <h2 className="section-title">Sản Phẩm Tương Tự</h2>
          <AccountGrid accounts={relatedAccounts} />
        </div>
      </Content>

      {/* Buy Modal */}
      <Modal
        title={
          <Space>
            <ShoppingCartOutlined style={{ color: 'var(--primary)' }} />
            <span style={{ fontWeight: 700 }}>Xác nhận mua hàng</span>
          </Space>
        }
        open={buyModal}
        onCancel={() => setBuyModal(false)}
        onOk={handleBuy}
        okText="Xác nhận thanh toán"
        cancelText="Hủy"
        okButtonProps={{
          style: {
            background: 'linear-gradient(135deg, var(--primary), var(--primary-hover))',
            border: 'none',
            borderRadius: 10,
            fontWeight: 700,
            height: 42,
          }
        }}
        cancelButtonProps={{
          style: { borderRadius: 10, height: 42 }
        }}
      >
        <div style={{ padding: '16px 0' }}>
          <div style={{ display: 'flex', gap: 16, marginBottom: 20 }}>
            <img
              src={account.images[0]}
              alt=""
              style={{ width: 80, height: 60, objectFit: 'cover', borderRadius: 10 }}
            />
            <div>
              <div style={{ fontWeight: 700, fontSize: 14, color: '#1E293B' }}>
                Account #{account.msCode}
              </div>
              <div style={{ color: '#64748B', fontSize: 12 }}>{account.categoryName}</div>
            </div>
          </div>
          <Divider style={{ margin: '12px 0' }} />
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
            <Text type="secondary">Giá sản phẩm</Text>
            <Text strong style={{ color: 'var(--primary)', fontSize: 16 }}>{formatPrice(account.price)}</Text>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <Text type="secondary">Số dư hiện tại</Text>
            <Text strong>0 đ</Text>
          </div>
          <Divider style={{ margin: '12px 0' }} />
          <div style={{
            background: '#FEE2E2',
            padding: '10px 16px',
            borderRadius: 10,
            color: 'var(--primary)',
            fontSize: 13,
            fontWeight: 600,
          }}>
            ⚠️ Số dư không đủ. Vui lòng nạp thêm tiền.
          </div>
        </div>
      </Modal>

      <Footer />
      <FloatingWidgets />
    </Layout>
  );
}
