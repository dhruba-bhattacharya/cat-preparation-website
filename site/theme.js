// the site moved in December 2026: old links go to the same page at the new address
if(location.hostname=='lrdi-for-cat.pages.dev')location.replace('https://my-cat-prep.pages.dev'+location.pathname+location.search+location.hash);
// Runs before the page draws, so there is no flash of the wrong theme.
{const K='lrdi-theme',root=document.documentElement;let m='auto';
try{m=localStorage.getItem(K)||'auto'}catch{}
const put=()=>{if(m=='auto')delete root.dataset.mode;else root.dataset.mode=m};put();
const hostDark=()=>root.dataset.theme?root.dataset.theme=='dark':matchMedia('(prefers-color-scheme: dark)').matches;
window.THEME={get:()=>m,dark:()=>m=='auto'?hostDark():m=='dark',set(x){m=x;put();try{localStorage.setItem(K,x)}catch{}dispatchEvent(new Event('themechange'))}}}
