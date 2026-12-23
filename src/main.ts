import './styles/global.css';
import './styles/game.css';
import './styles/responsive.css';
import './styles/beach.css';
import './styles/jungle.css';
import './styles/ocean.css';
import { GameManager } from './core/game-manager';
import { initAnalytics, loadAnalyticsScript, trackPage } from './services/analytics';
import type { CloudAdapter } from './services/cloud-sync';

/**
 * 云平台接入点：WorkBuddy 网站应用开启云服务后，把实现挂到 window.__mathIslandCloud，
 * 游戏启动时读取并接入。未挂载时保持纯本地模式。
 */
declare global {
  interface Window {
    __mathIslandCloud?: CloudAdapter;
  }
}

const root = document.getElementById('app');
if (!root) throw new Error('页面缺少 #app 容器');

// 匿名统计：未配置统计 ID 时 initAnalytics 返回 false，后续全部静默
if (initAnalytics(import.meta.env.VITE_ANALYTICS_ID)) {
  loadAnalyticsScript();
  trackPage('/menu');
}

const game = new GameManager(root);

// 云平台适配器由宿主页面在脚本加载前注入；检测到就接入账号与云同步
if (window.__mathIslandCloud) game.attachCloud(window.__mathIslandCloud);

if ('serviceWorker' in navigator && import.meta.env.PROD) {
  let refreshing = false;
  const reloadForNewVersion = (): void => {
    if (refreshing) return;
    refreshing = true;
    window.location.reload();
  };
  navigator.serviceWorker.addEventListener('message', (event) => {
    if (event.data && event.data.type === 'NEW_VERSION') reloadForNewVersion();
  });
  window.addEventListener('load', () => {
    void navigator.serviceWorker.register('./sw.js').catch(() => undefined);
  });
}

window.addEventListener('beforeunload', () => game.dispose());
