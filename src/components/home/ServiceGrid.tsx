'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { SERVICE_ITEMS } from '@/lib/constants';

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 },
};

export default function ServiceGrid() {
  return (
    <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 16px 32px' }}>
      <motion.div
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))',
          gap: 16,
        }}
      >
        {SERVICE_ITEMS.map((service, index) => (
          <motion.div key={index} variants={item}>
            <Link href={service.link} style={{ textDecoration: 'none' }}>
              <motion.div
                whileHover={{ scale: 1.05, y: -4 }}
                whileTap={{ scale: 0.98 }}
                style={{
                  background: '#fff',
                  borderRadius: 16,
                  padding: '20px 16px',
                  textAlign: 'center',
                  cursor: 'pointer',
                  boxShadow: '0 1px 3px rgba(0,0,0,0.06)',
                  transition: 'box-shadow 0.3s',
                  border: '1px solid #f0f0f0',
                }}
              >
                <div
                  style={{
                    width: 56,
                    height: 56,
                    borderRadius: 16,
                    background: `linear-gradient(135deg, ${service.color}20, ${service.color}10)`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: 28,
                    margin: '0 auto 12px',
                    border: `1px solid ${service.color}20`,
                  }}
                >
                  {service.icon}
                </div>
                <div style={{ fontSize: 13, fontWeight: 700, color: '#1E293B', marginBottom: 4 }}>
                  {service.title}
                </div>
                <div style={{ fontSize: 11, color: '#94A3B8', fontWeight: 500 }}>
                  {service.description}
                </div>
              </motion.div>
            </Link>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}
