import { describe, expect, it } from 'vitest';
import { spaceOf } from '@/lib/api/hooks';
import type { Access } from '@/lib/api/types';

const access = {
  access: 'approved',
  runtime: 'gvisor',
  reason: null,
  note: null,
  requested_at: null,
  decided_at: null,
};

describe('spaceOf', () => {
  it('reads the container space when the API sends it', () => {
    expect(spaceOf({ ...access, space: 'moving', vcluster: 'ready' } as Access)).toBe('moving');
  });

  it('falls back to the deprecated vcluster from an API without space', () => {
    expect(spaceOf({ ...access, vcluster: 'creating' } as Access)).toBe('creating');
  });
});
