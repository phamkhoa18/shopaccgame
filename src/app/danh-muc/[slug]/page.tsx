'use client';

import React, { useState, useMemo } from 'react';
import { useParams } from 'next/navigation';
import { Layout, Select, Input, Button, Tag, Breadcrumb, Space, Alert, Pagination } from 'antd';
import {
  SearchOutlined,
  FilterOutlined,
  SortAscendingOutlined,
  HomeOutlined,
  AppstoreOutlined,
  InfoCircleOutlined,
  ClearOutlined,
} from '@ant-design/icons';
import { motion } from 'framer-motion';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import FloatingWidgets from '@/components/layout/FloatingWidgets';
import AccountGrid from '@/components/account/AccountGrid';
import { CATEGORIES, MOCK_ACCOUNTS, formatPrice } from '@/lib/constants';

const { Content } = Layout;

export default function CategoryPage() {
  const params = useParams();
  const slug = params.slug as string;

  const category = CATEGORIES.find(c => c.slug === slug);
  const categoryName = category?.name || slug;

  const [search, setSearch] = useState('');
  const [sortBy, setSortBy] = useState('newest');
  const [priceRange, setPriceRange] = useState('all');
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 12;

  // Filter and sort accounts
  const filteredAccounts = useMemo(() => {
    let accounts = [...MOCK_ACCOUNTS];

    // Filter by search
    if (search) {
      accounts = accounts.filter(a =>
        a.msCode.includes(search) ||
        a.description.toLowerCase().includes(search.toLowerCase())
      );
    }

    // Filter by price range
    if (priceRange !== 'all') {
      const [min, max] = priceRange.split('-').map(Number);
      accounts = accounts.filter(a => a.price >= min && (max ? a.price <= max : true));
    }

    // Sort
    switch (sortBy) {
      case 'price-asc': accounts.sort((a, b) => a.price - b.price); break;
      case 'price-desc': accounts.sort((a, b) => b.price - a.price); break;
      case 'newest': accounts.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()); break;
    }

    return accounts;
  }, [search, sortBy, priceRange]);

  const paginatedAccounts = filteredAccounts.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize
  );

  return (
    <Layout style={{ minHeight: '100vh', background: 'var(--bg-main)' }}>
      <Header />

      <Content style={{ maxWidth: 1200, margin: '0 auto', padding: '24px 16px', width: '100%' }}>
        {/* Breadcrumb */}
        <Breadcrumb
          style={{ marginBottom: 16 }}
          items={[
            { title: <a href="/"><HomeOutlined /> Trang chủ</a> },
            { title: <><AppstoreOutlined /> Danh mục</> },
            { title: categoryName },
          ]}
        />

        {/* Page Title */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          style={{ marginBottom: 24 }}
        >
          <h1 style={{
            fontSize: 28,
            fontWeight: 800,
            color: '#1E293B',
            fontFamily: 'Inter, sans-serif',
            marginBottom: 8,
          }}>
            {categoryName}
          </h1>
          <p style={{ color: '#64748B', fontSize: 14 }}>
            Hiện có <span style={{ color: 'var(--primary)', fontWeight: 700 }}>{filteredAccounts.length}</span> tài khoản đang bán
          </p>
        </motion.div>

        {/* Notice Box */}
        <Alert
          message="Lưu ý khi mua hàng"
          description="Acc sai MK hoặc khóa được hoàn trong 24h. Vui lòng đọc kỹ mô tả trước khi mua."
          type="warning"
          showIcon
          icon={<InfoCircleOutlined />}
          style={{
            marginBottom: 20,
            borderRadius: 12,
            border: '1px solid #FDE68A',
          }}
          closable
        />

        {/* Filter Bar */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          style={{
            background: '#fff',
            borderRadius: 14,
            padding: '16px 20px',
            marginBottom: 24,
            boxShadow: '0 1px 3px rgba(0,0,0,0.06)',
            display: 'flex',
            flexWrap: 'wrap',
            gap: 12,
            alignItems: 'center',
            border: '1px solid #f0f0f0',
          }}
        >
          <Input
            placeholder="Tìm theo mã số..."
            prefix={<SearchOutlined style={{ color: '#94A3B8' }} />}
            value={search}
            onChange={(e) => { setSearch(e.target.value); setCurrentPage(1); }}
            style={{ width: 220, borderRadius: 10, height: 40 }}
            allowClear
          />

          <Select
            value={priceRange}
            onChange={(v) => { setPriceRange(v); setCurrentPage(1); }}
            style={{ width: 180, height: 40 }}
            options={[
              { value: 'all', label: '💰 Tất cả giá' },
              { value: '0-20000', label: 'Dưới 20K' },
              { value: '20000-50000', label: '20K - 50K' },
              { value: '50000-100000', label: '50K - 100K' },
              { value: '100000-500000', label: '100K - 500K' },
              { value: '500000-99999999', label: 'Trên 500K' },
            ]}
          />

          <Select
            value={sortBy}
            onChange={(v) => setSortBy(v)}
            style={{ width: 180, height: 40 }}
            options={[
              { value: 'newest', label: '🕐 Mới nhất' },
              { value: 'price-asc', label: '📈 Giá tăng dần' },
              { value: 'price-desc', label: '📉 Giá giảm dần' },
            ]}
          />

          <Button
            icon={<ClearOutlined />}
            onClick={() => { setSearch(''); setSortBy('newest'); setPriceRange('all'); setCurrentPage(1); }}
            style={{ borderRadius: 10, height: 40 }}
          >
            Xóa lọc
          </Button>
        </motion.div>

        {/* Account Grid */}
        <AccountGrid accounts={paginatedAccounts} />

        {/* Pagination */}
        <div style={{ textAlign: 'center', marginTop: 32 }}>
          <Pagination
            current={currentPage}
            total={filteredAccounts.length}
            pageSize={pageSize}
            onChange={(page) => {
              setCurrentPage(page);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            showSizeChanger={false}
            showTotal={(total) => `Tổng ${total} sản phẩm`}
          />
        </div>
      </Content>

      <Footer />
      <FloatingWidgets />
    </Layout>
  );
}
