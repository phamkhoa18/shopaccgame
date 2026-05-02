'use client';

import React from 'react';
import { Layout } from 'antd';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import FloatingWidgets from '@/components/layout/FloatingWidgets';
import HeroBanner from '@/components/home/HeroBanner';
import ServiceGrid from '@/components/home/ServiceGrid';
import CategorySection from '@/components/home/CategorySection';
import AccountGrid from '@/components/account/AccountGrid';
import { CATEGORIES, CATEGORY_GROUPS, MOCK_ACCOUNTS } from '@/lib/constants';
import { motion } from 'framer-motion';

const { Content } = Layout;

export default function HomePage() {
  return (
    <Layout style={{ minHeight: '100vh', background: 'var(--bg-main)' }}>
      <Header />

      <Content>
        {/* Hero Banner + Top Rechargers */}
        <HeroBanner />

        {/* Service Icons Grid */}
        <ServiceGrid />

        {/* Main Categories */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          style={{ maxWidth: 1200, margin: '0 auto', padding: '0 16px 48px' }}
        >
          <h2 className="section-title">🎮 Danh Mục Game</h2>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))',
              gap: 20,
            }}
          >
            {CATEGORIES.map((cat, index) => (
              <motion.div
                key={cat.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.08 }}
                viewport={{ once: true }}
              >
                <a href={`/danh-muc/${cat.slug}`} style={{ textDecoration: 'none' }}>
                  <div className="card-hover" style={{
                    background: '#fff',
                    borderRadius: 16,
                    overflow: 'hidden',
                    border: '1px solid #f0f0f0',
                    cursor: 'pointer',
                  }}>
                    <div className="img-zoom" style={{ height: 180, position: 'relative' }}>
                      <img
                        src={cat.image}
                        alt={cat.name}
                        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                      />
                      {cat.isHot && (
                        <div style={{
                          position: 'absolute', top: 10, left: 10,
                          background: 'linear-gradient(135deg, var(--primary), var(--accent-orange))',
                          color: '#fff', padding: '3px 10px', borderRadius: 6,
                          fontSize: 11, fontWeight: 700,
                        }}>
                          🔥 HOT
                        </div>
                      )}
                      <div style={{
                        position: 'absolute', bottom: 0, left: 0, right: 0,
                        background: 'linear-gradient(transparent, rgba(0,0,0,0.7))',
                        padding: '20px 16px 12px',
                      }}>
                        <div style={{ color: '#fff', fontWeight: 700, fontSize: 15 }}>{cat.name}</div>
                        <div style={{ color: '#CBD5E1', fontSize: 12 }}>
                          Còn <span style={{ color: '#FCD34D', fontWeight: 700 }}>{cat.accountCount}</span> acc
                        </div>
                      </div>
                    </div>
                  </div>
                </a>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Category Groups */}
        {CATEGORY_GROUPS.map((group) => (
          <CategorySection
            key={group.slug}
            title={group.title}
            categories={group.categories}
          />
        ))}

        {/* Featured Accounts */}
        <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 16px 48px' }}>
          <h2 className="section-title">⭐ Acc Nổi Bật Hôm Nay</h2>
          <AccountGrid accounts={MOCK_ACCOUNTS.slice(0, 8)} />
        </div>
      </Content>

      <Footer />
      <FloatingWidgets />
    </Layout>
  );
}
