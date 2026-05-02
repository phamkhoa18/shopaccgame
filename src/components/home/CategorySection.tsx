'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Input, Button, Tag, Empty } from 'antd';
import { SearchOutlined, RightOutlined, ShoppingOutlined, FireOutlined } from '@ant-design/icons';
import { motion } from 'framer-motion';
import { formatPrice } from '@/lib/constants';

interface CategoryItem {
  id: string;
  name: string;
  slug: string;
  image: string;
  accountCount: number;
  isHot?: boolean;
  outOfStock?: boolean;
}

interface CategorySectionProps {
  title: string;
  categories: CategoryItem[];
}

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
};

const cardVariant = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0 },
};

export default function CategorySection({ title, categories }: CategorySectionProps) {
  const [search, setSearch] = useState('');

  const filtered = categories.filter(c =>
    c.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 16px 48px' }}>
      {/* Section Title */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <h2 className="section-title">{title}</h2>
      </motion.div>

      {/* Search */}
      <div style={{ maxWidth: 400, marginBottom: 24 }}>
        <Input
          placeholder={`Tìm nhóm trong ${title}`}
          prefix={<SearchOutlined style={{ color: '#94A3B8' }} />}
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{
            borderRadius: 12,
            height: 44,
            fontSize: 13,
            border: '1px solid #E2E8F0',
          }}
          allowClear
        />
      </div>

      {/* Grid */}
      {filtered.length === 0 ? (
        <Empty description="Không tìm thấy danh mục" />
      ) : (
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))',
            gap: 20,
          }}
        >
          {filtered.map((category) => (
            <motion.div key={category.id} variants={cardVariant}>
              <div
                className="card-hover"
                style={{
                  background: '#fff',
                  borderRadius: 16,
                  overflow: 'hidden',
                  boxShadow: '0 1px 3px rgba(0,0,0,0.06)',
                  border: '1px solid #f0f0f0',
                }}
              >
                {/* Image */}
                <div className="img-zoom" style={{ position: 'relative', height: 180 }}>
                  <img
                    src={category.image}
                    alt={category.name}
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                  />
                  {category.isHot && (
                    <Tag
                      color="red"
                      style={{
                        position: 'absolute',
                        top: 10,
                        left: 10,
                        borderRadius: 6,
                        fontWeight: 700,
                        fontSize: 11,
                        border: 'none',
                        padding: '2px 8px',
                      }}
                    >
                      <FireOutlined /> HOT
                    </Tag>
                  )}
                </div>

                {/* Content */}
                <div style={{ padding: '16px 20px 20px' }}>
                  <div style={{ fontSize: 15, fontWeight: 700, color: '#1E293B', marginBottom: 6, textAlign: 'center' }}>
                    {category.name}
                  </div>
                  <div style={{ textAlign: 'center', marginBottom: 14 }}>
                    {category.outOfStock ? (
                      <span style={{ fontSize: 13, color: 'var(--primary)', fontWeight: 600, fontStyle: 'italic' }}>
                        Hết Hàng
                      </span>
                    ) : (
                      <span style={{ fontSize: 13, color: '#64748B' }}>
                        Còn <span style={{ color: 'var(--primary)', fontWeight: 700 }}>{category.accountCount}</span>
                      </span>
                    )}
                  </div>
                  <Link href={`/danh-muc/${category.slug}`} style={{ textDecoration: 'none' }}>
                    <Button
                      type="primary"
                      block
                      size="large"
                      disabled={category.outOfStock}
                      style={{
                        borderRadius: 10,
                        height: 42,
                        fontWeight: 700,
                        fontSize: 13,
                        background: category.outOfStock ? '#E2E8F0' : 'linear-gradient(135deg, var(--primary), var(--primary-hover))',
                        border: 'none',
                        boxShadow: category.outOfStock ? 'none' : '0 4px 12px rgba(239, 68, 68, 0.3)',
                      }}
                    >
                      XEM TẤT CẢ <RightOutlined />
                    </Button>
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      )}
    </div>
  );
}
