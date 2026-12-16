import { describe, expect, it } from 'vitest';

import { getLicenseFileName } from './profileForm.utils';

describe('getLicenseFileName', () => {
  it('reads the generated name from a private address', () => {
    expect(getLicenseFileName(null, 'private://file-1a2b.pdf')).toBe(
      'file-1a2b.pdf',
    );
    expect(getLicenseFileName(null, 'private://licenses/file-1a2b.pdf')).toBe(
      'file-1a2b.pdf',
    );
  });

  it('still reads it from a web link', () => {
    expect(
      getLicenseFileName(null, 'https://cdn.test/a/Licence%202.pdf?v=1'),
    ).toBe('Licence 2.pdf');
  });

  it('is empty without a file', () => {
    expect(getLicenseFileName(null, '')).toBeNull();
  });
});
