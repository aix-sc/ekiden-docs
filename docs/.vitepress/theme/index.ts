import DefaultTheme from 'vitepress/theme';
import { inBrowser, useRoute } from 'vitepress';
import { h, watch } from 'vue';
import SiteHeader from './SiteHeader.vue';
import './custom.css';

const localeOf = (path: string) => (path.startsWith('/en/') || path === '/en' ? 'en' : 'ja');

export default {
  extends: DefaultTheme,
  // The same header as v3.ekiden.ai replaces VitePress's own navigation bar (hidden in custom.css).
  Layout: () => h(DefaultTheme.Layout, null, { 'layout-top': () => h(SiteHeader) }),
  setup() {
    if (!inBrowser) return;
    const route = useRoute();
    // Remember the language only when the reader switches it inside the site,
    // so that the redirect on "/" (see config.ts) follows their choice next time.
    watch(
      () => localeOf(route.path),
      (now, before) => {
        if (now === before) return;
        try { localStorage.setItem('ekiden-docs-lang', now); } catch {}
      },
    );
  },
};
