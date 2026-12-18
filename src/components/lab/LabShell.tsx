'use client';

import { useEffect, useState } from 'react';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

import MenuIcon from '@mui/icons-material/Menu';
import { Box, Drawer, IconButton, Typography, useMediaQuery } from '@mui/material';

import { categories, experiments, records } from '@/lab/experiments';
import { LAB_DESKTOP } from '@/lab/layout';

const SIDEBAR_WIDTH = 240;
const HEADER_HEIGHT = 56;

const tabs = [
  { href: '/', label: '실험', match: (p: string) => p === '/' || p.startsWith('/lab/') },
  { href: '/samples', label: '샘플', match: (p: string) => p.startsWith('/samples') },
];

function ExperimentNav({ pathname, onNavigate }: { pathname: string; onNavigate?: () => void }) {
  return (
    <Box component="nav" aria-label="실험 목록" sx={{ p: 2 }}>
      {records.length === 0 && (
        <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
          아직 기록이 없습니다
        </Typography>
      )}
      {categories.map((category) => (
        <Box key={category} sx={{ mb: 2 }}>
          <Typography variant="overline" color="text.secondary" component="h2">
            {category}
          </Typography>
          <Box component="ul" sx={{ listStyle: 'none', m: 0, p: 0 }}>
            {experiments
              .filter((e) => e.category === category)
              .map((e) => {
                const href = `/lab/${e.slug}`;
                const current = pathname === href;

                return (
                  <li key={e.slug}>
                    <Box
                      component={Link}
                      href={href}
                      onClick={onNavigate}
                      aria-current={current ? 'page' : undefined}
                      sx={{
                        display: 'block',
                        px: 1.5,
                        py: 0.75,
                        borderRadius: 1,
                        color: current ? 'primary.main' : 'text.primary',
                        bgcolor: current ? 'action.selected' : 'transparent',
                        fontWeight: current ? 700 : 400,
                        textDecoration: 'none',
                        '&:hover': { bgcolor: 'action.hover' },
                      }}
                    >
                      {e.title}
                      {e.example && (
                        <Typography component="span" variant="caption" color="text.secondary" sx={{ ml: 0.5 }}>
                          (예시)
                        </Typography>
                      )}
                    </Box>
                  </li>
                );
              })}
          </Box>
        </Box>
      ))}
    </Box>
  );
}

export default function LabShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const isDesktop = useMediaQuery(LAB_DESKTOP);

  // PC 폭이 되면 드로어(모바일 전용)를 닫는다
  useEffect(() => {
    if (isDesktop) {
      setDrawerOpen(false);
    }
  }, [isDesktop]);

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: 'background.default' }}>
      <Box
        component="header"
        sx={{
          display: 'flex',
          alignItems: 'center',
          gap: 1,
          px: 2,
          height: HEADER_HEIGHT,
          borderBottom: 1,
          borderColor: 'divider',
          bgcolor: 'background.paper',
        }}
      >
        <IconButton
          aria-label="실험 목록 열기"
          aria-expanded={drawerOpen}
          aria-controls="lab-drawer"
          onClick={() => setDrawerOpen(true)}
          sx={{ [LAB_DESKTOP]: { display: 'none' } }}
        >
          <MenuIcon />
        </IconButton>
        <Box
          component={Link}
          href="/"
          sx={{ display: 'flex', alignItems: 'center', gap: 1, color: 'text.primary', textDecoration: 'none' }}
        >
          <Box aria-hidden sx={{ width: 12, height: 12, borderRadius: 0.5, bgcolor: 'secondary.main' }} />
          <Typography component="span" sx={{ fontWeight: 700 }}>
            React Lab
          </Typography>
        </Box>
        <Box component="nav" aria-label="주 메뉴" sx={{ ml: 'auto', display: 'flex', gap: 2, height: '100%' }}>
          {tabs.map((tab) => {
            const current = tab.match(pathname);

            return (
              <Box
                key={tab.href}
                component={Link}
                href={tab.href}
                aria-current={current ? 'page' : undefined}
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  px: 0.5,
                  color: 'text.primary',
                  textDecoration: 'none',
                  fontWeight: current ? 700 : 400,
                  borderBottom: '3px solid',
                  borderColor: current ? 'secondary.main' : 'transparent',
                }}
              >
                {tab.label}
              </Box>
            );
          })}
        </Box>
      </Box>

      <Drawer
        id="lab-drawer"
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        // aria-controls 대상이 닫혀 있을 때도 DOM에 있도록 유지한다
        ModalProps={{ keepMounted: true }}
      >
        <Box sx={{ width: SIDEBAR_WIDTH }}>
          <ExperimentNav pathname={pathname} onNavigate={() => setDrawerOpen(false)} />
        </Box>
      </Drawer>

      <Box sx={{ display: 'flex' }}>
        <Box
          component="aside"
          sx={{
            display: 'none',
            [LAB_DESKTOP]: { display: 'block' },
            width: SIDEBAR_WIDTH,
            flexShrink: 0,
            borderRight: 1,
            borderColor: 'divider',
            minHeight: `calc(100vh - ${HEADER_HEIGHT}px)`,
          }}
        >
          <ExperimentNav pathname={pathname} />
        </Box>
        <Box component="main" sx={{ flex: 1, minWidth: 0, p: 2, [LAB_DESKTOP]: { p: 4 } }}>
          {children}
        </Box>
      </Box>
    </Box>
  );
}
