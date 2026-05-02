'use client';

import React from 'react';
import { Skeleton } from 'antd';
import AccountCard from './AccountCard';
import { GameAccount } from '@/types';

interface AccountGridProps {
  accounts: GameAccount[];
  loading?: boolean;
  columns?: number;
}

export default function AccountGrid({ accounts, loading = false, columns = 4 }: AccountGridProps) {
  if (loading) {
    return (
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: `repeat(auto-fill, minmax(260px, 1fr))`,
          gap: 20,
        }}
      >
        {Array.from({ length: 8 }).map((_, i) => (
          <div
            key={i}
            style={{
              background: '#fff',
              borderRadius: 16,
              overflow: 'hidden',
              padding: 16,
            }}
          >
            <Skeleton.Image active style={{ width: '100%', height: 180, borderRadius: 12 }} />
            <Skeleton active paragraph={{ rows: 3 }} style={{ marginTop: 16 }} />
          </div>
        ))}
      </div>
    );
  }

  return (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: `repeat(auto-fill, minmax(260px, 1fr))`,
        gap: 20,
      }}
    >
      {accounts.map((account, index) => (
        <AccountCard key={account.id} account={account} index={index} />
      ))}
    </div>
  );
}
