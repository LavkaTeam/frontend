import { describe, expect, it } from 'vitest';

import { buildSiteConfig, fillSiteTokens } from './site';

describe('buildSiteConfig', () => {
  it('derives every address from the domain', () => {
    expect(buildSiteConfig({ VITE_SITE_DOMAIN: 'example.com' })).toEqual({
      SITE_DOMAIN: 'example.com',
      SITE_URL: 'https://example.com',
      SUPPORT_EMAIL: 'support@example.com',
      PLATFORM_URL: 'https://app.example.com',
      DEMO_URL: 'https://demo.example.com',
      LANDING_URL: 'https://example.com',
    });
  });

  it('accepts the domain written as a URL', () => {
    for (const written of [
      'https://example.com/',
      'www.example.com',
      '  HTTPS://WWW.Example.com/path ',
      'example.com:443',
      'example.com.',
    ]) {
      expect(buildSiteConfig({ VITE_SITE_DOMAIN: written }).SITE_DOMAIN).toBe(
        'example.com',
      );
    }
  });

  it('prefers explicit addresses and trims them', () => {
    const config = buildSiteConfig({
      VITE_SITE_DOMAIN: 'example.com',
      VITE_PLATFORM_URL: ' https://platform.vercel.app/ ',
      VITE_DEMO_URL: 'https://demo.vercel.app',
      VITE_LANDING_URL: 'https://landing.vercel.app',
    });

    expect(config.PLATFORM_URL).toBe('https://platform.vercel.app');
    expect(config.DEMO_URL).toBe('https://demo.vercel.app');
    expect(config.LANDING_URL).toBe('https://landing.vercel.app');
  });

  it('still reads the old name of the platform address', () => {
    expect(
      buildSiteConfig({ VITE_PROD_URL: 'https://old.example' }).PLATFORM_URL,
    ).toBe('https://old.example');
  });

  it('has a support address but no links without variables', () => {
    const config = buildSiteConfig({ VITE_SITE_DOMAIN: ' ' });

    expect(config.SUPPORT_EMAIL).toBe('support@b2bar.tech');
    expect(config.PLATFORM_URL).toBeUndefined();
    expect(config.DEMO_URL).toBeUndefined();
    expect(config.LANDING_URL).toBeUndefined();
  });
});

describe('fillSiteTokens', () => {
  const config = buildSiteConfig({ VITE_SITE_DOMAIN: 'example.com' });

  it('replaces known tokens', () => {
    expect(fillSiteTokens('{{SUPPORT_EMAIL}} on {{SITE_DOMAIN}}', config)).toBe(
      'support@example.com on example.com',
    );
  });

  it('leaves unknown and unset tokens as written', () => {
    const unset = buildSiteConfig({});

    expect(fillSiteTokens('{{NOPE}} {{toString}} {{DEMO_URL}}', unset)).toBe(
      '{{NOPE}} {{toString}} {{DEMO_URL}}',
    );
  });
});
