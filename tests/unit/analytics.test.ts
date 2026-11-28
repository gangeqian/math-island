import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import {
  initAnalytics,
  isAnalyticsEnabled,
  loadAnalyticsScript,
  trackEvent,
  trackPage,
} from '../../src/services/analytics';

interface FakeScript {
  src: string;
  async: boolean;
}

describe('匿名统计', () => {
  let appended: FakeScript[];
  let queue: unknown[][];

  beforeEach(() => {
    appended = [];
    queue = [];
    vi.stubGlobal('window', { _hmt: queue });
    vi.stubGlobal('document', {
      head: {
        appendChild: (node: FakeScript) => { appended.push(node); return node; },
      },
      createElement: (tag: string) => {
        expect(tag).toBe('script');
        return { src: '', async: false } as FakeScript;
      },
    });
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('未配置站点 ID 时保持静默，不建队列不加载脚本不上报', () => {
    expect(initAnalytics('')).toBe(false);
    expect(isAnalyticsEnabled()).toBe(false);
    loadAnalyticsScript();
    trackPage('/menu');
    trackEvent('game', 'start', 'L1', 5);
    expect(appended).toHaveLength(0);
    expect(queue).toHaveLength(0);
  });

  it('站点 ID 含非法字符时不启用，避免脚本地址被注入', () => {
    expect(initAnalytics('abc-123.html')).toBe(false);
    expect(isAnalyticsEnabled()).toBe(false);
    loadAnalyticsScript();
    expect(appended).toHaveLength(0);
  });

  it('配置合法 ID 后加载百度统计脚本且只加载一次', () => {
    expect(initAnalytics('abcdef123456')).toBe(true);
    expect(isAnalyticsEnabled()).toBe(true);
    loadAnalyticsScript();
    loadAnalyticsScript();
    expect(appended).toHaveLength(1);
    expect(appended[0].src).toBe('https://hm.baidu.com/hm.js?abcdef123456');
    expect(appended[0].async).toBe(true);
  });

  it('页面浏览上报固定路径，不含用户数据', () => {
    initAnalytics('abcdef123456');
    trackPage('/game');
    expect(queue).toEqual([['_trackPageview', '/game']]);
  });

  it('行为事件按分类、动作、标签、离散值上报', () => {
    initAnalytics('abcdef123456');
    trackEvent('game', 'finish', 'L3', 3);
    expect(queue).toEqual([['_trackEvent', 'game', 'finish', 'L3', 3]]);
  });

  it('事件没有标签和数值时只上报分类与动作', () => {
    initAnalytics('abcdef123456');
    trackEvent('game', 'reset');
    expect(queue).toEqual([['_trackEvent', 'game', 'reset']]);
  });
});
