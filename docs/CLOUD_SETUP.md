# 云服务接入说明

这份文档说明如何把《数字探险岛》接入 WorkBuddy 网站应用的云服务，实现微信登录与云端存档。代码已经把数据层和界面入口准备好，接入方只需要提供一个适配器对象。

## 现状

- 未接入云服务时：游戏是纯前端离线应用，登录入口不显示，行为与之前完全一致。
- 接入后：首页顶栏出现微信登录按钮；登录后变成带昵称的用户牌，进度自动存云端；换设备扫码登录即恢复。
- 不强制登录：不登录的游客照常玩，数据仍存本机，沿用存档码与文件备份。

## 接入契约

游戏在启动时读取 `window.__mathIslandCloud`。只要在加载游戏脚本之前，把这个全局变量设成符合下面接口的对象，账号与云同步就会自动启用。

```ts
interface CloudAdapter {
  isSignedIn(): boolean;                       // 当前是否已登录
  profile(): { id: string; nickname: string; avatarUrl?: string } | null;  // 已登录时的用户资料
  signIn(): Promise<profile | null>;            // 触发微信扫码登录，取消返回 null
  signOut(): Promise<void>;                    // 退出登录
  pull(): Promise<LearningRecord | null>;      // 拉取当前账号的存档，无存档返回 null
  push(record: LearningRecord): Promise<boolean>; // 保存存档到云端，返回是否成功
}
```

要点：

- `LearningRecord` 是同一份结构，源码在 `src/core/types.ts`，本地存档与云端存档共用，不需要转换。
- `push` 由游戏在存档变化后防抖调用（约 1.5 秒合并一次），不是每题都请求；本地始终先写成功，云失败不影响游玩。
- `profile` 里的昵称只用于首页展示，游戏不采集手机号，也不把昵称写进学习记录。
- 广告法与儿童隐私：不要接入手机号登录，只用微信扫码或 WorkBuddy 统一登录。

## 在 WorkBuddy 工作台里的操作

1. 把本项目作为网站应用打开，在应用标题旁点「云服务」，开启云数据库与身份认证。
2. 身份认证里开启微信登录（或 WorkBuddy 统一登录）。开启登录方式只是允许使用，还需要在页面里放登录入口，本项目的入口已经写好，适配器注入后会自动出现。
3. 建一张数据表保存存档，每条记录以用户 id 为主键，字段为一个 JSON 字符串，存放整个 `LearningRecord`。权限设为「仅本人可读写自己那条」。
4. 让 WorkBuddy 生成一段初始化脚本，实现上面的 `CloudAdapter` 六个方法：
   - `signIn` 调云服务的微信登录接口，登录后把用户资料交给游戏；
   - `pull` 按当前用户 id 读数据表，没有记录返回 null；
   - `push` 把存档写回当前用户 id 那条记录；
   - `signOut` 调云服务的退出登录。
5. 把这段脚本放在游戏脚本之前执行，并把适配器对象赋给 `window.__mathIslandCloud`。可以这样对 WorkBuddy 描述：

> 这是数字探险岛游戏。请接入云服务：用微信扫码登录，不采集手机号。登录后把玩家的完整学习记录（LearningRecord）按用户 id 存到云数据库，仅本人可读写。把实现挂到 window.__mathIslandCloud，符合 cloud-sync.ts 里的 CloudAdapter 接口，在游戏脚本加载前注入。未登录时游戏照常离线运行。

## 合并规则

登录对齐存档时遵循以下规则，代码在 `src/services/cloud-sync.ts` 的 `decideMerge`：

| 本机进度 | 云端进度 | 处理 |
|---|---|---|
| 有 | 无 | 上传本机进度到云端 |
| 无 | 有 | 拉取云端进度覆盖本机 |
| 有 | 有 | 弹窗让家长选，默认不覆盖 |
| 无 | 无 | 空档，各自独立 |

## 链接

从静态轻量发布升级为网站应用后，链接是否保留原分享地址取决于 WorkBuddy 平台。发布时以平台给出的新链接为准，无需改代码。
