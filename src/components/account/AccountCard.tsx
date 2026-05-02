'use client';

import React from 'react';
import Link from 'next/link';
import { Button, Tag, Space, Tooltip } from 'antd';
import { ShoppingCartOutlined, EyeOutlined, CheckCircleOutlined, CreditCardOutlined } from '@ant-design/icons';
import { motion } from 'framer-motion';
import { GameAccount, AccountTag } from '@/types';
import { formatPrice } from '@/lib/constants';

const tagColorMap: Record<string, string> = {
  green: '#22C55E',
  orange: 'var(--accent-orange)',
  blue: '#3B82F6',
  purple: '#A855F7',
  red: 'var(--primary)',
  cyan: '#06B6D4',
  pink: '#EC4899',
};

const tagBgMap: Record<string, string> = {
  green: '#DCFCE7',
  orange: '#FFF7ED',
  blue: '#DBEAFE',
  purple: '#F3E8FF',
  red: '#FEE2E2',
  cyan: '#CFFAFE',
  pink: '#FCE7F3',
};

interface AccountCardProps {
  account: GameAccount;
  index?: number;
}

export default function AccountCard({ account, index = 0 }: AccountCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05, duration: 0.4 }}
    >
      <div
        className="card-hover"
        style={{
          background: '#fff',
          borderRadius: 16,
          overflow: 'hidden',
          boxShadow: '0 1px 3px rgba(0,0,0,0.06)',
          border: '1px solid #f0f0f0',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        {/* Image */}
        <div className="img-zoom" style={{ position: 'relative', height: 200 }}>
          <img
            src={account.images[0]}
            alt={`Acc ${account.msCode}`}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
          {/* MS Code Badge */}
          <div
            style={{
              position: 'absolute',
              top: 10,
              right: 10,
              background: 'linear-gradient(135deg, #EC4899, var(--primary))',
              color: '#fff',
              padding: '3px 10px',
              borderRadius: 8,
              fontSize: 11,
              fontWeight: 700,
              letterSpacing: 0.5,
            }}
          >
            MS: {account.msCode}
          </div>
          {/* Category Badge */}
          <div
            style={{
              position: 'absolute',
              bottom: 10,
              left: 10,
              background: 'rgba(0,0,0,0.7)',
              backdropFilter: 'blur(8px)',
              color: '#fff',
              padding: '3px 10px',
              borderRadius: 6,
              fontSize: 11,
              fontWeight: 600,
            }}
          >
            {account.categoryName}
          </div>
        </div>

        {/* Feature Tags */}
        <div style={{ padding: '12px 14px 0', display: 'flex', flexWrap: 'wrap', gap: 6 }}>
          {account.tags.map((tag, idx) => (
            <div
              key={idx}
              style={{
                background: tagBgMap[tag.color] || '#F1F5F9',
                color: tagColorMap[tag.color] || '#64748B',
                padding: '4px 8px',
                borderRadius: 6,
                fontSize: 11,
                fontWeight: 600,
                display: 'flex',
                alignItems: 'center',
                gap: 4,
              }}
            >
              <CheckCircleOutlined style={{ fontSize: 10 }} />
              {tag.label}
            </div>
          ))}
        </div>

        {/* Price & Actions */}
        <div style={{ padding: '12px 14px 14px', marginTop: 'auto' }}>
          {/* Main Price */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: 8,
            marginBottom: 8,
            padding: '8px 12px',
            background: '#FEE2E2',
            borderRadius: 10,
          }}>
            <CreditCardOutlined style={{ color: 'var(--primary)', fontSize: 16 }} />
            <span style={{ fontSize: 16, fontWeight: 800, color: 'var(--primary)' }}>
              {formatPrice(account.price)}
            </span>
          </div>

          {/* ATM Price */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: 8,
            marginBottom: 12,
            padding: '6px 12px',
            border: '1px solid #E2E8F0',
            borderRadius: 10,
          }}>
            <CreditCardOutlined style={{ color: '#64748B', fontSize: 14 }} />
            <span style={{ fontSize: 13, color: '#64748B' }}>
              Giá ATM: <span style={{ fontWeight: 700, color: '#1E293B' }}>{formatPrice(account.priceATM)}</span>
            </span>
          </div>

          {/* Action Buttons */}
          <div style={{ display: 'flex', gap: 8 }}>
            <Link href={`/san-pham/${account.id}`} style={{ flex: 1, textDecoration: 'none' }}>
              <Button
                block
                icon={<EyeOutlined />}
                style={{
                  borderRadius: 10,
                  height: 38,
                  fontWeight: 600,
                  fontSize: 12,
                  borderColor: '#E2E8F0',
                }}
              >
                Chi Tiết
              </Button>
            </Link>
            <Button
              type="primary"
              icon={<ShoppingCartOutlined />}
              style={{
                flex: 1,
                borderRadius: 10,
                height: 38,
                fontWeight: 700,
                fontSize: 12,
                background: 'linear-gradient(135deg, var(--primary), var(--primary-hover))',
                border: 'none',
                boxShadow: '0 4px 12px rgba(239, 68, 68, 0.3)',
              }}
            >
              Mua Ngay
            </Button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
