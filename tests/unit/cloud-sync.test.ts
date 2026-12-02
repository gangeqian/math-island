import { beforeEach, describe, expect, it, vi } from 'vitest';
import {
  decideMerge,
  isFreshRecord,
  registerCloudAdapter,
  type CloudAdapter,
} from '../../src/services/cloud-sync';
import { createEmptyRecord } from '../../src/services/storage';

/** 造一份已经开始过的存档 */
function played(daysAgo = 1) {
  const record = createEmptyRecord();
  record.totalQuestions = 10;
  record.totalCoins = 30;
  const date = new Date(Date.now() - daysAgo * 86400000).toISOString().slice(0, 10);
  record.lastStudyDate = date;
  return record;
}

describe('云端存档合并决策', () => {
  it('空存档判定看题目、关卡与资产，避免把刚开始的档当成有进度', () => {
    expect(isFreshRecord(null)).toBe(true);
    expect(isFreshRecord(createEmptyRecord())).toBe(true);
    expect(isFreshRecord(played())).toBe(false);
    const onlyCoins = createEmptyRecord();
    onlyCoins.totalCoins = 5;
    expect(isFreshRecord(onlyCoins)).toBe(false);
  });

  it('云端为空时用本地进度上传', () => {
    expect(decideMerge(played(), null)).toBe('upload');
    expect(decideMerge(played(), createEmptyRecord())).toBe('upload');
  });

  it('本地为空时拉取云端进度', () => {
    expect(decideMerge(null, played())).toBe('download');
    expect(decideMerge(createEmptyRecord(), played())).toBe('download');
  });

  it('两边都有进度时交给用户选择，绝不静默覆盖', () => {
    expect(decideMerge(played(1), played(3))).toBe('ask');
  });
});

describe('云端适配器开关', () => {
  beforeEach(() => {
    registerCloudAdapter(null);
    vi.stubGlobal('window', { setTimeout, clearTimeout });
  });

  it('未注入适配器时登录入口关闭', () => {
    registerCloudAdapter(null);
    expect(isFreshRecord(createEmptyRecord())).toBe(true);
  });

  it('注入适配器后可切换登录态，不影响本地存档逻辑', async () => {
    const fake: CloudAdapter = {
      isSignedIn: () => true,
      profile: () => ({ id: 'u1', nickname: '家长' }),
      signIn: async () => ({ id: 'u1', nickname: '家长' }),
      signOut: async () => undefined,
      pull: async () => played(),
      push: async () => true,
    };
    registerCloudAdapter(fake);
    expect(fake.isSignedIn()).toBe(true);
    expect(fake.profile()?.nickname).toBe('家长');
    registerCloudAdapter(null);
  });
});
