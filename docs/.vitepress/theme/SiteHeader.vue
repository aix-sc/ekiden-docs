<script setup lang="ts">
// The v3.ekiden.ai header, as on the site (aix-sc/ekiden-ai-v3 packages/web/src/App.vue and packages/cli/site/index.html):
// brand, home, mcp+cli, research, docs (this site), the language switch and signin. Links go to v3.ekiden.ai.
import { useRoute, useRouter } from 'vitepress';
import { computed } from 'vue';

const SITE = 'https://v3.ekiden.ai';
const route = useRoute();
const router = useRouter();
const lang = computed(() => (route.path.startsWith('/en/') || route.path === '/en' ? 'en' : 'ja'));

function setLang(l: 'ja' | 'en'): void {
  if (l === lang.value) return;
  try { localStorage.setItem('ekiden-docs-lang', l); } catch { /* storage unavailable */ }
  router.go(l === 'en' ? '/en/' : '/');
}
</script>

<template>
  <header class="ek-bar">
    <div class="ek-wrap ek-bar__in">
      <a class="ek-brand" :href="`${SITE}/`"><img class="ek-brand__logo" src="/favicon.svg" width="24" height="24" alt=""><span class="ek-brand__text">EKIDEN.AI <span class="ek-mono">v3</span></span></a>
      <nav class="ek-mono">
        <a class="ek-nav__home" :href="`${SITE}/`">home</a>
        <a :href="`${SITE}/mcp/`">mcp+cli</a>
        <a :href="`${SITE}/research/`">research</a>
        <a class="ek-nav__docs" :href="lang === 'en' ? '/en/' : '/'" aria-current="page">docs</a>
        <span class="ek-lang" role="group" aria-label="Language">
          <button
            v-for="l in (['ja', 'en'] as const)"
            :key="l"
            type="button"
            :aria-pressed="lang === l"
            @click="setLang(l)"
          >{{ l.toUpperCase() }}</button>
        </span>
        <a class="ek-nav__account" :href="`${SITE}/signin`">signin</a>
      </nav>
    </div>
  </header>
</template>
