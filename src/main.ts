import './styles/global.css';
import './styles/game.css';
import './styles/responsive.css';
import { GameManager } from './core/game-manager';
import { initAnalytics, loadAnalyticsScript, trackPage } from './services/analytics';

const root = document.getElementById('app');
if (!root) throw new Error('页面缺少 #app 容器');

// 匿名统计：未配置统计 ID 时 initAnalytics 返回 false，后续全部静默
if (initAnalytics(import.meta.env.VITE_ANALYTICS_ID)) {
  loadAnalyticsScript();
  trackPage('/menu');
}

const game = new GameManager(root);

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
