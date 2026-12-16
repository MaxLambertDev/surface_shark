export const dynamic='force-static';
export default function robots(){const base=process.env.NEXT_PUBLIC_SITE_URL;const enabled=process.env.NEXT_PUBLIC_ENABLE_INDEXING==='true'&&base;return {rules:{userAgent:'*',...(enabled?{allow:'/'}:{disallow:'/'})},...(enabled?{sitemap:new URL('/sitemap.xml',base).href}:{})};}
