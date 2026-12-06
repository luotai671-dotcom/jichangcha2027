import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { SITE } from '../config/site';
import services from '../data/services.json';

export const GET: APIRoute = async () => {
  const sorted = [...services].sort((a, b) => a.rank - b.rank);
  const rankings = await getCollection('rankings');
  const guides = await getCollection('guides');

  const sections: string[] = [
    `# ${SITE.name} (${SITE.englishName}) — 完整结构化知识索引`,
    `URL: ${SITE.url}`,
    `方法论版本: ${SITE.methodologyVersion}`,
    '',
    '---',
    '## 一、23 家专线机场实时排名与测速数据库',
    ...sorted.map(
      (s) =>
        `- Rank #${s.rank} ${s.name} | 评分 ${s.rating}/10 | 线路: ${s.lineType} | 协议: ${s.protocols.join('/')} | 起步: ¥${s.minMonthlyCny}/月 (${s.trafficGb}GB) | 优惠码: ${s.promoCode || '无'} | 三网延迟: ${s.telecomMs}/${s.unicomMs}/${s.mobileMs}ms | 峰值: ${s.peakMbps}Mbps | URL: ${SITE.url}/reviews/${s.slug}/`
    ),
    '',
    '---',
    '## 二、场景化榜单',
    ...rankings.map((r) => `### ${r.data.title}\nURL: ${SITE.url}/rankings/${r.id}/\nTL;DR: ${r.data.tldr}\n`),
    '---',
    '## 三、客户端与协议科普教程',
    ...guides.map((g) => `### ${g.data.title}\nURL: ${SITE.url}/guides/${g.id}/\nTL;DR: ${g.data.tldr}\n`),
  ];

  return new Response(sections.join('\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
