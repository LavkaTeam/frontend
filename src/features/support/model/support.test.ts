import { describe, expect, it } from 'vitest';

import { buildFeedbackFormData } from '@/api/support';
import { createSupportSchema } from '@/schemas/supportSchema';

import { getAttachmentLabels } from './attachmentLabels';
import { validateAttachments } from './attachments';
import { getPastedImages } from './clipboard';
import { DEFAULT_SUPPORT_CONFIG, getAttachmentHint } from './config';
import { resolvePageUrl } from './pageUrl';
import { SEND_FAILED_MESSAGE, toSubmitFailure } from './submitError';

const config = DEFAULT_SUPPORT_CONFIG;

const file = (name: string, type: string, size = 10) =>
  new File([new Uint8Array(size)], name, { type });

describe('support schema', () => {
  const schema = createSupportSchema({
    messageMinLength: 5,
    messageMaxLength: 8,
  });
  const messageFor = (email: string, message: string) => {
    const result = schema.safeParse({ email, message, website: '' });

    return result.success ? '' : result.error.issues[0].message;
  };

  it('checks the email', () => {
    expect(messageFor('', 'hello')).toBe('Email is required');
    expect(messageFor('nope', 'hello')).toBe(
      'Please enter a valid email address',
    );
  });

  it('takes the message limits from the config, after trimming', () => {
    expect(messageFor('a@b.co', '   ')).toBe('Message is required');
    expect(messageFor('a@b.co', '  hi  ')).toContain('at least 5');
    expect(messageFor('a@b.co', 'x'.repeat(9))).toContain('at most 8');
    expect(messageFor(' a@b.co ', ' hello ')).toBe('');
  });
});

describe('attachments', () => {
  it('rejects a wrong type and a big file, keeping the good ones', () => {
    const { accepted, errors } = validateAttachments(
      [
        file('screenshot.heic', 'image/heic'),
        file('photo.jpg', 'image/jpeg', config.maxAttachmentBytes + 1),
        file('ok.png', 'image/png'),
      ],
      0,
      config,
    );

    expect(accepted.map((item) => item.name)).toEqual(['ok.png']);
    expect(errors).toEqual([
      'screenshot.heic: only JPG, PNG and WebP images are supported',
      'photo.jpg is larger than 5 MB',
    ]);
  });

  it('counts the files already attached', () => {
    const { accepted, errors } = validateAttachments(
      [file('a.png', 'image/png'), file('b.png', 'image/png')],
      2,
      config,
    );

    expect(accepted).toHaveLength(1);
    expect(errors).toEqual(['You can attach up to 3 images']);
  });

  it('words the hint from the config', () => {
    expect(
      getAttachmentHint({ ...config, maxAttachmentBytes: 2 * 1_048_576 }),
    ).toBe('Up to 3 images, JPG, PNG or WebP, 2 MB each');
  });
});

describe('pasted and chosen files', () => {
  it('takes only images from the clipboard', () => {
    expect(
      getPastedImages([
        file('image.png', 'image/png'),
        file('a.pdf', 'application/pdf'),
      ]).map((item) => item.name),
    ).toEqual(['image.png']);
  });

  it('numbers repeated names only', () => {
    expect(getAttachmentLabels(['image.png', 'a.png', 'image.png'])).toEqual([
      'image.png (1)',
      'a.png',
      'image.png (3)',
    ]);
  });
});

describe('page url', () => {
  it('drops tokens of the address', () => {
    expect(
      resolvePageUrl(
        `?from=${encodeURIComponent('/reset-password?token=abc&x=1')}`,
        '',
        'https://b2bar.tech',
      ),
    ).toBe('/reset-password?x=1');
  });

  const origin = 'https://b2bar.tech';

  it('takes a path of this site from ?from=', () => {
    expect(resolvePageUrl('?from=/orders/1', '', origin)).toBe('/orders/1');
  });

  it.each(['//evil.com', 'https://evil.com', '/a b', `/${'x'.repeat(300)}`])(
    'ignores %s',
    (from) => {
      expect(
        resolvePageUrl(`?from=${encodeURIComponent(from)}`, '', origin),
      ).toBeUndefined();
    },
  );

  it('falls back to a same-origin referrer only', () => {
    expect(resolvePageUrl('', `${origin}/cart?x=1`, origin)).toBe('/cart?x=1');
    expect(
      resolvePageUrl('', 'https://google.com/search', origin),
    ).toBeUndefined();
  });
});

describe('form data', () => {
  it('has a JSON part "data" with an empty honeypot, and the files', async () => {
    const form = buildFeedbackFormData({
      email: 'a@b.co',
      message: 'hello there',
      website: '',
      files: [file('one.png', 'image/png'), file('two.png', 'image/png')],
    });
    const data = form.get('data') as Blob;

    expect(data.type).toBe('application/json');
    expect(JSON.parse(await data.text())).toEqual({
      email: 'a@b.co',
      message: 'hello there',
      website: '',
    });
    expect(form.getAll('files').map((item) => (item as File).name)).toEqual([
      'one.png',
      'two.png',
    ]);
  });
});

describe('submit errors', () => {
  const fail = (error: unknown) => toSubmitFailure(error, config);

  it('puts a validation map under the fields', () => {
    expect(fail({ status: 400, message: 'Too short' })).toEqual({
      kind: 'fields',
    });
  });

  it('names the file of an attachment error', () => {
    expect(
      fail({
        status: 413,
        code: 'ATTACHMENT_TOO_LARGE',
        details: { fileName: 'big.png', maxBytes: 2_097_152 },
      }),
    ).toEqual({ kind: 'attachments', message: 'big.png is larger than 2 MB' });
    expect(
      fail({
        status: 415,
        code: 'UNSUPPORTED_ATTACHMENT_TYPE',
        details: { fileName: 'a.svg' },
      }),
    ).toEqual({
      kind: 'attachments',
      message: 'a.svg: only JPG, PNG and WebP images are supported',
    });
    expect(
      fail({ status: 400, code: 'TOO_MANY_ATTACHMENTS', details: { max: 3 } }),
    ).toEqual({
      kind: 'attachments',
      message: 'You can attach up to 3 images',
    });
  });

  it('handles the rate limit and a switched off form', () => {
    expect(
      fail({
        status: 429,
        code: 'TOO_MANY_REQUESTS',
        details: { retryAfterSeconds: 90 },
      }),
    ).toEqual({ kind: 'rateLimit', seconds: 90 });
    expect(fail({ status: 503, code: 'SUPPORT_DISABLED' })).toEqual({
      kind: 'disabled',
    });
  });

  it('words upload, network and server failures', () => {
    expect(fail({ status: 502, code: 'ATTACHMENT_UPLOAD_FAILED' })).toEqual({
      kind: 'banner',
      message: 'We could not save the attachment. Please try again.',
    });
    for (const error of [new TypeError('offline'), { status: 500 }]) {
      expect(fail(error)).toEqual({
        kind: 'banner',
        message: SEND_FAILED_MESSAGE,
      });
    }
  });

  it('shows the backend text for an unknown code', () => {
    expect(
      fail({ status: 403, code: 'DEMO_READ_ONLY', error: 'Read only here' }),
    ).toEqual({ kind: 'banner', message: 'Read only here' });
  });
});
