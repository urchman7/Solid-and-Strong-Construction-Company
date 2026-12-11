import { DEFAULT_FAQS, HERO_ENGINEER_BANNER_PATH } from '../data/defaultData';
import type { GalleryItem, PageRoute, ProjectItem, SiteConfig } from '../types';

const ROUTE_PATHS: Record<PageRoute, string> = {
  home: '/',
  about: '/about',
  services: '/services',
  projects: '/projects',
  gallery: '/gallery',
  map: '/site-map',
  updates: '/updates',
  faq: '/faq',
  contact: '/contact',
  admin: '/#admin',
};

const ROUTE_BREADCRUMB_LABELS: Record<PageRoute, string> = {
  home: 'Home',
  about: 'About Us',
  services: 'Engineering Services',
  projects: 'Projects Portfolio',
  gallery: 'Photo & Video Gallery',
  map: 'Site Map',
  updates: 'Site Updates & News',
  faq: 'FAQs',
  contact: 'Contact Us',
  admin: 'Admin Portal',
};

export function getRoutePath(route: PageRoute): string {
  return ROUTE_PATHS[route] ?? '/';
}

export function getRouteFromLocation(): PageRoute {
  if (typeof window === 'undefined') return 'home';
  if (window.location.hash === '#admin') return 'admin';
  const normalized = window.location.pathname.replace(/\/+$/, '') || '/';
  const match = (Object.entries(ROUTE_PATHS) as [PageRoute, string][]).find(
    ([route, path]) => route !== 'admin' && path === normalized
  );
  return match ? match[0] : 'home';
}

