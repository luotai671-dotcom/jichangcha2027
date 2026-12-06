import services from '../../src/data/services.json';
import affiliatesConfig from '../../src/data/affiliates.json';

interface AffiliateTarget {
  url: string;
  weight: number;
}

interface AffiliateRoute {
  label: string;
  mode: string;
  targets: AffiliateTarget[];
}

function pickWeightedTarget(targets: AffiliateTarget[]): string | null {
  if (!targets || targets.length === 0) return null;
  if (targets.length === 1) return targets[0].url;

  const totalWeight = targets.reduce((sum, item) => sum + Math.max(0, item.weight), 0);
  if (totalWeight <= 0) return targets[0].url;

  let threshold = Math.random() * totalWeight;
  for (const item of targets) {
    threshold -= Math.max(0, item.weight);
    if (threshold <= 0) {
      return item.url;
    }
  }
  return targets[targets.length - 1].url;
}

export const onRequestGet = async (context: {
  params: { slug?: string };
  request: Request;
}): Promise<Response> => {
  const slug = (context.params.slug || '').trim().toLowerCase();

  // 1. Direct match from services.json (single source of truth for all 23 brands)
  const service = services.find((s) => s.slug.toLowerCase() === slug);
  if (service) {
    return new Response(null, {
      status: 302,
      headers: {
        Location: service.url,
        'Cache-Control': 'no-store, no-cache, must-revalidate, proxy-revalidate',
        'X-Robots-Tag': 'noindex, nofollow',
        'Referrer-Policy': 'no-referrer',
      },
    });
  }

  // 2. Fallback to weighted pool routes in affiliates.json
  const routes = affiliatesConfig.routes as Record<string, AffiliateRoute>;
  const route = routes[slug];
  const targetUrl = route ? pickWeightedTarget(route.targets) : null;
  const destination = targetUrl || affiliatesConfig.fallbackUrl;

  return new Response(null, {
    status: 302,
    headers: {
      Location: destination,
      'Cache-Control': 'no-store, no-cache, must-revalidate, proxy-revalidate',
      'X-Robots-Tag': 'noindex, nofollow',
      'Referrer-Policy': 'no-referrer',
    },
  });
};
