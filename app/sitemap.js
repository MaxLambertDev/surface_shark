import {pages} from '../content.mjs';
export const dynamic='force-static';
export default function sitemap(){const base=process.env.NEXT_PUBLIC_SITE_URL;if(!base||process.env.NEXT_PUBLIC_ENABLE_INDEXING!=='true')return [];return Object.keys(pages).filter(p=>!p.startsWith('service-areas/')&&!p.startsWith('blog/')&&!['quote','gallery','privacy','privacy-policy','terms'].includes(p)).map(p=>({url:new URL('/'+(p?p+'/':''),base).href}));}
