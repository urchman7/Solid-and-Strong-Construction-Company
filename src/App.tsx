import { lazy, Suspense, useCallback, useEffect, useRef, useState } from 'react';
import { onAuthStateChanged, type User } from 'firebase/auth';
import { AnimatePresence, motion, MotionConfig } from 'motion/react';
import { ErrorBoundary } from './components/ErrorBoundary';
import { FloatingWhatsAppButton } from './components/FloatingWhatsAppButton';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HomeView } from './components/HomeView';
import { preloadImages } from './components/SafeImage';
import { SocialLinksBar } from './components/SocialLinksBar';
import {
  DEFAULT_GALLERY_ITEMS,
  DEFAULT_POSTS,
  DEFAULT_PROJECTS,
  DEFAULT_SITE_CONFIG,
  DEFAULT_TEAM_MEMBERS,
  DEFAULT_TESTIMONIALS,
} from './data/defaultData';
import { fetchPublicContent } from './lib/cmsService';
import { auth, testFirestoreConnection } from './lib/firebase';
import { applyRouteSeo, getRouteFromLocation, getRoutePath } from './lib/seo';
import type {
  GalleryItem,
  PageRoute,
  PostItem,
  ProjectItem,
  SiteConfig,
  TeamMember,
  TestimonialItem,
} from './types';

// Route-level code splitting for fast initial page paint
const AboutView = lazy(() =>
  import('./components/AboutView').then((m) => ({ default: m.AboutView }))
);
const ServicesView = lazy(() => import('./components/ServicesView'));
const ProjectsView = lazy(() =>
  import('./components/ProjectsView').then((m) => ({ default: m.ProjectsView }))
);
const GalleryView = lazy(() => import('./components/GalleryView'));
const SiteMapSection = lazy(() =>
  import('./components/SiteMapSection').then((m) => ({ default: m.SiteMapSection }))
);
const UpdatesView = lazy(() =>
  import('./components/UpdatesView').then((m) => ({ default: m.UpdatesView }))
);
const FaqView = lazy(() => import('./components/FaqView'));
const ContactView = lazy(() =>
  import('./components/ContactView').then((m) => ({ default: m.ContactView }))
);
const AdminDashboard = lazy(() =>
  import('./components/AdminDashboard').then((m) => ({ default: m.AdminDashboard }))
);
const ProjectModal = lazy(() =>
  import('./components/ProjectModal').then((m) => ({ default: m.ProjectModal }))
);

function RouteLoadingFallback() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="bg-white rounded-2xl border border-slate-200 p-10 text-center space-y-2">
        <p className="font-display text-base font-bold text-[#08295E]">Loading view...</p>
        <p className="text-xs text-slate-500">Preparing Solid &amp; Strong&apos;s project data</p>
      </div>
    </div>
  );
}

