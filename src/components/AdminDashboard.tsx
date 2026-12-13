import { useEffect, useState } from 'react';
import { signInWithPopup, signOut, type User } from 'firebase/auth';
import {
  Building2,
  Camera,
  Database,
  FileText,
  Globe,
  Inbox,
  LayoutDashboard,
  LogOut,
  MessageCircle,
  MessageSquareQuote,
  Pencil,
  Plus,
  ShieldAlert,
  ShieldCheck,
  Trash2,
  UserCheck,
  Users,
} from 'lucide-react';
import {
  COMMERCIAL_IMAGE_PATH,
  FIELD_DUPLEX_FACADE_IMAGE,
  FIELD_DUPLEX_PORTRAIT_IMAGE,
  FIELD_ROOF_TRUSS_IMAGE,
  FIELD_STEEL_FRAME_IMAGE,
  GALLERY_DRONE_AERIAL_IMAGE_PATH,
  HERO_ENGINEER_BANNER_PATH,
  HERO_IMAGE_PATH,
  INFRA_IMAGE_PATH,
  MIXEDUSE_IMAGE_PATH,
  PORTFOLIO_CANTILEVER_PAVILION,
  PORTFOLIO_CONCRETE_STEPS,
  PORTFOLIO_DUPLEX_BALCONY,
  PORTFOLIO_DUPLEX_BRICK,
  PORTFOLIO_DUPLEX_GATED,
  PORTFOLIO_EXCAVATOR_EARTHWORKS,
  PORTFOLIO_FOUNDATION_GRID,
  PORTFOLIO_PAD_FOOTINGS,
  PORTFOLIO_POOL_DOLPHIN,
  PORTFOLIO_VILLA_FOUNTAIN,
  RESIDENTIAL_IMAGE_PATH,
  SERVICES_INSPECTION_IMAGE_PATH,
  TEAM_PASSPORT_BUILDING_DIRECTOR,
  TEAM_PASSPORT_CHIEF_CIVIL,
  TEAM_PASSPORT_GENERAL_MANAGER,
  TEAM_PASSPORT_HSE_MANAGER,
  TEAM_PASSPORT_PRINCIPAL_QS,
  TEAM_PASSPORT_STEEL_MEP,
} from '../data/defaultData';
import {
  addAdminUser,
  checkIsUserAdmin,
  deleteGalleryItem,
  deleteInquiry,
  deletePost,
  deleteProject,
  deleteTeamMember,
  deleteTestimonial,
  fetchAdmins,
  fetchInquiries,
  formatWhatsAppDigits,
  saveSiteConfig,
  seedInitialContentToFirestore,
  updateInquiryStatus,
  upsertGalleryItem,
  upsertPost,
  upsertProject,
  upsertTeamMember,
  upsertTestimonial,
} from '../lib/cmsService';
import { auth, BOOTSTRAP_ADMIN_EMAIL, googleProvider } from '../lib/firebase';
import type {
  AdminUserItem,
  GalleryCategory,
  GalleryItem,
  InquiryItem,
  InquiryStatus,
  MediaType,
  PostCategory,
  PostItem,
  ProjectItem,
  ProjectStatus,
  SiteConfig,
  TeamMember,
  TeamTier,
  TestimonialItem,
} from '../types';

type AdminTab =
  | 'overview'
  | 'projects'
  | 'gallery'
  | 'posts'
  | 'team'
  | 'website'
  | 'testimonials'
  | 'inquiries'
  | 'admins';

interface AdminDashboardProps {
  user: User | null;
  authReady: boolean;
  siteConfig: SiteConfig;
  projects: ProjectItem[];
  posts: PostItem[];
  testimonials: TestimonialItem[];
  teamMembers: TeamMember[];
  galleryItems: GalleryItem[];
  isFromFirestore: boolean;
  onRefreshData: () => Promise<void>;
}

const IMAGE_PRESETS = [
  { label: 'Commercial Complex Night Illumination', url: COMMERCIAL_IMAGE_PATH },
  { label: 'Commercial & Corporate Campus Daytime', url: HERO_IMAGE_PATH },
  { label: 'Multi-Story Concrete Superstructure (Scaffold)', url: GALLERY_DRONE_AERIAL_IMAGE_PATH },
  { label: 'Active Concrete Slab Pour & Deck Formwork', url: SERVICES_INSPECTION_IMAGE_PATH },
  { label: 'Reinforced Culvert Wing-Wall Civil Crew', url: INFRA_IMAGE_PATH },
  { label: 'SANY Excavator Trenching & Earthworks', url: PORTFOLIO_EXCAVATOR_EARTHWORKS },
  { label: 'Cantilevered Concrete Pavilion Build', url: PORTFOLIO_CANTILEVER_PAVILION },
  { label: 'Dolphin Swimming Pool Rebar & Piping', url: PORTFOLIO_POOL_DOLPHIN },
  { label: 'Deep Trench Foundation Rebar Grid', url: PORTFOLIO_FOUNDATION_GRID },
  { label: 'Column Pad Footings Layout', url: PORTFOLIO_PAD_FOOTINGS },
  { label: 'Luxury Twilight Cantilever Villa', url: RESIDENTIAL_IMAGE_PATH },
  { label: 'Completed Classical Gated White Duplex', url: PORTFOLIO_DUPLEX_GATED },
  { label: 'Completed Brick & Stone Portico Duplex', url: PORTFOLIO_DUPLEX_BRICK },
  { label: 'Smoked-Glass Balcony Facade Detail', url: PORTFOLIO_DUPLEX_BALCONY },
  { label: 'Cobblestone Courtyard Fountain Villa', url: PORTFOLIO_VILLA_FOUNTAIN },
  { label: 'Form-Cast Flared Concrete Steps', url: PORTFOLIO_CONCRETE_STEPS },
  { label: 'Steel Portal Frame Erection (Field Photo)', url: FIELD_STEEL_FRAME_IMAGE },
  { label: 'Two-Story Duplex Facade (Scaffold Phase)', url: FIELD_DUPLEX_FACADE_IMAGE },
  { label: 'Residential Roof Truss & Glazing', url: FIELD_ROOF_TRUSS_IMAGE },
  { label: 'Duplex Portico Close-Up', url: FIELD_DUPLEX_PORTRAIT_IMAGE },
];

const TEAM_IMAGE_PRESETS = [
  { label: 'CEO / Principal Engineer Portrait', url: HERO_ENGINEER_BANNER_PATH },
  { label: 'General Manager Passport Portrait', url: TEAM_PASSPORT_GENERAL_MANAGER },
  { label: 'Chief Civil Engineer Passport Portrait', url: TEAM_PASSPORT_CHIEF_CIVIL },
  { label: 'Director of Building Works Passport Portrait', url: TEAM_PASSPORT_BUILDING_DIRECTOR },
  { label: 'Head of Structural Steel & MEP Passport', url: TEAM_PASSPORT_STEEL_MEP },
  { label: 'Principal Quantity Surveyor Passport', url: TEAM_PASSPORT_PRINCIPAL_QS },
  { label: 'QC & HSE Manager Passport Portrait', url: TEAM_PASSPORT_HSE_MANAGER },
  { label: 'Site Superstructure & Concrete Inspection', url: MIXEDUSE_IMAGE_PATH },
  { label: 'Civil Culvert Abutment Supervision', url: INFRA_IMAGE_PATH },
  { label: 'Initials Monogram (No Photo)', url: '' },
];

