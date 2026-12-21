'use client';

import Link from 'next/link';

import { Box, Button, Chip, Paper, Typography } from '@mui/material';

import type { Experiment } from '@/lab/experiments';

import ExampleBadge from '@/components/lab/ExampleBadge';
import { labDemos } from '@/page-components/lab/demos';
import RecordExtras from '@/page-components/lab/demos/RecordExtras';

const sections = [
  { key: 'problem', label: '문제' },
  { key: 'attempt', label: '시도' },
  { key: 'result', label: '결과' },
] as const;

export default function ExperimentDetail({ experiment }: { experiment: Experiment }) {
  const Demo = labDemos[experiment.slug];

  return (
    <Box component="article">
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
        <Chip size="small" label={experiment.category} />
        {experiment.example ? (
          <ExampleBadge />
        ) : (
          <Chip
            size="small"
            variant="outlined"
            color={experiment.status === 'done' ? 'success' : 'warning'}
            label={experiment.status === 'done' ? '완료' : '진행 중'}
          />
        )}
        {experiment.date && (
          <Typography variant="body2" color="text.secondary" component="span">
            {experiment.date}
          </Typography>
        )}
      </Box>
      <Typography variant="h5" component="h1" sx={{ fontWeight: 700, mb: 1 }}>
        {experiment.title}
      </Typography>
      <Typography color="text.secondary" sx={{ mb: 3 }}>
        {experiment.summary}
      </Typography>

      <Paper variant="outlined" component="section" aria-label="기록" sx={{ p: 3, mb: 3 }}>
        {sections.map((s) => (
          <Box key={s.key} sx={{ '& + &': { mt: 2 } }}>
            <Typography component="h2" variant="subtitle2" color="primary">
              {s.label}
            </Typography>
            <Typography variant="body2" sx={{ whiteSpace: 'pre-line' }}>
              {experiment[s.key]}
            </Typography>
          </Box>
        ))}
      </Paper>

      <RecordExtras experiment={experiment} />

      <Box component="section" aria-labelledby="demo-heading">
        <Typography id="demo-heading" component="h2" variant="subtitle1" sx={{ fontWeight: 700, mb: 1 }}>
          데모
        </Typography>
        {Demo ? (
          <Demo />
        ) : experiment.demoHref ? (
          <Button variant="contained" component={Link} href={experiment.demoHref}>
            샘플 화면에서 보기
          </Button>
        ) : (
          <Typography variant="body2" color="text.secondary">
            아직 데모가 없습니다
          </Typography>
        )}
      </Box>
    </Box>
  );
}