function AppShell() {
  const [activePage, setActivePage] = useState<PageRoute>(getRouteFromLocation);
  const [siteConfig, setSiteConfig] = useState<SiteConfig>(DEFAULT_SITE_CONFIG);
  const [projects, setProjects] = useState<ProjectItem[]>(DEFAULT_PROJECTS);
  const [posts, setPosts] = useState<PostItem[]>(DEFAULT_POSTS);
  const [testimonials, setTestimonials] = useState<TestimonialItem[]>(DEFAULT_TESTIMONIALS);
  const [teamMembers, setTeamMembers] = useState<TeamMember[]>(DEFAULT_TEAM_MEMBERS);
  const [galleryItems, setGalleryItems] = useState<GalleryItem[]>(DEFAULT_GALLERY_ITEMS);
  const [isFromFirestore, setIsFromFirestore] = useState(false);

  const [user, setUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);

  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [mapFocusedProject, setMapFocusedProject] = useState<ProjectItem | null>(null);
  const [projectSearchQuery, setProjectSearchQuery] = useState('');
  const [projectStatusFilter, setProjectStatusFilter] = useState<'all' | 'concluded' | 'ongoing'>(
    'all'
  );
  const [contactPrefill, setContactPrefill] = useState('');
  const [contactSector, setContactSector] = useState('Commercial Building');
  const [mapsQuotaExceeded, setMapsQuotaExceeded] = useState(false);

  const shellRef = useRef<HTMLDivElement>(null);
  const rafRef = useRef<number | null>(null);

  const loadData = useCallback(async () => {
    const content = await fetchPublicContent();
    setSiteConfig(content.siteConfig);
    setProjects(content.projects);
    setPosts(content.posts);
    setTestimonials(content.testimonials);
    setTeamMembers(content.teamMembers);
    setGalleryItems(content.galleryItems);
    setIsFromFirestore(content.isFromFirestore);
  }, []);

  useEffect(() => {
    void testFirestoreConnection();
    void loadData();
  }, [loadData]);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (u) => {
      setUser(u);
      setAuthReady(true);
    });
    return unsub;
  }, []);

  useEffect(() => {
    const syncFromBrowser = () => {
      setActivePage(getRouteFromLocation());
    };
    window.addEventListener('hashchange', syncFromBrowser);
    window.addEventListener('popstate', syncFromBrowser);
    return () => {
      window.removeEventListener('hashchange', syncFromBrowser);
      window.removeEventListener('popstate', syncFromBrowser);
    };
  }, []);

  useEffect(() => {
    return () => {
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
      }
    };
  }, []);

  // Google Maps Platform Demo Key quota banner listener
  useEffect(() => {
    const handleQuota = () => setMapsQuotaExceeded(true);
    window.addEventListener('gmp-quota-exceeded', handleQuota);
    return () => window.removeEventListener('gmp-quota-exceeded', handleQuota);
  }, []);

  // Pre-warm key route bundles and media thumbnails after first paint for instant navigation & reel playback
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const warmAll = () => {
      const urls = [
        ...projects.map((p) => p.imageUrl),
        ...galleryItems.flatMap((g) => [g.thumbnailUrl, ...(g.storyFrames ?? [])]),
        ...teamMembers.map((m) => m.imageUrl),
        ...posts.map((p) => p.imageUrl),
      ];
      preloadImages(urls);
      void import('./components/ProjectsView');
      void import('./components/GalleryView');
      void import('./components/AboutView');
      void import('./components/ServicesView');
      void import('./components/UpdatesView');
    };

    const win = window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };

    if (win.requestIdleCallback) {
      const idleId = win.requestIdleCallback(warmAll, { timeout: 1200 });
      return () => win.cancelIdleCallback?.(idleId);
    }

    const timer = window.setTimeout(warmAll, 350);
    return () => window.clearTimeout(timer);
  }, [projects, galleryItems, teamMembers, posts]);

  // Keep SEO title, OpenGraph tags, canonical URL, and Schema.org JSON-LD synchronized per route
  useEffect(() => {
    applyRouteSeo({
      route: activePage,
      siteConfig,
      projects,
      galleryItems,
    });
  }, [activePage, siteConfig, projects, galleryItems]);

  const handlePointerMove = useCallback((e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse') return;
    const x = e.clientX;
    const y = e.clientY;
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
    }
    rafRef.current = requestAnimationFrame(() => {
      if (shellRef.current) {
        shellRef.current.style.setProperty('--mx', `${x}px`);
        shellRef.current.style.setProperty('--my', `${y}px`);
      }
    });
  }, []);

  const navigateTo = useCallback((page: PageRoute) => {
    setActivePage(page);
    if (typeof window !== 'undefined') {
      const targetUrl = getRoutePath(page);
      if (window.location.pathname + window.location.hash !== targetUrl) {
        window.history.pushState(null, '', targetUrl);
      }
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleLocateOnMap = useCallback(
    (project: ProjectItem) => {
      setSelectedProject(null);
      setMapFocusedProject(project);
      navigateTo('map');
    },
    [navigateTo]
  );

  const handleInquireProject = useCallback(
    (project: ProjectItem) => {
      setSelectedProject(null);
      setContactPrefill(`${project.title} (${project.sector})`);
      setContactSector(project.sector);
      navigateTo('contact');
    },
    [navigateTo]
  );

  const handleInquireSector = useCallback(
    (sector: string) => {
      setContactPrefill('');
      setContactSector(sector);
      navigateTo('contact');
    },
    [navigateTo]
  );

  const handleSearchProjects = useCallback(
    (query: string, status: 'all' | 'concluded' | 'ongoing') => {
      setProjectSearchQuery(query);
      setProjectStatusFilter(status);
      navigateTo('projects');
    },
    [navigateTo]
  );

  return (
    <div
      ref={shellRef}
      onPointerMove={handlePointerMove}
      className="min-h-screen flex flex-col bg-[#F8FAFC] text-slate-900 relative overflow-x-clip"
    >
      <div aria-hidden="true" className="cursor-spotlight-overlay" />

      {mapsQuotaExceeded && (
        <div className="bg-amber-50 border-b border-amber-200 text-amber-900 px-4 py-2.5 text-xs md:text-sm text-center sticky top-0 z-50 shadow-sm">
          <span>
            Google Maps Platform quota reached. If you are the app owner, visit{' '}
            <a
              href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
              target="_blank"
              rel="noopener noreferrer"
              className="underline font-semibold text-amber-950 hover:text-amber-800"
            >
              maps developer site
            </a>{' '}
            for instructions to update your account.
          </span>
        </div>
      )}

      <Header
        activePage={activePage}
        onNavigate={navigateTo}
        companyName={siteConfig.companyName}
        siteConfig={siteConfig}
      />

      {activePage !== 'admin' && (
        <aside
          aria-label="Quick social media links"
          className="hidden min-[1380px]:flex fixed left-3 top-1/2 -translate-y-1/2 z-30 bg-[#08295E]/95 backdrop-blur-md p-1.5 rounded-2xl border border-white/15 shadow-[0_12px_30px_-6px_rgba(8,41,94,0.4)]"
        >
          <SocialLinksBar
            siteConfig={siteConfig}
            variant="dark"
            orientation="vertical"
            hideWhatsApp={activePage === 'home'}
          />
        </aside>
      )}

      <main className="flex-1">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={activePage}
            initial={{ opacity: 0.92, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0.96, y: -4 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
          >
            {activePage === 'home' && (
              <HomeView
                siteConfig={siteConfig}
                projects={projects}
                posts={posts}
                testimonials={testimonials}
                teamMembers={teamMembers}
                galleryItems={galleryItems}
                onNavigate={navigateTo}
                onSelectProject={setSelectedProject}
                onLocateOnMap={handleLocateOnMap}
                onSearchProjects={handleSearchProjects}
                onInquireSector={handleInquireSector}
              />
            )}

        <Suspense fallback={<RouteLoadingFallback />}>
          {activePage === 'about' && (
            <AboutView
              siteConfig={siteConfig}
              teamMembers={teamMembers}
              testimonials={testimonials}
              onNavigate={navigateTo}
            />
          )}

          {activePage === 'services' && (
            <ServicesView
              siteConfig={siteConfig}
              onNavigate={navigateTo}
              onInquireSector={handleInquireSector}
            />
          )}

          {activePage === 'projects' && (
            <ProjectsView
              projects={projects}
              initialSearch={projectSearchQuery}
              initialStatus={projectStatusFilter}
              onSelectProject={setSelectedProject}
              onLocateOnMap={handleLocateOnMap}
            />
          )}

          {activePage === 'gallery' && (
            <GalleryView
              items={galleryItems}
              onNavigate={navigateTo}
              onInquireCategory={handleInquireSector}
            />
          )}

          {activePage === 'map' && (
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-6">
              <div>
                <p className="text-xs font-semibold tracking-wide text-[#0C3B82] mb-1.5">
                  Site Directory &amp; Map
                </p>
                <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#08295E]">
                  Interactive Construction Site Map
                </h1>
                <p className="text-sm sm:text-base text-slate-600 mt-2 max-w-2xl">
                  Click any site pin or directory entry to inspect completion status, coordinates, and project specifications across all active and concluded locations.
                </p>
              </div>
              <SiteMapSection
                siteConfig={siteConfig}
                projects={projects}
                focusedProject={mapFocusedProject}
                onSelectProject={setSelectedProject}
              />
            </div>
          )}

          {activePage === 'updates' && <UpdatesView posts={posts} />}

          {activePage === 'faq' && <FaqView siteConfig={siteConfig} onNavigate={navigateTo} />}

          {activePage === 'contact' && (
            <ContactView
              siteConfig={siteConfig}
              prefilledSubject={contactPrefill}
              initialSector={contactSector}
            />
          )}

            {activePage === 'admin' && (
              <AdminDashboard
                user={user}
                authReady={authReady}
                siteConfig={siteConfig}
                projects={projects}
                posts={posts}
                testimonials={testimonials}
                teamMembers={teamMembers}
                galleryItems={galleryItems}
                isFromFirestore={isFromFirestore}
                onRefreshData={loadData}
              />
            )}
          </Suspense>
          </motion.div>
        </AnimatePresence>
      </main>

      {activePage !== 'admin' && (
        <section
          aria-label="Official social media channels"
          className="bg-white border-t border-slate-200/90"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <p className="font-display text-sm sm:text-base font-bold text-[#08295E]">
                Follow {siteConfig.companyName}
              </p>
              <p className="text-xs text-slate-600 mt-0.5">
                Live site updates, drone reels, structural engineering briefings, and client handovers.
              </p>
            </div>
            <SocialLinksBar
              siteConfig={siteConfig}
              variant="light"
              showLabels
              hideWhatsApp={activePage === 'home'}
            />
          </div>
        </section>
      )}

      <Footer
        siteConfig={siteConfig}
        onNavigate={navigateTo}
        hideWhatsApp={activePage === 'home'}
      />

      {activePage !== 'admin' && activePage !== 'home' && (
        <FloatingWhatsAppButton
          whatsappNumber={siteConfig.whatsappNumber}
          companyName={siteConfig.companyName}
        />
      )}

      {selectedProject && (
        <Suspense fallback={null}>
          <ProjectModal
            project={selectedProject}
            onClose={() => setSelectedProject(null)}
            onLocateOnMap={handleLocateOnMap}
            onInquireProject={handleInquireProject}
          />
        </Suspense>
      )}
    </div>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <ErrorBoundary>
        <AppShell />
      </ErrorBoundary>
    </MotionConfig>
  );
}
