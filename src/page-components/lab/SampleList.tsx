'use client';

import Link from 'next/link';

import { Box, Card, CardActionArea, CardContent, Typography } from '@mui/material';

import { LAB_DESKTOP } from '@/lab/layout';
import { samples } from '@/lab/samples';

export default function SampleList() {
  return (
    <Box>
      <Typography variant="h5" component="h1" sx={{ fontWeight: 700, mb: 1 }}>
        샘플
      </Typography>
      <Typography color="text.secondary" sx={{ mb: 3 }}>
        예전에 만든 화면을 그대로 둔 곳입니다. 각 샘플은 원래 레이아웃으로 열립니다.
      </Typography>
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
        {samples.map((s) => (
          <li key={s.name}>
            <Card variant="outlined" sx={{ height: '100%' }}>
              <CardActionArea component={Link} href={s.href} sx={{ height: '100%' }}>
                <CardContent>
                  <Typography component="h2" sx={{ fontWeight: 700, mb: 0.5 }}>
                    {s.title}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {s.description}
                  </Typography>
                </CardContent>
              </CardActionArea>
            </Card>
          </li>
        ))}
      </Box>
    </Box>
  );
}
