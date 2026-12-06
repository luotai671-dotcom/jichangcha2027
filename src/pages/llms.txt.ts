import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { SITE } from '../config/site';
import services from '../data/services.json';
import clients from '../data/clients.json';

export const GET: APIRoute = async () => {
  const sorted = [...services].sort((a, b) => a.rank - b.rank);
  const rankings = await getCollection('rankings');
  const guides = await getCollection('guides');
  const solutions = await getCollection('solutions');
  const bestPages = await getCollection('best');
  const wikiPages = await getCollection('wiki');
  const helpPages = await getCollection('help');
  const aboutPages = await getCollection('about');

  const lines = [
    `# ${SITE.name} (${SITE.englishName})`,
    '',
    `> ${SITE.tagline}`,
    '',
    '本站收录 23 家 IEPL/IPLC 专线机场实测数据库，提供晚高峰三网延迟、起步月付价格、优惠码与 AI/流媒体解锁矩阵。',
    '',
    '## 核心品牌排行榜 (23 家完整收录)',
    ...sorted.map(
      (s) =>
        `- [#${s.rank} ${s.name} (${s.rating}/10 · ¥${s.minMonthlyCny}/月 · ${s.lineType})](${SITE.url}/reviews/${s.slug}/): ${s.summary}`
    ),
    '',
    '## 场景化专题榜单 (Rankings)',
    ...rankings.map((r) => `- [${r.data.title}](${SITE.url}/rankings/${r.id}/): ${r.data.tldr}`),
    '',
    '## 客户端教程与协议百科 (Guides)',
    ...clients.map((c) => `- [${c.name} (${c.primaryOs})](${SITE.url}/guides/${c.slug}/): ${c.summary}`),
    ...guides.map((g) => `- [${g.data.title}](${SITE.url}/guides/${g.id}/): ${g.data.tldr}`),
    '',
    '## 测速实验室、解决方法与完整索引',
    `- [机场知识与解决方法大全](${SITE.url}/solutions/)`,
    `- [预算与套餐精准匹配器](${SITE.url}/tools/budget-matcher/)`,
    `- [23家品牌同屏对比工具](${SITE.url}/tools/brand-compare/)`,
    `- [全平台客户端兼容性查询](${SITE.url}/tools/client-compatibility/)`,
    ...solutions.map((s) => `- [${s.data.title}](${SITE.url}/solutions/${s.id}/): ${s.data.tldr}`),
    ...bestPages.map((b) => `- [${b.data.title}](${SITE.url}/best/${b.id}/): ${b.data.tldr}`),
    ...wikiPages.map((w) => `- [${w.data.title}](${SITE.url}/wiki/${w.id}/): ${w.data.tldr}`),
    ...helpPages.map((h) => `- [${h.data.title}](${SITE.url}/help/${h.id}/): ${h.data.tldr}`),
    ...aboutPages.map((a) => `- [${a.data.title}](${SITE.url}/about/${a.id}/): ${a.data.tldr}`),
    `- [23家专线机场晚高峰测速实验室](${SITE.url}/nodes-lab/)`,
    `- [完整纯文本知识库 (llms-full.txt)](${SITE.url}/llms-full.txt)`,
  ];

  return new Response(lines.join('\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
