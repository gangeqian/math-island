import { describe, expect, it } from 'vitest';
import { accessoryIconSvg, rabbitSvg } from '../../src/art/svg';
import type { Outfit } from '../../src/core/types';
import { CORE_SLOTS } from '../../src/services/chest';

function countMatches(source: string, pattern: RegExp): number {
  return source.match(pattern)?.length ?? 0;
}

const fullOutfit: Outfit = {
  hat: { slot: 'hat', colorName: '蜜桃粉', label: '蜜桃粉帽子' },
  clothes: { slot: 'clothes', colorName: '晴空蓝', label: '晴空蓝衣服' },
  pants: { slot: 'pants', colorName: '阳光金', label: '阳光金裤子' },
  skirt: { slot: 'skirt', colorName: '葡萄紫', label: '葡萄紫裙子' },
  shoes: { slot: 'shoes', colorName: '薄荷绿', label: '薄荷绿鞋子' },
};

describe('小兔子饰品穿戴', () => {
  it('没有饰品时保持原始兔子，不渲染任何装饰层', () => {
    const svg = rabbitSvg('idle', {});
    expect(countMatches(svg, /class="acc acc-/g)).toBe(0);
  });

  it('五个核心部位各渲染一层，互不遗漏', () => {
    const svg = rabbitSvg('happy', fullOutfit);
    for (const slot of CORE_SLOTS) {
      expect(svg).toContain(`class="acc acc-${slot}"`);
    }
    expect(countMatches(svg, /class="acc acc-/g)).toBe(5);
  });

  it('扩展部位领结、眼镜、背包也能渲染', () => {
    const svg = rabbitSvg('idle', {
      bowtie: { slot: 'bowtie', colorName: '阳光金', label: '阳光金领结' },
      glasses: { slot: 'glasses', colorName: '晴空蓝', label: '晴空蓝眼镜' },
      backpack: { slot: 'backpack', colorName: '薄荷绿', label: '薄荷绿背包' },
    });
    expect(svg).toContain('class="acc acc-bowtie"');
    expect(svg).toContain('class="acc acc-glasses"');
    expect(svg).toContain('class="acc acc-backpack"');
  });

  it('只穿戴单个部位时只渲染对应装饰层', () => {
    const svg = rabbitSvg('idle', { hat: fullOutfit.hat });
    expect(svg).toContain('class="acc acc-hat"');
    expect(svg).not.toContain('class="acc acc-shoes"');
  });

  it('替换同部位饰品时颜色跟随新饰品，旧颜色不再出现', () => {
    const before = rabbitSvg('idle', { clothes: fullOutfit.clothes });
    expect(before).toContain('#63B8F0'); // 晴空蓝
    const after = rabbitSvg('idle', {
      clothes: { slot: 'clothes', colorName: '珊瑚橙', label: '珊瑚橙衣服' },
    });
    expect(after).toContain('#FF9F6B'); // 珊瑚橙
    expect(after).not.toContain('#63B8F0');
  });

  it('每种饰品图标都是完整可用的 SVG', () => {
    for (const slot of ['hat', 'clothes', 'pants', 'skirt', 'shoes', 'bowtie', 'glasses', 'backpack'] as const) {
      const icon = accessoryIconSvg(slot, '蜜桃粉');
      expect(icon.startsWith('<svg')).toBe(true);
      expect(icon).toContain('</svg>');
      expect(icon).toContain('class="accessory-icon"');
    }
  });

  it('王冠、长项链、发卡、手提包、长辫各自渲染独立装饰层', () => {
    const svg = rabbitSvg('idle', {
      crown: { slot: 'crown', colorName: '阳光金', label: '阳光金王冠' },
      necklace: { slot: 'necklace', colorName: '蜜桃粉', label: '蜜桃粉长项链' },
      hairpin: { slot: 'hairpin', colorName: '葡萄紫', label: '葡萄紫发卡' },
      handbag: { slot: 'handbag', colorName: '珊瑚橙', label: '珊瑚橙手提包' },
      braid: { slot: 'braid', colorName: '晴空蓝', label: '晴空蓝长辫' },
    });
    for (const slot of ['crown', 'necklace', 'hairpin', 'handbag', 'braid']) {
      expect(svg).toContain(`class="acc acc-${slot}"`);
    }
    expect(countMatches(svg, /class="acc acc-/g)).toBe(5);
  });

  it('五种新饰品图标与书桌背包图标一样都是完整 SVG', () => {
    for (const slot of ['crown', 'necklace', 'hairpin', 'handbag', 'braid'] as const) {
      const icon = accessoryIconSvg(slot, '阳光金');
      expect(icon.startsWith('<svg')).toBe(true);
      expect(icon).toContain('</svg>');
      expect(icon).toContain('class="accessory-icon"');
    }
  });

  it('发箍、围巾、手套各自渲染独立装饰层', () => {
    const svg = rabbitSvg('idle', {
      headband: { slot: 'headband', colorName: '蜜桃粉', label: '蜜桃粉发箍' },
      scarf: { slot: 'scarf', colorName: '晴空蓝', label: '晴空蓝围巾' },
      gloves: { slot: 'gloves', colorName: '阳光金', label: '阳光金手套' },
    });
    for (const slot of ['headband', 'scarf', 'gloves']) {
      expect(svg).toContain(`class="acc acc-${slot}"`);
    }
    expect(countMatches(svg, /class="acc acc-/g)).toBe(3);
  });

  it('发箍、围巾、手套图标都是完整 SVG，不再误画成长辫', () => {
    for (const slot of ['headband', 'scarf', 'gloves'] as const) {
      const icon = accessoryIconSvg(slot, '葡萄紫');
      expect(icon.startsWith('<svg')).toBe(true);
      expect(icon).toContain('</svg>');
      expect(icon).toContain('class="accessory-icon"');
      expect(icon).not.toContain('class="acc acc-braid"');
    }
  });
});
