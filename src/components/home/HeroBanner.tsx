'use client';

import React, { useState, useEffect } from 'react';
import { Carousel, Typography, Space, Tag } from 'antd';
import { motion } from 'framer-motion';
import { CrownOutlined, TrophyOutlined, FireOutlined, ThunderboltOutlined, StarOutlined } from '@ant-design/icons';
import { BANNER_SLIDES, TOP_RECHARGERS, formatPrice } from '@/lib/constants';

const { Title, Text } = Typography;

export default function HeroBanner() {
  const [currentSlide, setCurrentSlide] = useState(0);

  return (
    <div style={{ maxWidth: 1200, margin: '0 auto', padding: '24px 16px' }}>
      <div style={{ display: 'flex', gap: 20 }}>
        {/* Main Carousel */}
        <div style={{ flex: 1, minWidth: 0 }}>
          <Carousel
            autoplay
            autoplaySpeed={4000}
            effect="fade"
            afterChange={setCurrentSlide}
            dots={{ className: 'custom-dots' }}
            style={{ borderRadius: 16, overflow: 'hidden' }}
          >
            {BANNER_SLIDES.map((slide, index) => (
              <div key={slide.id}>
                <div
                  style={{
                    position: 'relative',
                    height: 380,
                    background: `linear-gradient(135deg, rgba(15,23,42,0.7), rgba(15,23,42,0.3)), url(${slide.image})`,
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                    borderRadius: 16,
                    display: 'flex',
                    alignItems: 'flex-end',
                    padding: 32,
                  }}
                >
                  <motion.div
                    key={currentSlide}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    style={{ position: 'absolute', bottom: 32, left: 32 }}
                  >
                    <Tag color="red" style={{ fontSize: 13, padding: '4px 12px', borderRadius: 6, fontWeight: 700, marginBottom: 8 }}>
                      🔥 HOT
                    </Tag>
                    <Title level={2} style={{ color: '#fff', margin: 0, fontSize: 28, textShadow: '0 2px 8px rgba(0,0,0,0.5)' }}>
                      {slide.title}
                    </Title>
                  </motion.div>
                </div>
              </div>
            ))}
          </Carousel>
        </div>

        {/* Top Rechargers Sidebar */}
        <div
          className="hidden-mobile"
          style={{
            width: 280,
            background: '#fff',
            borderRadius: 16,
            padding: '16px 20px',
            boxShadow: '0 1px 3px rgba(0,0,0,0.08)',
            flexShrink: 0,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 16 }}>
            <TrophyOutlined style={{ fontSize: 20, color: '#EAB308' }} />
            <Title level={5} style={{ margin: 0, fontSize: 15, fontWeight: 800, color: '#1E293B' }}>
              TOP NẠP THẺ
            </Title>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {TOP_RECHARGERS.map((user, index) => (
              <motion.div
                key={user.rank}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 10,
                  padding: '8px 12px',
                  borderRadius: 10,
                  background: index === 0 ? 'linear-gradient(135deg, #FEF3C7, #FDE68A)' :
                    index === 1 ? 'linear-gradient(135deg, #F1F5F9, #E2E8F0)' :
                    index === 2 ? 'linear-gradient(135deg, #FFF7ED, #FED7AA)' : '#F8FAFC',
                  transition: 'all 0.2s ease',
                  cursor: 'pointer',
                }}
              >
                <span style={{ fontSize: 20 }}>{user.avatar}</span>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 12, fontWeight: 700, color: '#1E293B', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                    {user.username}
                  </div>
                  <div style={{ fontSize: 11, color: 'var(--primary)', fontWeight: 700 }}>
                    {formatPrice(user.amount)}
                  </div>
                </div>
                <Tag
                  style={{
                    borderRadius: 6,
                    fontSize: 10,
                    fontWeight: 700,
                    border: 'none',
                    background: index < 3 ? 'var(--primary)' : '#64748B',
                    color: '#fff',
                    margin: 0,
                    padding: '0 6px',
                  }}
                >
                  #{user.rank}
                </Tag>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