function setMetaTag(attrName: 'name' | 'property', key: string, content: string) {
  let el = document.head.querySelector(`meta[${attrName}="${key}"]`) as HTMLMetaElement | null;
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attrName, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function setCanonicalLink(url: string) {
  let link = document.head.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', url);
}

export function applyRouteSeo({
  route,
  siteConfig,
  projects,
  galleryItems,
}: {
  route: PageRoute;
  siteConfig: SiteConfig;
  projects: ProjectItem[];
  galleryItems: GalleryItem[];
}) {
  if (typeof document === 'undefined' || typeof window === 'undefined') return;

  const origin = window.location.origin;
  const routePath = getRoutePath(route);
  const canonicalUrl = route === 'home' ? `${origin}/` : `${origin}${routePath}`;
  const ogImageUrl = `${origin}${HERO_ENGINEER_BANNER_PATH}`;

  const metaByRoute: Record<PageRoute, { title: string; description: string }> = {
    home: {
      title: siteConfig.seoTitle || "Solid & Strong's Construction | Civil & Building Works",
      description:
        siteConfig.seoDescription ||
        "Solid and Strong's Construction Company Limited builds commercial towers, residential duplexes, estates, and civil infrastructure across Nigeria.",
    },
    about: {
      title: "About Us & Leadership | Solid & Strong's Construction",
      description: `Founded in 2008 (${siteConfig.rcNumber}), Solid & Strong's Construction delivers COREN-supervised commercial, residential, and civil builds across Nigeria.`,
    },
    services: {
      title: "Civil & Building Services | Solid & Strong's Construction",
      description:
        'Commercial towers, residential duplexes, gated estates, bridges, industrial steel halls, and transparent Naira BOQ engineering across Nigeria.',
    },
    projects: {
      title: "Concluded & Ongoing Projects | Solid & Strong's Construction",
      description: `Browse ${projects.length} concluded and ongoing commercial, residential, industrial steel, and civil viaduct projects across Lagos, Abuja, and Rivers.`,
    },
    gallery: {
      title: "Photo & Video Gallery | Solid & Strong's Construction",
      description:
        'Explore site inspection photographs, aerial drone construction reels, steel portal framing, and residential duplex finishes.',
    },
    map: {
      title: "Interactive Construction Site Map | Solid & Strong's",
      description:
        'Inspect active and concluded construction site coordinates, progress percentages, and project specifications across Nigeria.',
    },
    updates: {
      title: "Site Updates & Engineering News | Solid & Strong's",
      description:
        'Read construction milestones, structural engineering updates, HSE audits, and active site progress dispatches from our directors.',
    },
    faq: {
      title: "Construction FAQs & BOQ Guide | Solid & Strong's",
      description:
        'Answers on Naira (₦) construction pricing, Bills of Quantities, COREN structural quality testing, building permits, and diaspora project tracking.',
    },
    contact: {
      title: "Contact & Request a Quote | Solid & Strong's Construction",
      description:
        'Request a structural consultation, Naira BOQ estimate, or site inspection directly with our Victoria Island, Lagos engineering desk.',
    },
    admin: {
      title: "Admin Portal | Solid & Strong's Construction",
      description: 'Content management portal.',
    },
  };

  const activeMeta = metaByRoute[route];
  document.title = activeMeta.title;

  setMetaTag('name', 'description', activeMeta.description);
  setMetaTag(
    'name',
    'robots',
    route === 'admin'
      ? 'noindex, nofollow'
      : 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1'
  );
  setMetaTag('property', 'og:type', 'website');
  setMetaTag('property', 'og:site_name', siteConfig.companyName);
  setMetaTag('property', 'og:title', activeMeta.title);
  setMetaTag('property', 'og:description', activeMeta.description);
  setMetaTag('property', 'og:url', canonicalUrl);
  setMetaTag('property', 'og:image', ogImageUrl);
  setMetaTag('name', 'twitter:card', 'summary_large_image');
  setMetaTag('name', 'twitter:title', activeMeta.title);
  setMetaTag('name', 'twitter:description', activeMeta.description);
  setMetaTag('name', 'twitter:image', ogImageUrl);

  if (route !== 'admin') {
    setCanonicalLink(canonicalUrl);
  }

  // Build Schema.org JSON-LD Graph for Google Rich Snippets & AI Search Engines (ChatGPT, Perplexity)
  const graph: Record<string, unknown>[] = [
    {
      '@type': 'GeneralContractor',
      '@id': `${origin}/#organization`,
      name: siteConfig.companyName,
      alternateName: "Solid & Strong's Construction",
      url: origin,
      logo: ogImageUrl,
      image: ogImageUrl,
      description: siteConfig.aboutSummary,
      foundingDate: '2008',
      telephone: siteConfig.phone,
      email: siteConfig.email,
      priceRange: '₦₦₦',
      sameAs: [
        siteConfig.socialFacebook,
        siteConfig.socialInstagram,
        siteConfig.socialLinkedin,
        siteConfig.socialX,
        siteConfig.socialYoutube,
        siteConfig.socialTiktok,
      ].filter((u): u is string => Boolean(u && u.trim())),
      address: {
        '@type': 'PostalAddress',
        streetAddress: siteConfig.hqAddress,
        addressLocality: 'Victoria Island',
        addressRegion: 'Lagos',
        addressCountry: 'NG',
      },
      geo: {
        '@type': 'GeoCoordinates',
        latitude: siteConfig.hqLat,
        longitude: siteConfig.hqLng,
      },
      areaServed: ['Lagos', 'Abuja', 'Rivers State', 'Delta State', 'Nigeria', 'West Africa'],
      knowsAbout: [
        'Commercial Building Construction',
        'Residential Duplex and Estate Development',
        'Civil Engineering and Bridge Viaducts',
        'Structural Steel Portal Frame Warehouses',
        'Bill of Quantities (BOQ) Cost Estimation in Nigerian Naira',
        'COREN Structural Engineering Supervision',
      ],
    },
    {
      '@type': 'WebSite',
      '@id': `${origin}/#website`,
      url: origin,
      name: siteConfig.companyName,
      publisher: { '@id': `${origin}/#organization` },
      potentialAction: {
        '@type': 'SearchAction',
        target: `${origin}/projects?q={search_term_string}`,
        'query-input': 'required name=search_term_string',
      },
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'Home',
          item: `${origin}/`,
        },
        ...(route !== 'home' && route !== 'admin'
          ? [
              {
                '@type': 'ListItem',
                position: 2,
                name: ROUTE_BREADCRUMB_LABELS[route],
                item: canonicalUrl,
              },
            ]
          : []),
      ],
    },
  ];

  if (route === 'faq' || route === 'home' || route === 'services') {
    graph.push({
      '@type': 'FAQPage',
      mainEntity: DEFAULT_FAQS.map((faq) => ({
        '@type': 'Question',
        name: faq.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: faq.answer,
        },
      })),
    });
  }

  if (route === 'gallery') {
    graph.push({
      '@type': 'ImageGallery',
      name: `Project Photo & Video Gallery — ${siteConfig.companyName}`,
      url: canonicalUrl,
      associatedMedia: galleryItems.slice(0, 10).map((item) => ({
        '@type': item.mediaType === 'video' ? 'VideoObject' : 'ImageObject',
        name: item.title,
        description: item.summary,
        contentLocation: item.location,
        thumbnailUrl: item.thumbnailUrl.startsWith('http')
          ? item.thumbnailUrl
          : `${origin}${item.thumbnailUrl}`,
      })),
    });
  }

  let scriptEl = document.getElementById('dynamic-seo-schema') as HTMLScriptElement | null;
  if (!scriptEl) {
    scriptEl = document.createElement('script');
    scriptEl.id = 'dynamic-seo-schema';
    scriptEl.type = 'application/ld+json';
    document.head.appendChild(scriptEl);
  }
  scriptEl.textContent = JSON.stringify({
    '@context': 'https://schema.org',
    '@graph': graph,
  });
}