export function AdminDashboard({
  user,
  authReady,
  siteConfig,
  projects,
  posts,
  testimonials,
  teamMembers,
  galleryItems,
  isFromFirestore,
  onRefreshData,
}: AdminDashboardProps) {
  const [isAdmin, setIsAdmin] = useState(false);
  const [checkingRole, setCheckingRole] = useState(false);
  const [activeTab, setActiveTab] = useState<AdminTab>('overview');
  const [statusMessage, setStatusMessage] = useState<{ type: 'ok' | 'err'; text: string } | null>(
    null
  );
  const [busy, setBusy] = useState(false);

  // Admin sub-collections
  const [inquiries, setInquiries] = useState<InquiryItem[]>([]);
  const [admins, setAdmins] = useState<AdminUserItem[]>([]);

  // Website Config form state
  const [configDraft, setConfigDraft] = useState<SiteConfig>(siteConfig);
  useEffect(() => {
    setConfigDraft(siteConfig);
  }, [siteConfig]);

  // Project Form state
  const [editingProjectId, setEditingProjectId] = useState<string | null>(null);
  const [projForm, setProjForm] = useState<Omit<ProjectItem, 'id'>>({
    title: '',
    status: 'ongoing',
    sector: 'Commercial Building',
    location: '',
    lat: 6.45,
    lng: 3.45,
    progressPercent: 25,
    budgetLabel: '₦250M',
    clientName: '',
    timeline: '2026 – 2027',
    summary: '',
    scope: '',
    imageUrl: MIXEDUSE_IMAGE_PATH,
    featured: true,
  });

  // Post Form state
  const [editingPostId, setEditingPostId] = useState<string | null>(null);
  const [postForm, setPostForm] = useState<Omit<PostItem, 'id'>>({
    title: '',
    category: 'Site Update',
    excerpt: '',
    content: '',
    authorName: 'Engineering Desk',
    publishedDate: new Date().toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    }),
    imageUrl: INFRA_IMAGE_PATH,
    featured: true,
  });

  // Testimonial Form state
  const [editingTestimonialId, setEditingTestimonialId] = useState<string | null>(null);
  const [testForm, setTestForm] = useState<Omit<TestimonialItem, 'id'>>({
    clientName: '',
    roleOrCompany: '',
    projectTitle: '',
    quote: '',
    rating: 5,
  });

  // Company Profile / Team Member Form state
  const [editingTeamId, setEditingTeamId] = useState<string | null>(null);
  const [teamForm, setTeamForm] = useState<Omit<TeamMember, 'id'>>({
    fullName: '',
    role: '',
    tier: 'staff',
    department: 'Civil & Structural Engineering',
    qualifications: '',
    yearsExperience: 10,
    email: '',
    phone: '08062629810',
    bio: '',
    imageUrl: '',
    displayOrder: teamMembers.length + 1,
  });

  // Gallery Form state
  const [editingGalleryId, setEditingGalleryId] = useState<string | null>(null);
  const [galleryForm, setGalleryForm] = useState<Omit<GalleryItem, 'id'>>({
    title: '',
    mediaType: 'photo',
    category: 'Site Progress',
    location: 'Lagos',
    captureDate: 'December 2026',
    durationLabel: '',
    summary: '',
    thumbnailUrl: GALLERY_DRONE_AERIAL_IMAGE_PATH,
    mediaUrl: GALLERY_DRONE_AERIAL_IMAGE_PATH,
    storyFrames: [],
    featured: true,
    displayOrder: galleryItems.length + 1,
  });

  // New Admin Form
  const [newAdminUid, setNewAdminUid] = useState('');
  const [newAdminEmail, setNewAdminEmail] = useState('');
  const [newAdminName, setNewAdminName] = useState('');

  useEffect(() => {
    if (!authReady || !user) {
      setIsAdmin(false);
      return;
    }
    let cancelled = false;
    setCheckingRole(true);
    checkIsUserAdmin(user.uid, user.email)
      .then((allowed) => {
        if (!cancelled) {
          setIsAdmin(allowed);
          setCheckingRole(false);
        }
      })
      .catch(() => {
        if (!cancelled) {
          setIsAdmin(false);
          setCheckingRole(false);
        }
      });
    return () => {
      cancelled = true;
    };
  }, [authReady, user]);

  useEffect(() => {
    if (!isAdmin) return;
    fetchInquiries().then(setInquiries).catch(() => {});
    fetchAdmins().then(setAdmins).catch(() => {});
  }, [isAdmin]);

  const notify = (type: 'ok' | 'err', text: string) => {
    setStatusMessage({ type, text });
  };

  const handleSignIn = async () => {
    setStatusMessage(null);
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (err) {
      notify('err', err instanceof Error ? err.message : 'Google sign-in cancelled or failed.');
    }
  };

  const handleSignOut = async () => {
    await signOut(auth);
    setIsAdmin(false);
  };

  const handleSeedDatabase = async () => {
    setBusy(true);
    setStatusMessage(null);
    try {
      await seedInitialContentToFirestore();
      await onRefreshData();
      notify('ok', 'Starter portfolio, company settings, posts, and testimonials published to Firestore.');
    } catch (err) {
      notify('err', err instanceof Error ? err.message : 'Failed to initialize database.');
    } finally {
      setBusy(false);
    }
  };

  const handleSaveWebsiteConfig = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setStatusMessage(null);
    try {
      await saveSiteConfig(configDraft);
      await onRefreshData();
      notify('ok', 'Website & company configuration updated live.');
    } catch (err) {
      notify('err', err instanceof Error ? err.message : 'Failed to update configuration.');
    } finally {
      setBusy(false);
    }
  };

  const handleSaveProject = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setStatusMessage(null);
    try {
      await upsertProject(projForm, editingProjectId ?? undefined);
      await onRefreshData();
      setEditingProjectId(null);
      setProjForm({
        title: '',
        status: 'ongoing',
        sector: 'Commercial Building',
        location: '',
        lat: 6.45,
        lng: 3.45,
        progressPercent: 25,
        budgetLabel: '₦250M',
        clientName: '',
        timeline: '2026 – 2027',
        summary: '',
        scope: '',
        imageUrl: MIXEDUSE_IMAGE_PATH,
        featured: true,
      });
      notify('ok', editingProjectId ? 'Project updated in Firestore.' : 'New project added to portfolio & site map.');
    } catch (err) {
      notify('err', err instanceof Error ? err.message : 'Failed to save project.');
    } finally {
      setBusy(false);
    }
  };

  const handleEditProject = (p: ProjectItem) => {
    setEditingProjectId(p.id);
    setProjForm({
      title: p.title,
      status: p.status,
      sector: p.sector,
      location: p.location,
      lat: p.lat,
      lng: p.lng,
      progressPercent: p.progressPercent,
      budgetLabel: p.budgetLabel,
      clientName: p.clientName,
      timeline: p.timeline,
      summary: p.summary,
      scope: p.scope,
      imageUrl: p.imageUrl,
      featured: p.featured,
    });
    setActiveTab('projects');
  };

  const handleDeleteProject = async (id: string) => {
    setBusy(true);
    try {
      await deleteProject(id);
      await onRefreshData();
      notify('ok', 'Project removed from database.');
    } catch (err) {
      notify('err', err instanceof Error ? err.message : 'Failed to delete project.');
    } finally {
      setBusy(false);
    }
  };

  const handleSavePost = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setStatusMessage(null);
    try {
      await upsertPost(postForm, editingPostId ?? undefined);
      await onRefreshData();
      setEditingPostId(null);
      setPostForm({
        title: '',
        category: 'Site Update',
        excerpt: '',
        content: '',
        authorName: 'Engineering Desk',
        publishedDate: new Date().toLocaleDateString('en-US', {
          year: 'numeric',
          month: 'long',
          day: 'numeric',
        }),
        imageUrl: INFRA_IMAGE_PATH,
        featured: true,
      });
      notify('ok', editingPostId ? 'Post updated.' : 'New site update published.');
    } catch (err) {
      notify('err', err instanceof Error ? err.message : 'Failed to save post.');
    } finally {
      setBusy(false);
    }
  };

  const handleEditPost = (post: PostItem) => {
    setEditingPostId(post.id);
    setPostForm({
      title: post.title,
      category: post.category,
      excerpt: post.excerpt,
      content: post.content,
      authorName: post.authorName,
      publishedDate: post.publishedDate,
      imageUrl: post.imageUrl,
      featured: post.featured,
    });
    setActiveTab('posts');
  };

  const handleDeletePost = async (id: string) => {
    setBusy(true);
    try {
      await deletePost(id);
      await onRefreshData();
      notify('ok', 'Post deleted.');
    } catch (err) {
      notify('err', err instanceof Error ? err.message : 'Failed to delete post.');
    } finally {
      setBusy(false);
    }
  };

  const handleSaveTestimonial = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setStatusMessage(null);
    try {
      await upsertTestimonial(testForm, editingTestimonialId ?? undefined);
      await onRefreshData();
      setEditingTestimonialId(null);
      setTestForm({
        clientName: '',
        roleOrCompany: '',
        projectTitle: '',
        quote: '',
        rating: 5,
      });
      notify('ok', editingTestimonialId ? 'Testimonial updated.' : 'Testimonial added.');
    } catch (err) {
      notify('err', err instanceof Error ? err.message : 'Failed to save testimonial.');
    } finally {
      setBusy(false);
    }
  };

  const handleDeleteTestimonial = async (id: string) => {
    setBusy(true);
    try {
      await deleteTestimonial(id);
      await onRefreshData();
      notify('ok', 'Testimonial deleted.');
    } catch (err) {
      notify('err', err instanceof Error ? err.message : 'Failed to delete testimonial.');
    } finally {
      setBusy(false);
    }
  };

  const resetTeamForm = () => {
    setEditingTeamId(null);
    setTeamForm({
      fullName: '',
      role: '',
      tier: 'staff',
      department: 'Civil & Structural Engineering',
      qualifications: '',
      yearsExperience: 10,
      email: '',
      phone: siteConfig.phone || '08062629810',
      bio: '',
      imageUrl: '',
      displayOrder: teamMembers.length + 1,
    });
  };

  const handleSaveTeamMember = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setStatusMessage(null);
    try {
      await upsertTeamMember(teamForm, editingTeamId ?? undefined);
      await onRefreshData();
      resetTeamForm();
      notify('ok', editingTeamId ? 'Profile updated in Company Profile.' : 'New team member added to Company Profile.');
    } catch (err) {
      notify('err', err instanceof Error ? err.message : 'Failed to save team profile.');
    } finally {
      setBusy(false);
    }
  };

  const handleEditTeamMember = (member: TeamMember) => {
    setEditingTeamId(member.id);
    setTeamForm({
      fullName: member.fullName,
      role: member.role,
      tier: member.tier,
      department: member.department,
      qualifications: member.qualifications,
      yearsExperience: member.yearsExperience,
      email: member.email,
      phone: member.phone,
      bio: member.bio,
      imageUrl: member.imageUrl,
      displayOrder: member.displayOrder,
    });
    setActiveTab('team');
  };

  const handleDeleteTeamMember = async (id: string) => {
    setBusy(true);
    try {
      await deleteTeamMember(id);
      await onRefreshData();
      notify('ok', 'Team profile removed.');
    } catch (err) {
      notify('err', err instanceof Error ? err.message : 'Failed to delete team profile.');
    } finally {
      setBusy(false);
    }
  };

  const resetGalleryForm = () => {
    setEditingGalleryId(null);
    setGalleryForm({
      title: '',
      mediaType: 'photo',
      category: 'Site Progress',
      location: 'Lagos',
      captureDate: 'December 2026',
      durationLabel: '',
      summary: '',
      thumbnailUrl: GALLERY_DRONE_AERIAL_IMAGE_PATH,
      mediaUrl: GALLERY_DRONE_AERIAL_IMAGE_PATH,
      storyFrames: [],
      featured: true,
      displayOrder: galleryItems.length + 1,
    });
  };

  const handleSaveGalleryItem = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setStatusMessage(null);
    try {
      await upsertGalleryItem(galleryForm, editingGalleryId ?? undefined);
      await onRefreshData();
      resetGalleryForm();
      notify('ok', editingGalleryId ? 'Gallery item updated.' : 'New photo or video published to Gallery.');
    } catch (err) {
      notify('err', err instanceof Error ? err.message : 'Failed to save gallery media.');
    } finally {
      setBusy(false);
    }
  };

  const handleEditGalleryItem = (item: GalleryItem) => {
    setEditingGalleryId(item.id);
    setGalleryForm({
      title: item.title,
      mediaType: item.mediaType,
      category: item.category,
      location: item.location,
      captureDate: item.captureDate,
      durationLabel: item.durationLabel ?? '',
      summary: item.summary,
      thumbnailUrl: item.thumbnailUrl,
      mediaUrl: item.mediaUrl,
      storyFrames: item.storyFrames ?? [],
      featured: item.featured,
      displayOrder: item.displayOrder,
    });
    setActiveTab('gallery');
  };

  const handleDeleteGalleryItem = async (id: string) => {
    setBusy(true);
    try {
      await deleteGalleryItem(id);
      await onRefreshData();
      notify('ok', 'Gallery item deleted.');
    } catch (err) {
      notify('err', err instanceof Error ? err.message : 'Failed to delete gallery item.');
    } finally {
      setBusy(false);
    }
  };

  const handleUpdateInquiry = async (id: string, status: InquiryStatus) => {
    try {
      await updateInquiryStatus(id, status);
      const refreshed = await fetchInquiries();
      setInquiries(refreshed);
      notify('ok', `Inquiry marked as ${status}.`);
    } catch (err) {
      notify('err', err instanceof Error ? err.message : 'Failed to update inquiry.');
    }
  };

  const handleDeleteInquiry = async (id: string) => {
    try {
      await deleteInquiry(id);
      setInquiries((prev) => prev.filter((item) => item.id !== id));
      notify('ok', 'Inquiry deleted.');
    } catch (err) {
      notify('err', err instanceof Error ? err.message : 'Failed to delete inquiry.');
    }
  };

  const handleAddAdmin = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    try {
      await addAdminUser(newAdminUid, newAdminEmail, newAdminName, 'admin');
      const refreshed = await fetchAdmins();
      setAdmins(refreshed);
      setNewAdminUid('');
      setNewAdminEmail('');
      setNewAdminName('');
      notify('ok', 'Admin access granted.');
    } catch (err) {
      notify('err', err instanceof Error ? err.message : 'Failed to add admin.');
    } finally {
      setBusy(false);
    }
  };

  if (!authReady || checkingRole) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-20 text-center">
        <p className="text-sm text-slate-600">Verifying administrator session...</p>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="max-w-lg mx-auto px-4 py-16">
        <div className="bg-white rounded-2xl border border-slate-200 p-8 shadow-sm text-center space-y-5">
          <div className="w-12 h-12 rounded-xl bg-[#08295E] text-[#F5B400] flex items-center justify-center mx-auto">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <div className="space-y-2">
            <h1 className="font-display text-2xl font-bold text-[#08295E]">
              Admin &amp; Database Portal
            </h1>
            <p className="text-sm text-slate-600 leading-relaxed">
              Sign in with your verified administrator Google account to manage concluded and ongoing projects, site map pins, updates, testimonials, inquiries, and website settings.
            </p>
          </div>
          {statusMessage && (
            <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-xs text-red-800">
              {statusMessage.text}
            </div>
          )}
          <button
            type="button"
            onClick={handleSignIn}
            className="w-full py-3.5 px-5 rounded-xl bg-[#08295E] hover:bg-[#0D3B82] text-white text-sm font-bold transition-colors cursor-pointer"
          >
            Sign in with Google
          </button>
          <p className="text-xs text-slate-500">
            Authorized owner account: <span className="font-mono">{BOOTSTRAP_ADMIN_EMAIL}</span>
          </p>
        </div>
      </div>
    );
  }

  if (!isAdmin) {
    return (
      <div className="max-w-lg mx-auto px-4 py-16">
        <div className="bg-white rounded-2xl border border-slate-200 p-8 shadow-sm text-center space-y-4">
          <div className="w-12 h-12 rounded-xl bg-amber-50 text-amber-700 flex items-center justify-center mx-auto">
            <ShieldAlert className="w-6 h-6" />
          </div>
          <h1 className="font-display text-xl font-bold text-[#08295E]">
            Administrator Access Required
          </h1>
          <p className="text-sm text-slate-600">
            Signed in as <span className="font-semibold text-slate-900">{user.email}</span> (UID:{' '}
            <span className="font-mono text-xs">{user.uid}</span>), which does not currently hold administrator permissions.
          </p>
          <button
            type="button"
            onClick={handleSignOut}
            className="px-5 py-2.5 rounded-lg border border-slate-300 text-sm font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
          >
            Sign Out
          </button>
        </div>
      </div>
    );
  }

  const sidebarItems: { id: AdminTab; label: string; icon: typeof LayoutDashboard }[] = [
    { id: 'overview', label: 'Overview & Sync', icon: LayoutDashboard },
    { id: 'projects', label: 'Projects & Map Pins', icon: Building2 },
    { id: 'gallery', label: `Photo & Video (${galleryItems.length})`, icon: Camera },
    { id: 'posts', label: 'Posts & Updates', icon: FileText },
    { id: 'team', label: `CEO & Staff (${teamMembers.length})`, icon: UserCheck },
    { id: 'website', label: 'Website & SEO', icon: Globe },
    { id: 'testimonials', label: 'Testimonials', icon: MessageSquareQuote },
    { id: 'inquiries', label: `Inquiries (${inquiries.length})`, icon: Inbox },
    { id: 'admins', label: 'Admin Access', icon: Users },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden grid grid-cols-1 lg:grid-cols-12 min-h-[720px]">
        {/* Sidebar */}
        <aside className="lg:col-span-3 bg-slate-50 border-b lg:border-b-0 lg:border-r border-slate-200 p-5 flex flex-col justify-between gap-6">
          <div className="space-y-6">
            <div>
              <p className="text-xs font-semibold tracking-wide text-[#0C3B82]">Content Management</p>
              <h1 className="font-display text-lg font-bold text-[#08295E] mt-1">
                Admin Dashboard
              </h1>
              <p className="text-xs text-slate-500 truncate mt-0.5">{user.email}</p>
            </div>

            <nav className="space-y-1" aria-label="Admin sections">
              {sidebarItems.map((item) => {
                const Icon = item.icon;
                const active = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveTab(item.id)}
                    className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#08295E] text-white'
                        : 'text-slate-700 hover:bg-slate-200/70'
                    }`}
                  >
                    <Icon className={`w-4 h-4 ${active ? 'text-[#F5B400]' : 'text-slate-500'}`} />
                    <span className="truncate">{item.label}</span>
                  </button>
                );
              })}
            </nav>
          </div>

          <button
            type="button"
            onClick={handleSignOut}
            className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-slate-300 bg-white text-xs font-semibold text-slate-700 hover:bg-slate-100 cursor-pointer"
          >
            <LogOut className="w-4 h-4" />
            Sign Out
          </button>
        </aside>

        {/* Main Viewport */}
        <div className="lg:col-span-9 p-6 sm:p-8 space-y-6 overflow-x-hidden">
          {statusMessage && (
            <div
              role="status"
              className={`p-3.5 rounded-xl border text-xs sm:text-sm font-medium ${
                statusMessage.type === 'ok'
                  ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                  : 'bg-red-50 border-red-200 text-red-900'
              }`}
            >
              {statusMessage.text}
            </div>
          )}

          {/* 1. OVERVIEW */}
          {activeTab === 'overview' && (
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 pb-4">
                <div>
                  <h2 className="font-display text-2xl font-bold text-[#08295E]">
                    Database &amp; Content Overview
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-600 mt-0.5">
                    {isFromFirestore
                      ? 'Live website content is synced with Firestore.'
                      : 'Currently displaying starter template defaults until synced to Firestore.'}
                  </p>
                </div>
                <button
                  type="button"
                  disabled={busy}
                  onClick={handleSeedDatabase}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#F5B400] hover:bg-[#E0A300] disabled:opacity-60 text-[#08295E] text-xs font-bold cursor-pointer whitespace-nowrap"
                >
                  <Database className="w-4 h-4" />
                  {busy ? 'Syncing...' : 'Publish Starter Data to Firestore'}
                </button>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {[
                  { label: 'Total Projects', value: projects.length },
                  {
                    label: 'Concluded Works',
                    value: projects.filter((p) => p.status === 'concluded').length,
                  },
                  {
                    label: 'Ongoing Sites',
                    value: projects.filter((p) => p.status === 'ongoing').length,
                  },
                  { label: 'CEO & Staff', value: teamMembers.length },
                  { label: 'Published Posts', value: posts.length },
                  { label: 'Testimonials', value: testimonials.length },
                  { label: 'Client Inquiries', value: inquiries.length },
                  { label: 'Admin Accounts', value: admins.length },
                ].map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-xl border border-slate-200 p-4 bg-slate-50/50"
                  >
                    <p className="text-xs text-slate-500">{stat.label}</p>
                    <p className="font-display text-2xl font-extrabold text-[#08295E] tabular-nums mt-1">
                      {stat.value}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 2. PROJECTS CRUD */}
          {activeTab === 'projects' && (
            <div className="space-y-8">
              <div className="border-b border-slate-200 pb-4 flex items-center justify-between">
                <div>
                  <h2 className="font-display text-2xl font-bold text-[#08295E]">
                    {editingProjectId ? 'Edit Construction Project' : 'Add Construction Project'}
                  </h2>
                  <p className="text-xs text-slate-600">
                    Projects with coordinates appear automatically on the Interactive Site Map.
                  </p>
                </div>
                {editingProjectId && (
                  <button
                    type="button"
                    onClick={() => setEditingProjectId(null)}
                    className="text-xs font-semibold text-slate-600 hover:text-slate-900 cursor-pointer"
                  >
                    Cancel Edit
                  </button>
                )}
              </div>

              <form onSubmit={handleSaveProject} className="space-y-4 bg-slate-50/80 p-5 rounded-xl">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Project Title
                    </label>
                    <input
                      type="text"
                      required
                      value={projForm.title}
                      onChange={(e) => setProjForm({ ...projForm, title: e.target.value })}
                      className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-white text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Status
                    </label>
                    <select
                      value={projForm.status}
                      onChange={(e) =>
                        setProjForm({
                          ...projForm,
                          status: e.target.value as ProjectStatus,
                          progressPercent: e.target.value === 'concluded' ? 100 : projForm.progressPercent,
                        })
                      }
                      className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-white text-sm"
                    >
                      <option value="ongoing">Ongoing Site</option>
                      <option value="concluded">Concluded Project</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Construction Sector
                    </label>
                    <select
                      value={
                        [
                          'Commercial Building',
                          'Residential Building',
                          'Residential Estate',
                          'Civil Infrastructure',
                          'Industrial & Logistics',
                          'Institutional',
                        ].includes(projForm.sector)
                          ? projForm.sector
                          : '__custom__'
                      }
                      onChange={(e) => {
                        if (e.target.value === '__custom__') {
                          setProjForm({ ...projForm, sector: '' });
                        } else {
                          setProjForm({ ...projForm, sector: e.target.value });
                        }
                      }}
                      className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-white text-sm"
                    >
                      <option value="Commercial Building">Commercial Building</option>
                      <option value="Residential Building">Residential Building</option>
                      <option value="Residential Estate">Residential Estate</option>
                      <option value="Civil Infrastructure">Civil Infrastructure</option>
                      <option value="Industrial & Logistics">Industrial &amp; Logistics</option>
                      <option value="Institutional">Institutional</option>
                      <option value="__custom__">Others (Custom Sector)</option>
                    </select>
                    {![
                      'Commercial Building',
                      'Residential Building',
                      'Residential Estate',
                      'Civil Infrastructure',
                      'Industrial & Logistics',
                      'Institutional',
                    ].includes(projForm.sector) && (
                      <input
                        type="text"
                        required
                        placeholder="Specify custom sector..."
                        value={projForm.sector}
                        onChange={(e) => setProjForm({ ...projForm, sector: e.target.value })}
                        className="mt-2 w-full px-3 py-2 rounded-lg border border-slate-300 bg-white text-sm"
                      />
                    )}
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Site Location (City / District)
                    </label>
                    <input
                      type="text"
                      required
                      value={projForm.location}
                      onChange={(e) => setProjForm({ ...projForm, location: e.target.value })}
                      className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-white text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Completion %
                    </label>
                    <input
                      type="number"
                      min={0}
                      max={100}
                      required
                      value={projForm.progressPercent}
                      onChange={(e) =>
                        setProjForm({ ...projForm, progressPercent: Number(e.target.value) })
                      }
                      className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-white text-sm tabular-nums"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Latitude
                    </label>
                    <input
                      type="number"
                      step="any"
                      required
                      value={projForm.lat}
                      onChange={(e) => setProjForm({ ...projForm, lat: Number(e.target.value) })}
                      className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-white text-sm font-mono tabular-nums"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Longitude
                    </label>
                    <input
                      type="number"
                      step="any"
                      required
                      value={projForm.lng}
                      onChange={(e) => setProjForm({ ...projForm, lng: Number(e.target.value) })}
                      className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-white text-sm font-mono tabular-nums"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Contract Value (₦)
                    </label>
                    <input
                      type="text"
                      required
                      value={projForm.budgetLabel}
                      onChange={(e) => setProjForm({ ...projForm, budgetLabel: e.target.value })}
                      className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-white text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Timeline
                    </label>
                    <input
                      type="text"
                      required
                      value={projForm.timeline}
                      onChange={(e) => setProjForm({ ...projForm, timeline: e.target.value })}
                      className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-white text-sm"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Client Name
                    </label>
                    <input
                      type="text"
                      required
                      value={projForm.clientName}
                      onChange={(e) => setProjForm({ ...projForm, clientName: e.target.value })}
                      className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-white text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Image Preset or HTTPS URL
                    </label>
                    <div className="flex gap-2">
                      <select
                        value={
                          IMAGE_PRESETS.some((p) => p.url === projForm.imageUrl)
                            ? projForm.imageUrl
                            : ''
                        }
                        onChange={(e) => {
                          if (e.target.value) setProjForm({ ...projForm, imageUrl: e.target.value });
                        }}
                        className="px-2.5 py-2 rounded-lg border border-slate-300 bg-white text-xs"
                      >
                        <option value="">Custom URL</option>
                        {IMAGE_PRESETS.map((preset) => (
                          <option key={preset.url} value={preset.url}>
                            {preset.label}
                          </option>
                        ))}
                      </select>
                      <input
                        type="text"
                        value={projForm.imageUrl}
                        onChange={(e) => setProjForm({ ...projForm, imageUrl: e.target.value })}
                        placeholder="https://..."
                        className="flex-1 px-3 py-2 rounded-lg border border-slate-300 bg-white text-sm"
                      />
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Summary</label>
                  <textarea
                    rows={2}
                    required
                    value={projForm.summary}
                    onChange={(e) => setProjForm({ ...projForm, summary: e.target.value })}
                    className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-white text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Engineering Scope
                  </label>
                  <textarea
                    rows={2}
                    value={projForm.scope}
                    onChange={(e) => setProjForm({ ...projForm, scope: e.target.value })}
                    className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-white text-sm"
                  />
                </div>

                <button
                  type="submit"
                  disabled={busy}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#08295E] hover:bg-[#0D3B82] text-white text-sm font-bold cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                  {editingProjectId ? 'Update Project' : 'Add Project'}
                </button>
              </form>

              <div className="overflow-x-auto border border-slate-200 rounded-xl">
                <table className="w-full text-left text-sm">
                  <thead className="bg-slate-50 border-b border-slate-200 text-xs text-slate-600">
                    <tr>
                      <th className="py-3 px-4 font-semibold">Title</th>
                      <th className="py-3 px-4 font-semibold">Status</th>
                      <th className="py-3 px-4 font-semibold">Location</th>
                      <th className="py-3 px-4 font-semibold text-right">Progress</th>
                      <th className="py-3 px-4 font-semibold text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {projects.map((p) => (
                      <tr key={p.id} className="hover:bg-slate-50">
                        <td className="py-3 px-4 font-semibold text-[#08295E]">{p.title}</td>
                        <td className="py-3 px-4">
                          <span
                            className={`text-xs font-semibold ${
                              p.status === 'concluded' ? 'text-emerald-700' : 'text-amber-700'
                            }`}
                          >
                            {p.status === 'concluded' ? 'Concluded' : 'Ongoing'}
                          </span>
                        </td>
                        <td className="py-3 px-4 text-slate-600">{p.location}</td>
                        <td className="py-3 px-4 text-right tabular-nums font-mono text-xs">
                          {p.progressPercent}%
                        </td>
                        <td className="py-3 px-4 text-right whitespace-nowrap">
                          <button
                            type="button"
                            onClick={() => handleEditProject(p)}
                            className="p-1.5 text-slate-600 hover:text-[#0C3B82] cursor-pointer"
                            aria-label={`Edit ${p.title}`}
                          >
                            <Pencil className="w-4 h-4" />
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDeleteProject(p.id)}
                            className="p-1.5 text-slate-500 hover:text-red-700 cursor-pointer"
                            aria-label={`Delete ${p.title}`}
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* 3. POSTS CRUD */}
          {activeTab === 'posts' && (
            <div className="space-y-8">
              <div className="border-b border-slate-200 pb-4 flex items-center justify-between">
                <h2 className="font-display text-2xl font-bold text-[#08295E]">
                  {editingPostId ? 'Edit Post / Site Update' : 'Publish Site Update or News'}
                </h2>
                {editingPostId && (
                  <button
                    type="button"
                    onClick={() => setEditingPostId(null)}
                    className="text-xs font-semibold text-slate-600 cursor-pointer"
                  >
                    Cancel Edit
                  </button>
                )}
              </div>

              <form onSubmit={handleSavePost} className="space-y-4 bg-slate-50/80 p-5 rounded-xl">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Post Title
                    </label>
                    <input
                      type="text"
                      required
                      value={postForm.title}
                      onChange={(e) => setPostForm({ ...postForm, title: e.target.value })}
                      className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-white text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Category
                    </label>
                    <select
                      value={postForm.category}
                      onChange={(e) =>
                        setPostForm({ ...postForm, category: e.target.value as PostCategory })
                      }
                      className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-white text-sm"
                    >
                      <option value="Site Update">Site Update</option>
                      <option value="Milestone">Milestone</option>
                      <option value="Engineering">Engineering</option>
                      <option value="Company News">Company News</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Author</label>
                    <input
                      type="text"
                      required
                      value={postForm.authorName}
                      onChange={(e) => setPostForm({ ...postForm, authorName: e.target.value })}
                      className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-white text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Publish Date
                    </label>
                    <input
                      type="text"
                      required
                      value={postForm.publishedDate}
                      onChange={(e) => setPostForm({ ...postForm, publishedDate: e.target.value })}
                      className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-white text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Image</label>
                    <select
                      value={postForm.imageUrl}
                      onChange={(e) => setPostForm({ ...postForm, imageUrl: e.target.value })}
                      className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-white text-sm"
                    >
                      {IMAGE_PRESETS.map((preset) => (
                        <option key={preset.url} value={preset.url}>
                          {preset.label}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Short Excerpt
                  </label>
                  <textarea
                    rows={2}
                    required
                    value={postForm.excerpt}
                    onChange={(e) => setPostForm({ ...postForm, excerpt: e.target.value })}
                    className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-white text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Full Article Content
                  </label>
                  <textarea
                    rows={4}
                    required
                    value={postForm.content}
                    onChange={(e) => setPostForm({ ...postForm, content: e.target.value })}
                    className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-white text-sm"
                  />
                </div>

                <button
                  type="submit"
                  disabled={busy}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#08295E] hover:bg-[#0D3B82] text-white text-sm font-bold cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                  {editingPostId ? 'Update Post' : 'Publish Post'}
                </button>
              </form>

              <div className="divide-y divide-slate-200 border border-slate-200 rounded-xl">
                {posts.map((post) => (
                  <div key={post.id} className="p-4 flex items-center justify-between gap-4">
                    <div>
                      <p className="text-xs text-slate-500">
                        <span className="font-semibold text-[#0C3B82]">{post.category}</span> ·{' '}
                        {post.publishedDate}
                      </p>
                      <p className="font-semibold text-[#08295E] text-sm mt-0.5">{post.title}</p>
                    </div>
                    <div className="flex items-center gap-1 shrink-0">
                      <button
                        type="button"
                        onClick={() => handleEditPost(post)}
                        className="p-2 text-slate-600 hover:text-[#0C3B82] cursor-pointer"
                        aria-label={`Edit ${post.title}`}
                      >
                        <Pencil className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDeletePost(post.id)}
                        className="p-2 text-slate-500 hover:text-red-700 cursor-pointer"
                        aria-label={`Delete ${post.title}`}
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 3B. COMPANY PROFILE: CEO & STAFF CRUD */}
          {activeTab === 'team' && (
            <div className="space-y-8">
              <div className="border-b border-slate-200 pb-4 flex items-center justify-between gap-4">
                <div>
                  <h2 className="font-display text-2xl font-bold text-[#08295E]">
                    {editingTeamId ? 'Edit Leadership / Staff Profile' : 'CEO & Staff Directory'}
                  </h2>
                  <p className="text-xs text-slate-600 mt-0.5">
                    Manage the CEO / Managing Director spotlight and engineering or site staff displayed on the Homepage and Company Profile page.
                  </p>
                </div>
                {editingTeamId && (
                  <button
                    type="button"
                    onClick={resetTeamForm}
                    className="text-xs font-semibold text-slate-600 hover:text-slate-900 cursor-pointer whitespace-nowrap"
                  >
                    Cancel Edit
                  </button>
                )}
              </div>

              <form onSubmit={handleSaveTeamMember} className="space-y-4 bg-slate-50/80 p-5 rounded-xl">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Full Name &amp; Title
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Engr. Chinedu Okafor"
                      value={teamForm.fullName}
                      onChange={(e) => setTeamForm({ ...teamForm, fullName: e.target.value })}
                      className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-white text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Designation / Role
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Chief Executive Officer &amp; MD"
                      value={teamForm.role}
                      onChange={(e) => setTeamForm({ ...teamForm, role: e.target.value })}
                      className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-white text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Profile Tier
                    </label>
                    <select
                      value={teamForm.tier}
                      onChange={(e) =>
                        setTeamForm({ ...teamForm, tier: e.target.value as TeamTier })
                      }
                      className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-white text-sm"
                    >
                      <option value="ceo">CEO / Managing Director</option>
                      <option value="management">Executive Management</option>
                      <option value="staff">Engineering &amp; Field Staff</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Department
                    </label>
                    <input
                      type="text"
                      required
                      value={teamForm.department}
                      onChange={(e) => setTeamForm({ ...teamForm, department: e.target.value })}
                      className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-white text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Qualifications &amp; Registrations
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. B.Eng Civil, COREN, MNSE"
                      value={teamForm.qualifications}
                      onChange={(e) => setTeamForm({ ...teamForm, qualifications: e.target.value })}
                      className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-white text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Years of Experience
                    </label>
                    <input
                      type="number"
                      min={0}
                      max={60}
                      required
                      value={teamForm.yearsExperience}
                      onChange={(e) =>
                        setTeamForm({ ...teamForm, yearsExperience: Number(e.target.value) || 0 })
                      }
                      className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-white text-sm tabular-nums"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Official Email
                    </label>
                    <input
                      type="email"
                      value={teamForm.email}
                      onChange={(e) => setTeamForm({ ...teamForm, email: e.target.value })}
                      placeholder="staff@solidandstrongs.com"
                      className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-white text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Direct Phone / WhatsApp
                    </label>
                    <input
                      type="text"
                      value={teamForm.phone}
                      onChange={(e) => setTeamForm({ ...teamForm, phone: e.target.value })}
                      className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-white text-sm tabular-nums"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Display Order
                    </label>
                    <input
                      type="number"
                      min={1}
                      max={100}
                      value={teamForm.displayOrder}
                      onChange={(e) =>
                        setTeamForm({ ...teamForm, displayOrder: Number(e.target.value) || 1 })
                      }
                      className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-white text-sm tabular-nums"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Portrait Image Preset or HTTPS URL (Optional)
                  </label>
                  <div className="flex flex-col sm:flex-row gap-2">
                    <select
                      value={
                        TEAM_IMAGE_PRESETS.some((p) => p.url === teamForm.imageUrl)
                          ? teamForm.imageUrl
                          : '__custom__'
                      }
                      onChange={(e) => {
                        if (e.target.value !== '__custom__') {
                          setTeamForm({ ...teamForm, imageUrl: e.target.value });
                        }
                      }}
                      className="px-3 py-2 rounded-lg border border-slate-300 bg-white text-xs"
                    >
                      {TEAM_IMAGE_PRESETS.map((preset) => (
                        <option key={preset.label} value={preset.url}>
                          {preset.label}
                        </option>
                      ))}
                      <option value="__custom__">Custom Image URL</option>
                    </select>
                    <input
                      type="text"
                      value={teamForm.imageUrl}
                      onChange={(e) => setTeamForm({ ...teamForm, imageUrl: e.target.value })}
                      placeholder="Leave empty for monogram badge, or paste https:// portrait URL"
                      className="flex-1 px-3 py-2 rounded-lg border border-slate-300 bg-white text-sm"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Executive Biography / Role Summary
                  </label>
                  <textarea
                    rows={3}
                    required
                    value={teamForm.bio}
                    onChange={(e) => setTeamForm({ ...teamForm, bio: e.target.value })}
                    className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-white text-sm"
                  />
                </div>

                <button
                  type="submit"
                  disabled={busy}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#08295E] hover:bg-[#0D3B82] text-white text-sm font-bold cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                  {editingTeamId ? 'Update Profile' : 'Add Team Profile'}
                </button>
              </form>

              <div className="divide-y divide-slate-200 border border-slate-200 rounded-xl">
                {teamMembers.map((member) => (
                  <div
                    key={member.id}
                    className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                  >
                    <div className="space-y-0.5">
                      <div className="flex flex-wrap items-center gap-2">
                        <p className="font-semibold text-[#08295E] text-sm">{member.fullName}</p>
                        <span className="text-xs font-semibold text-[#0C3B82]">
                          {member.tier === 'ceo'
                            ? 'CEO / Managing Director'
                            : member.tier === 'management'
                            ? 'Management'
                            : 'Staff'}
                        </span>
                      </div>
                      <p className="text-xs text-slate-600">
                        {member.role} · {member.department} ·{' '}
                        <span className="tabular-nums">{member.yearsExperience} yrs</span>
                      </p>
                      {member.qualifications && (
                        <p className="text-xs text-slate-500">{member.qualifications}</p>
                      )}
                    </div>
                    <div className="flex items-center gap-1 shrink-0">
                      <button
                        type="button"
                        onClick={() => handleEditTeamMember(member)}
                        className="p-2 text-slate-600 hover:text-[#0C3B82] cursor-pointer"
                        aria-label={`Edit ${member.fullName}`}
                      >
                        <Pencil className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDeleteTeamMember(member.id)}
                        className="p-2 text-slate-500 hover:text-red-700 cursor-pointer"
                        aria-label={`Delete ${member.fullName}`}
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* GALLERY MEDIA MANAGER */}
          {activeTab === 'gallery' && (
            <div className="space-y-8">
              <div className="border-b border-slate-200 pb-4 flex items-center justify-between gap-4">
                <div>
                  <h2 className="font-display text-2xl font-bold text-[#08295E]">
                    {editingGalleryId ? 'Edit Gallery Item' : 'Add Photo or Video to Gallery'}
                  </h2>
                  <p className="text-xs text-slate-600 mt-0.5">
                    Publish site photos, YouTube/MP4 walkthrough videos, or field reels visible in the Gallery.
                  </p>
                </div>
                {editingGalleryId && (
                  <button
                    type="button"
                    onClick={resetGalleryForm}
                    className="text-xs font-semibold text-slate-600 underline cursor-pointer"
                  >
                    Cancel Edit
                  </button>
                )}
              </div>

              <form onSubmit={handleSaveGalleryItem} className="space-y-4 bg-slate-50/80 p-5 rounded-xl">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="sm:col-span-2">
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Title / Caption
                    </label>
                    <input
                      type="text"
                      required
                      value={galleryForm.title}
                      onChange={(e) => setGalleryForm({ ...galleryForm, title: e.target.value })}
                      placeholder="e.g. Victoria Island Piling Rig & Crane Briefing"
                      className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-white text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Media Type
                    </label>
                    <select
                      value={galleryForm.mediaType}
                      onChange={(e) =>
                        setGalleryForm({ ...galleryForm, mediaType: e.target.value as MediaType })
                      }
                      className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-white text-sm"
                    >
                      <option value="photo">Photo</option>
                      <option value="video">Video (YouTube / MP4 / Reel)</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Category
                    </label>
                    <select
                      value={galleryForm.category}
                      onChange={(e) =>
                        setGalleryForm({
                          ...galleryForm,
                          category: e.target.value as GalleryCategory,
                        })
                      }
                      className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-white text-sm"
                    >
                      <option value="Site Progress">Site Progress</option>
                      <option value="Commercial">Commercial</option>
                      <option value="Residential">Residential</option>
                      <option value="Civil & Steel">Civil &amp; Steel</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Site Location
                    </label>
                    <input
                      type="text"
                      required
                      value={galleryForm.location}
                      onChange={(e) => setGalleryForm({ ...galleryForm, location: e.target.value })}
                      className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-white text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      {galleryForm.mediaType === 'video' ? 'Duration Label' : 'Capture Date'}
                    </label>
                    <input
                      type="text"
                      value={
                        galleryForm.mediaType === 'video'
                          ? galleryForm.durationLabel || ''
                          : galleryForm.captureDate
                      }
                      onChange={(e) =>
                        galleryForm.mediaType === 'video'
                          ? setGalleryForm({ ...galleryForm, durationLabel: e.target.value })
                          : setGalleryForm({ ...galleryForm, captureDate: e.target.value })
                      }
                      placeholder={
                        galleryForm.mediaType === 'video' ? 'e.g. 01:30 Field Reel' : 'December 2026'
                      }
                      className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-white text-sm"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Thumbnail / Cover Photo
                    </label>
                    <select
                      value={
                        IMAGE_PRESETS.some((p) => p.url === galleryForm.thumbnailUrl)
                          ? galleryForm.thumbnailUrl
                          : '__custom__'
                      }
                      onChange={(e) => {
                        if (e.target.value !== '__custom__') {
                          setGalleryForm({
                            ...galleryForm,
                            thumbnailUrl: e.target.value,
                            mediaUrl:
                              galleryForm.mediaType === 'photo'
                                ? e.target.value
                                : galleryForm.mediaUrl,
                          });
                        }
                      }}
                      className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-white text-xs mb-2"
                    >
                      {IMAGE_PRESETS.map((preset) => (
                        <option key={preset.label} value={preset.url}>
                          {preset.label}
                        </option>
                      ))}
                      <option value="__custom__">Custom Cover URL</option>
                    </select>
                    <input
                      type="text"
                      value={galleryForm.thumbnailUrl}
                      onChange={(e) =>
                        setGalleryForm({ ...galleryForm, thumbnailUrl: e.target.value })
                      }
                      placeholder="https://... cover photo URL"
                      className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-white text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      {galleryForm.mediaType === 'video'
                        ? 'Video URL (YouTube, MP4, or reel:id)'
                        : 'Full Photo URL'}
                    </label>
                    <input
                      type="text"
                      required
                      value={galleryForm.mediaUrl}
                      onChange={(e) => setGalleryForm({ ...galleryForm, mediaUrl: e.target.value })}
                      placeholder={
                        galleryForm.mediaType === 'video'
                          ? 'https://youtube.com/watch?v=... or https://.../site.mp4'
                          : 'Matches thumbnail or full-resolution photo URL'
                      }
                      className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-white text-sm"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Engineering Description
                  </label>
                  <textarea
                    rows={2}
                    required
                    value={galleryForm.summary}
                    onChange={(e) => setGalleryForm({ ...galleryForm, summary: e.target.value })}
                    className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-white text-sm"
                  />
                </div>

                <button
                  type="submit"
                  disabled={busy}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#08295E] hover:bg-[#0D3B82] text-white text-sm font-bold cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                  {editingGalleryId ? 'Update Gallery Item' : 'Publish to Gallery'}
                </button>
              </form>

              <div className="divide-y divide-slate-200 border border-slate-200 rounded-xl">
                {galleryItems.map((item) => (
                  <div
                    key={item.id}
                    className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                  >
                    <div className="space-y-0.5">
                      <div className="flex flex-wrap items-center gap-2">
                        <p className="font-semibold text-[#08295E] text-sm">{item.title}</p>
                        <span className="text-xs font-semibold text-[#0C3B82]">
                          {item.mediaType === 'video' ? 'Video' : 'Photo'} · {item.category}
                        </span>
                      </div>
                      <p className="text-xs text-slate-500">
                        {item.location} · {item.captureDate}
                      </p>
                    </div>
                    <div className="flex items-center gap-1 shrink-0">
                      <button
                        type="button"
                        onClick={() => handleEditGalleryItem(item)}
                        className="p-2 text-slate-600 hover:text-[#0C3B82] cursor-pointer"
                        aria-label={`Edit ${item.title}`}
                      >
                        <Pencil className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDeleteGalleryItem(item.id)}
                        className="p-2 text-slate-500 hover:text-red-700 cursor-pointer"
                        aria-label={`Delete ${item.title}`}
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 4. WEBSITE & SEO SETTINGS */}
          {activeTab === 'website' && (
            <form onSubmit={handleSaveWebsiteConfig} className="space-y-6">
              <div className="border-b border-slate-200 pb-4">
                <h2 className="font-display text-2xl font-bold text-[#08295E]">
                  Website, Company &amp; SEO Editor
                </h2>
                <p className="text-xs text-slate-600 mt-0.5">
                  Edit the entire website copy, company details, WhatsApp routing number, and search metadata.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Company Name
                  </label>
                  <input
                    type="text"
                    required
                    value={configDraft.companyName}
                    onChange={(e) =>
                      setConfigDraft({ ...configDraft, companyName: e.target.value })
                    }
                    className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Corporate Tagline
                  </label>
                  <input
                    type="text"
                    required
                    value={configDraft.tagline}
                    onChange={(e) => setConfigDraft({ ...configDraft, tagline: e.target.value })}
                    className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Hero Kicker
                  </label>
                  <input
                    type="text"
                    required
                    value={configDraft.heroKicker}
                    onChange={(e) =>
                      setConfigDraft({ ...configDraft, heroKicker: e.target.value })
                    }
                    className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Hero Headline
                  </label>
                  <input
                    type="text"
                    required
                    value={configDraft.heroHeadline}
                    onChange={(e) =>
                      setConfigDraft({ ...configDraft, heroHeadline: e.target.value })
                    }
                    className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Hero Gold Accent Words
                  </label>
                  <input
                    type="text"
                    required
                    value={configDraft.heroAccent}
                    onChange={(e) =>
                      setConfigDraft({ ...configDraft, heroAccent: e.target.value })
                    }
                    className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Hero Subheadline
                </label>
                <textarea
                  rows={2}
                  required
                  value={configDraft.heroSubheadline}
                  onChange={(e) =>
                    setConfigDraft({ ...configDraft, heroSubheadline: e.target.value })
                  }
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  About Us Summary
                </label>
                <textarea
                  rows={3}
                  required
                  value={configDraft.aboutSummary}
                  onChange={(e) =>
                    setConfigDraft({ ...configDraft, aboutSummary: e.target.value })
                  }
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Mission</label>
                  <textarea
                    rows={2}
                    required
                    value={configDraft.mission}
                    onChange={(e) => setConfigDraft({ ...configDraft, mission: e.target.value })}
                    className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Vision</label>
                  <textarea
                    rows={2}
                    required
                    value={configDraft.vision}
                    onChange={(e) => setConfigDraft({ ...configDraft, vision: e.target.value })}
                    className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Years Experience
                  </label>
                  <input
                    type="number"
                    required
                    value={configDraft.yearsExperience}
                    onChange={(e) =>
                      setConfigDraft({ ...configDraft, yearsExperience: Number(e.target.value) })
                    }
                    className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm tabular-nums"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Projects Delivered
                  </label>
                  <input
                    type="number"
                    required
                    value={configDraft.projectsDelivered}
                    onChange={(e) =>
                      setConfigDraft({
                        ...configDraft,
                        projectsDelivered: Number(e.target.value),
                      })
                    }
                    className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm tabular-nums"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Safety Record
                  </label>
                  <input
                    type="text"
                    required
                    value={configDraft.safetyCompliance}
                    onChange={(e) =>
                      setConfigDraft({ ...configDraft, safetyCompliance: e.target.value })
                    }
                    className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    RC Number
                  </label>
                  <input
                    type="text"
                    required
                    value={configDraft.rcNumber}
                    onChange={(e) => setConfigDraft({ ...configDraft, rcNumber: e.target.value })}
                    className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    WhatsApp Number (digits w/ country code)
                  </label>
                  <input
                    type="text"
                    required
                    value={configDraft.whatsappNumber}
                    onChange={(e) =>
                      setConfigDraft({ ...configDraft, whatsappNumber: e.target.value })
                    }
                    className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm font-mono"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Display Phone
                  </label>
                  <input
                    type="text"
                    required
                    value={configDraft.phone}
                    onChange={(e) => setConfigDraft({ ...configDraft, phone: e.target.value })}
                    className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Contact Email
                  </label>
                  <input
                    type="email"
                    required
                    value={configDraft.email}
                    onChange={(e) => setConfigDraft({ ...configDraft, email: e.target.value })}
                    className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="sm:col-span-1">
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    HQ Address
                  </label>
                  <input
                    type="text"
                    required
                    value={configDraft.hqAddress}
                    onChange={(e) =>
                      setConfigDraft({ ...configDraft, hqAddress: e.target.value })
                    }
                    className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    HQ Latitude
                  </label>
                  <input
                    type="number"
                    step="any"
                    required
                    value={configDraft.hqLat}
                    onChange={(e) =>
                      setConfigDraft({ ...configDraft, hqLat: Number(e.target.value) })
                    }
                    className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm font-mono tabular-nums"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    HQ Longitude
                  </label>
                  <input
                    type="number"
                    step="any"
                    required
                    value={configDraft.hqLng}
                    onChange={(e) =>
                      setConfigDraft({ ...configDraft, hqLng: Number(e.target.value) })
                    }
                    className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm font-mono tabular-nums"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-slate-200">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    SEO Page Title
                  </label>
                  <input
                    type="text"
                    required
                    value={configDraft.seoTitle}
                    onChange={(e) => setConfigDraft({ ...configDraft, seoTitle: e.target.value })}
                    className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    SEO Meta Description
                  </label>
                  <input
                    type="text"
                    required
                    value={configDraft.seoDescription}
                    onChange={(e) =>
                      setConfigDraft({ ...configDraft, seoDescription: e.target.value })
                    }
                    className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
                  />
                </div>
              </div>

              <div className="space-y-3 pt-2 border-t border-slate-200">
                <p className="text-xs font-semibold text-[#08295E]">
                  Social Media Profile Links (Displayed Across All Pages)
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {[
                    { key: 'socialFacebook' as const, label: 'Facebook URL' },
                    { key: 'socialInstagram' as const, label: 'Instagram URL' },
                    { key: 'socialLinkedin' as const, label: 'LinkedIn URL' },
                    { key: 'socialX' as const, label: 'X (Twitter) URL' },
                    { key: 'socialYoutube' as const, label: 'YouTube URL' },
                    { key: 'socialTiktok' as const, label: 'TikTok URL' },
                  ].map((field) => (
                    <div key={field.key}>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        {field.label}
                      </label>
                      <input
                        type="url"
                        value={configDraft[field.key] ?? ''}
                        onChange={(e) =>
                          setConfigDraft({ ...configDraft, [field.key]: e.target.value })
                        }
                        placeholder="https://..."
                        className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
                      />
                    </div>
                  ))}
                </div>
              </div>

              <button
                type="submit"
                disabled={busy}
                className="px-6 py-3 rounded-xl bg-[#08295E] hover:bg-[#0D3B82] text-white text-sm font-bold cursor-pointer"
              >
                {busy ? 'Saving...' : 'Save Website Settings'}
              </button>
            </form>
          )}

          {/* 5. TESTIMONIALS */}
          {activeTab === 'testimonials' && (
            <div className="space-y-6">
              <h2 className="font-display text-2xl font-bold text-[#08295E] border-b border-slate-200 pb-4">
                Client Testimonials
              </h2>
              <form onSubmit={handleSaveTestimonial} className="space-y-4 bg-slate-50/80 p-5 rounded-xl">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <input
                    type="text"
                    required
                    placeholder="Client Name"
                    value={testForm.clientName}
                    onChange={(e) => setTestForm({ ...testForm, clientName: e.target.value })}
                    className="px-3 py-2 rounded-lg border border-slate-300 bg-white text-sm"
                  />
                  <input
                    type="text"
                    required
                    placeholder="Role & Organization"
                    value={testForm.roleOrCompany}
                    onChange={(e) => setTestForm({ ...testForm, roleOrCompany: e.target.value })}
                    className="px-3 py-2 rounded-lg border border-slate-300 bg-white text-sm"
                  />
                  <input
                    type="text"
                    placeholder="Project Title"
                    value={testForm.projectTitle}
                    onChange={(e) => setTestForm({ ...testForm, projectTitle: e.target.value })}
                    className="px-3 py-2 rounded-lg border border-slate-300 bg-white text-sm"
                  />
                </div>
                <textarea
                  rows={2}
                  required
                  placeholder="Client quote..."
                  value={testForm.quote}
                  onChange={(e) => setTestForm({ ...testForm, quote: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-white text-sm"
                />
                <button
                  type="submit"
                  disabled={busy}
                  className="px-5 py-2.5 rounded-xl bg-[#08295E] text-white text-sm font-bold cursor-pointer"
                >
                  {editingTestimonialId ? 'Update Testimonial' : 'Add Testimonial'}
                </button>
              </form>

              <div className="divide-y divide-slate-200 border border-slate-200 rounded-xl">
                {testimonials.map((t) => (
                  <div key={t.id} className="p-4 flex items-start justify-between gap-4">
                    <div>
                      <p className="text-sm text-slate-700">&ldquo;{t.quote}&rdquo;</p>
                      <p className="text-xs font-semibold text-[#08295E] mt-1">
                        {t.clientName} · {t.roleOrCompany}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleDeleteTestimonial(t.id)}
                      className="p-2 text-slate-500 hover:text-red-700 cursor-pointer"
                      aria-label={`Delete testimonial from ${t.clientName}`}
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 6. CLIENT INQUIRIES */}
          {activeTab === 'inquiries' && (
            <div className="space-y-6">
              <div className="border-b border-slate-200 pb-4">
                <h2 className="font-display text-2xl font-bold text-[#08295E]">
                  Client Inquiries &amp; WhatsApp Leads
                </h2>
                <p className="text-xs text-slate-600 mt-0.5">
                  Every submission from the Contact Form is stored securely here before WhatsApp redirection.
                </p>
              </div>

              {inquiries.length === 0 ? (
                <div className="p-10 text-center border border-slate-200 rounded-2xl text-sm text-slate-600">
                  No client inquiries submitted yet.
                </div>
              ) : (
                <div className="space-y-4">
                  {inquiries.map((inq) => (
                    <div
                      key={inq.id}
                      className="p-5 rounded-xl border border-slate-200 space-y-3 bg-white"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <div>
                          <p className="font-bold text-[#08295E]">{inq.fullName}</p>
                          <p className="text-xs text-slate-500">
                            {inq.email} · {inq.phone} · {inq.projectType} · {inq.location}
                          </p>
                        </div>
                        <div className="flex items-center gap-2">
                          <select
                            value={inq.status}
                            onChange={(e) =>
                              handleUpdateInquiry(inq.id, e.target.value as InquiryStatus)
                            }
                            className="px-2.5 py-1.5 rounded-lg border border-slate-300 text-xs font-semibold bg-slate-50"
                          >
                            <option value="new">New</option>
                            <option value="contacted">Contacted</option>
                            <option value="archived">Archived</option>
                          </select>
                          <a
                            href={`https://wa.me/${formatWhatsAppDigits(inq.phone)}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#16A34A] text-white text-xs font-semibold"
                          >
                            <MessageCircle className="w-3.5 h-3.5" />
                            WhatsApp
                          </a>
                          <button
                            type="button"
                            onClick={() => handleDeleteInquiry(inq.id)}
                            className="p-1.5 text-slate-400 hover:text-red-700 cursor-pointer"
                            aria-label="Delete inquiry"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                      <p className="text-sm text-slate-700">{inq.message}</p>
                      <p className="text-xs text-slate-500">Budget: {inq.budgetRange}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* 7. ADMIN ACCESS */}
          {activeTab === 'admins' && (
            <div className="space-y-6">
              <div className="border-b border-slate-200 pb-4">
                <h2 className="font-display text-2xl font-bold text-[#08295E]">
                  Administrator Access Control
                </h2>
                <p className="text-xs text-slate-600 mt-0.5">
                  Primary Super Admin: <span className="font-mono">{BOOTSTRAP_ADMIN_EMAIL}</span>
                </p>
              </div>

              <form onSubmit={handleAddAdmin} className="grid grid-cols-1 sm:grid-cols-4 gap-3 bg-slate-50/80 p-4 rounded-xl">
                <input
                  type="text"
                  required
                  placeholder="Firebase User UID"
                  value={newAdminUid}
                  onChange={(e) => setNewAdminUid(e.target.value)}
                  className="px-3 py-2 rounded-lg border border-slate-300 bg-white text-sm font-mono"
                />
                <input
                  type="email"
                  required
                  placeholder="Email Address"
                  value={newAdminEmail}
                  onChange={(e) => setNewAdminEmail(e.target.value)}
                  className="px-3 py-2 rounded-lg border border-slate-300 bg-white text-sm"
                />
                <input
                  type="text"
                  required
                  placeholder="Display Name"
                  value={newAdminName}
                  onChange={(e) => setNewAdminName(e.target.value)}
                  className="px-3 py-2 rounded-lg border border-slate-300 bg-white text-sm"
                />
                <button
                  type="submit"
                  disabled={busy}
                  className="px-4 py-2 rounded-lg bg-[#08295E] text-white text-sm font-bold cursor-pointer"
                >
                  Grant Access
                </button>
              </form>

              <div className="divide-y divide-slate-200 border border-slate-200 rounded-xl">
                {admins.map((adm) => (
                  <div key={adm.id} className="p-4 flex items-center justify-between text-sm">
                    <div>
                      <p className="font-semibold text-[#08295E]">{adm.displayName}</p>
                      <p className="text-xs text-slate-500">
                        {adm.email} · UID: <span className="font-mono">{adm.id}</span>
                      </p>
                    </div>
                    <span className="text-xs font-semibold text-slate-600">{adm.role}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
