'use client';

import { useState } from 'react';

import Link from 'next/link';

import { Box, Card, CardActionArea, CardContent, Chip, Typography } from '@mui/material';

import ExampleBadge from '@/components/lab/ExampleBadge';
import { categories, experiments, records } from '@/lab/experiments';
import { LAB_DESKTOP } from '@/lab/layout';

const ALL = '전체';

export default function LabHome() {
  const [category, setCategory] = useState(ALL);
  const visible = category === ALL ? experiments : experiments.filter((e) => e.category === category);

  return (
    <Box>
      <Typography variant="h5" component="h1" sx={{ fontWeight: 700, mb: 2 }}>
        실험
      </Typography>

      <Box role="group" aria-label="카테고리 필터" sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, mb: 3 }}>
        {[ALL, ...categories].map((c) => (
          <Chip
            key={c}
            label={c}
            clickable
            color={c === category ? 'primary' : 'default'}
            variant={c === category ? 'filled' : 'outlined'}
            aria-pressed={c === category}
            onClick={() => setCategory(c)}
          />
        ))}
      </Box>

      {records.length === 0 && (
        <Box sx={{ py: 4, mb: 3, textAlign: 'center', border: 1, borderColor: 'divider', borderRadius: 1 }}>
          <Typography sx={{ fontWeight: 700 }}>아직 기록이 없습니다</Typography>
          <Typography variant="body2" color="text.secondary">
            직접 해 본 실험의 문제·시도·결과를 src/lab/experiments.ts에 적으면 여기에 쌓입니다. 아래 카드는 틀을 보여 주는 예시입니다.
          </Typography>
        </Box>
      )}

      {visible.length > 0 && (
        <Box
          component="ul"
          sx={{
            listStyle: 'none',
            m: 0,
            p: 0,
            display: 'grid',
            gap: 2,
            gridTemplateColumns: '1fr',
            [LAB_DESKTOP]: { gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))' },
          }}
        >
          {visible.map((e) => (
            <li key={e.slug}>
              <Card variant="outlined" sx={{ height: '100%' }}>
                <CardActionArea component={Link} href={`/lab/${e.slug}`} sx={{ height: '100%' }}>
                  <CardContent>
                    <Box sx={{ display: 'flex', gap: 1, mb: 1 }}>
                      <Chip size="small" label={e.category} />
                      {e.example ? (
                        <ExampleBadge />
                      ) : (
                        <Chip
                          size="small"
                          variant="outlined"
                          color={e.status === 'done' ? 'success' : 'warning'}
                          label={e.status === 'done' ? '완료' : '진행 중'}
                        />
                      )}
                    </Box>
                    <Typography component="h2" sx={{ fontWeight: 700, mb: 0.5 }}>
                      {e.title}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      {e.summary}
                    </Typography>
                  </CardContent>
                </CardActionArea>
              </Card>
            </li>
          ))}
        </Box>
      )}
    </Box>
  );
}
