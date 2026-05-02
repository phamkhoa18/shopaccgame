'use client';

import React, { useEffect, useState } from 'react';
import { ConfigProvider, App, theme as antdTheme } from 'antd';
import viVN from 'antd/locale/vi_VN';
import { useTheme } from 'next-themes';

export default function AntdProvider({ children }: { children: React.ReactNode }) {
  const { resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const baseTheme = {
    token: {
      colorPrimary: '#FF4655',
      colorLink: '#FF4655',
      colorLinkHover: '#FF1F33',
      borderRadius: 8,
      fontFamily: "'Be Vietnam Pro', 'Inter', -apple-system, BlinkMacSystemFont, sans-serif",
      fontSize: 14,
      controlHeight: 40,
    },
    components: {
      Button: { borderRadius: 10, fontWeight: 600 },
      Input: { borderRadius: 10 },
      Card: { borderRadiusLG: 16 },
      Menu: {
        itemBg: 'transparent',
        horizontalItemHoverBg: 'transparent',
        itemSelectedBg: 'transparent',
        itemSelectedColor: '#FF4655',
        itemHoverColor: '#FF4655',
      },
      Tag: { borderRadiusSM: 6 },
    },
  };

  if (!mounted) {
    return <div style={{ visibility: 'hidden' }}>{children}</div>;
  }

  return (
    <ConfigProvider
      theme={{
        ...baseTheme,
        algorithm: resolvedTheme === 'dark' ? antdTheme.darkAlgorithm : antdTheme.defaultAlgorithm,
      }}
      locale={viVN}
    >
      <App>{children}</App>
    </ConfigProvider>
  );
}
