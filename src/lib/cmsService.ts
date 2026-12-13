import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  limit,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  writeBatch,
} from 'firebase/firestore';
import {
  DEFAULT_GALLERY_ITEMS,
  DEFAULT_POSTS,
  DEFAULT_PROJECTS,
  DEFAULT_SITE_CONFIG,
  DEFAULT_TEAM_MEMBERS,
  DEFAULT_TESTIMONIALS,
  FIELD_STEEL_FRAME_IMAGE,
  INFRA_IMAGE_PATH,
} from '../data/defaultData';
import type {
  AdminUserItem,
  GalleryCategory,
  GalleryItem,
  InquiryItem,
  InquiryStatus,
  PostItem,
  ProjectItem,
  SiteConfig,
  TeamMember,
  TestimonialItem,
} from '../types';
import {
  auth,
  clampNumber,
  clampString,
  db,
  handleFirestoreError,
  OperationType,
} from './firebase';

const LEGACY_DOLLAR_TO_NAIRA: Record<string, string> = {
  '$14.8M': '₦18.5B',
  '$1.4M': '₦480M',
  '$9.1M': '₦3.2B',
  '$680k': '₦145M',
  '$8.2M': '₦7.8B',
  '$26.4M': '₦34.6B',
  '$11.5M': '₦9.4B',
};

export function sanitizeImageUrl(url: string): string {
  const trimmed = url.trim();
  if (!trimmed) return '';
  if (trimmed.startsWith('/src/assets/') || trimmed.startsWith('/assets/')) {
    return trimmed;
  }
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
      return trimmed.slice(0, 500);
    }
  } catch {
    return '';
  }
  return '';
}

export function sanitizeGalleryMediaUrl(url: string): string {
  const trimmed = url.trim();
  if (!trimmed) return '';
  if (trimmed.startsWith('reel:')) {
    return trimmed.slice(0, 100);
  }
  return sanitizeImageUrl(trimmed);
}

export function formatWhatsAppDigits(raw: string): string {
  const digits = raw.replace(/\D/g, '');
  if (!digits) return '2348062629810';
  if (digits.length === 11 && digits.startsWith('0')) {
    return `234${digits.slice(1)}`;
  }
  return digits;
}

export function buildWhatsAppUrl(
  whatsappNumber: string,
  payload: {
    fullName: string;
    email: string;
    phone: string;
    projectType: string;
    location: string;
    budgetRange: string;
    message: string;
  }
): string {
  const digits = formatWhatsAppDigits(whatsappNumber);
  const lines = [
    `Hello Solid and Strong's Construction Company Limited,`,
    ``,
    `*New Project Inquiry*`,
    `Name: ${payload.fullName}`,
    `Phone: ${payload.phone}`,
    `Email: ${payload.email}`,
    `Sector: ${payload.projectType}`,
    `Site Location: ${payload.location}`,
    `Estimated Budget: ${payload.budgetRange}`,
    `Details: ${payload.message}`,
  ];
  return `https://wa.me/${digits}?text=${encodeURIComponent(lines.join('\n'))}`;
}

export async function fetchPublicContent(): Promise<{
  siteConfig: SiteConfig;
  projects: ProjectItem[];
  posts: PostItem[];
  testimonials: TestimonialItem[];
  teamMembers: TeamMember[];
  galleryItems: GalleryItem[];
  isFromFirestore: boolean;
}> {
  let siteConfig = DEFAULT_SITE_CONFIG;
  let projects: ProjectItem[] = DEFAULT_PROJECTS;
  let posts: PostItem[] = DEFAULT_POSTS;
  let testimonials: TestimonialItem[] = DEFAULT_TESTIMONIALS;
  let teamMembers: TeamMember[] = DEFAULT_TEAM_MEMBERS;
  let galleryItems: GalleryItem[] = DEFAULT_GALLERY_ITEMS;
  let isFromFirestore = false;

  try {
    const [configRes, projectsRes, postsRes, testRes, teamRes, galleryRes] =
      await Promise.allSettled([
        getDoc(doc(db, 'siteConfig', 'main')),
        getDocs(query(collection(db, 'projects'), orderBy('createdAt', 'desc'), limit(50))),
        getDocs(query(collection(db, 'posts'), orderBy('createdAt', 'desc'), limit(30))),
        getDocs(query(collection(db, 'testimonials'), orderBy('createdAt', 'desc'), limit(20))),
        getDocs(query(collection(db, 'teamMembers'), orderBy('displayOrder', 'asc'), limit(30))),
        getDocs(query(collection(db, 'mediaGallery'), orderBy('displayOrder', 'asc'), limit(60))),
      ]);

    const hasRemoteConfig = configRes.status === 'fulfilled' && configRes.value.exists();

    if (hasRemoteConfig) {
      const remoteConfig = configRes.value.data() as Partial<SiteConfig>;
      const legacySubheadline =
        'We engineer, construct, and deliver durable commercial towers, civil infrastructure, and modern residential estates on schedule and to international structural standards.';
      siteConfig = {
        ...DEFAULT_SITE_CONFIG,
        ...remoteConfig,
        heroSubheadline:
          !remoteConfig.heroSubheadline || remoteConfig.heroSubheadline === legacySubheadline
            ? DEFAULT_SITE_CONFIG.heroSubheadline
            : remoteConfig.heroSubheadline,
        phone:
          remoteConfig.phone === '+234 800 555 0194'
            ? DEFAULT_SITE_CONFIG.phone
            : (remoteConfig.phone ?? DEFAULT_SITE_CONFIG.phone),
        whatsappNumber:
          remoteConfig.whatsappNumber === '2348005550194'
            ? DEFAULT_SITE_CONFIG.whatsappNumber
            : (remoteConfig.whatsappNumber ?? DEFAULT_SITE_CONFIG.whatsappNumber),
      };
      isFromFirestore = true;
    }

    if (projectsRes.status === 'fulfilled') {
      if (!projectsRes.value.empty) {
        projects = projectsRes.value.docs.map((d) => {
          const data = d.data() as Omit<ProjectItem, 'id'>;
          return {
            id: d.id,
            ...data,
            budgetLabel: LEGACY_DOLLAR_TO_NAIRA[data.budgetLabel] ?? data.budgetLabel,
            imageUrl:
              d.id === 'proj-delta-logistics' && data.imageUrl === INFRA_IMAGE_PATH
                ? FIELD_STEEL_FRAME_IMAGE
                : data.imageUrl,
          };
        });
        isFromFirestore = true;
      } else if (hasRemoteConfig) {
        projects = [];
      }
    }

    if (postsRes.status === 'fulfilled') {
      if (!postsRes.value.empty) {
        posts = postsRes.value.docs.map((d) => ({
          id: d.id,
          ...(d.data() as Omit<PostItem, 'id'>),
        }));
        isFromFirestore = true;
      } else if (hasRemoteConfig) {
        posts = [];
      }
    }

    if (testRes.status === 'fulfilled') {
      if (!testRes.value.empty) {
        testimonials = testRes.value.docs.map((d) => ({
          id: d.id,
          ...(d.data() as Omit<TestimonialItem, 'id'>),
        }));
        isFromFirestore = true;
      } else if (hasRemoteConfig) {
        testimonials = [];
      }
    }

    if (teamRes.status === 'fulfilled') {
      if (!teamRes.value.empty) {
        const fetched = teamRes.value.docs.map((d) => {
          const data = d.data() as Omit<TeamMember, 'id'>;
          const defaultMatch = DEFAULT_TEAM_MEMBERS.find((m) => m.id === d.id);
          const resolvedImage = data.imageUrl?.trim() || defaultMatch?.imageUrl || '';
          if (d.id === 'team-chief-civil' && data.fullName === 'Engr. Tunde Adebayo') {
            return {
              id: d.id,
              ...data,
              fullName: 'Ogbodo Kingsley Chinonso',
              phone: '09070575179',
              imageUrl: resolvedImage,
            };
          }
          return {
            id: d.id,
            ...data,
            imageUrl: resolvedImage,
          };
        });
        const hasGeneralManager = fetched.some(
          (m) =>
            m.id === 'team-general-manager' ||
            m.role.toLowerCase().includes('general manager')
        );
        const gmDefault = DEFAULT_TEAM_MEMBERS.find((m) => m.id === 'team-general-manager');
        teamMembers =
          !hasGeneralManager && gmDefault
            ? [fetched[0], gmDefault, ...fetched.slice(1)].filter(Boolean)
            : fetched;
        isFromFirestore = true;
      }
    }

    if (galleryRes.status === 'fulfilled') {
      if (!galleryRes.value.empty) {
        galleryItems = galleryRes.value.docs.map((d) => ({
          id: d.id,
          ...(d.data() as Omit<GalleryItem, 'id'>),
        }));
        isFromFirestore = true;
      }
    }
  } catch (error) {
    console.warn('Using default portfolio content while Firestore initializes:', error);
  }

  return {
    siteConfig,
    projects,
    posts,
    testimonials,
    teamMembers,
    galleryItems,
    isFromFirestore,
  };
}

export async function seedInitialContentToFirestore(): Promise<void> {
  const uid = auth.currentUser?.uid;
  if (!uid) throw new Error('Admin authentication required');

  try {
    const batch = writeBatch(db);
    batch.set(doc(db, 'siteConfig', 'main'), {
      ...DEFAULT_SITE_CONFIG,
      updatedAt: serverTimestamp(),
      updatedBy: uid,
    });

    for (const proj of DEFAULT_PROJECTS) {
      const { id, ...rest } = proj;
      batch.set(doc(db, 'projects', id), {
        ...rest,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
        createdBy: uid,
      });
    }

    for (const post of DEFAULT_POSTS) {
      const { id, ...rest } = post;
      batch.set(doc(db, 'posts', id), {
        ...rest,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
        createdBy: uid,
      });
    }

    for (const t of DEFAULT_TESTIMONIALS) {
      const { id, ...rest } = t;
      batch.set(doc(db, 'testimonials', id), {
        ...rest,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
        createdBy: uid,
      });
    }

    for (const member of DEFAULT_TEAM_MEMBERS) {
      const { id, ...rest } = member;
      batch.set(doc(db, 'teamMembers', id), {
        ...rest,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
        createdBy: uid,
      });
    }

    for (const item of DEFAULT_GALLERY_ITEMS) {
      const { id, ...rest } = item;
      batch.set(doc(db, 'mediaGallery', id), {
        ...rest,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
        createdBy: uid,
      });
    }

    await batch.commit();
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, 'siteConfig/main');
  }
}

export async function saveSiteConfig(config: SiteConfig): Promise<void> {
  const uid = auth.currentUser?.uid;
  if (!uid) throw new Error('Admin authentication required');

  const payload = {
    companyName: clampString(config.companyName, 140),
    tagline: clampString(config.tagline, 180),
    heroKicker: clampString(config.heroKicker, 80),
    heroHeadline: clampString(config.heroHeadline, 120),
    heroAccent: clampString(config.heroAccent, 60),
    heroSubheadline: clampString(config.heroSubheadline, 360),
    aboutTitle: clampString(config.aboutTitle, 80),
    aboutSummary: clampString(config.aboutSummary, 1200),
    mission: clampString(config.mission, 600),
    vision: clampString(config.vision, 600),
    yearsExperience: clampNumber(Number(config.yearsExperience), 0, 200),
    projectsDelivered: clampNumber(Number(config.projectsDelivered), 0, 100000),
    safetyCompliance: clampString(config.safetyCompliance, 40) || '99.4% LTI-Free',
    rcNumber: clampString(config.rcNumber, 60) || 'RC-8492104',
    hqAddress: clampString(config.hqAddress, 240),
    hqLat: clampNumber(Number(config.hqLat), -90, 90),
    hqLng: clampNumber(Number(config.hqLng), -180, 180),
    phone: clampString(config.phone, 40),
    whatsappNumber: clampString(config.whatsappNumber, 30),
    email: clampString(config.email, 120),
    seoTitle: clampString(config.seoTitle, 120),
    seoDescription: clampString(config.seoDescription, 220),
    socialFacebook: sanitizeImageUrl(config.socialFacebook || '').slice(0, 300),
    socialInstagram: sanitizeImageUrl(config.socialInstagram || '').slice(0, 300),
    socialLinkedin: sanitizeImageUrl(config.socialLinkedin || '').slice(0, 300),
    socialX: sanitizeImageUrl(config.socialX || '').slice(0, 300),
    socialYoutube: sanitizeImageUrl(config.socialYoutube || '').slice(0, 300),
    socialTiktok: sanitizeImageUrl(config.socialTiktok || '').slice(0, 300),
    updatedAt: serverTimestamp(),
    updatedBy: uid,
  };

  try {
    await setDoc(doc(db, 'siteConfig', 'main'), payload);
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, 'siteConfig/main');
  }
}

export async function upsertProject(
  project: Omit<ProjectItem, 'id'>,
  existingId?: string
): Promise<string> {
  const uid = auth.currentUser?.uid;
  if (!uid) throw new Error('Admin authentication required');

  const cleanBase = {
    title: clampString(project.title, 140),
    status: project.status === 'ongoing' ? 'ongoing' : 'concluded',
    sector: clampString(project.sector, 80),
    location: clampString(project.location, 160),
    lat: clampNumber(Number(project.lat), -90, 90),
    lng: clampNumber(Number(project.lng), -180, 180),
    progressPercent: clampNumber(Number(project.progressPercent), 0, 100),
    budgetLabel: clampString(project.budgetLabel || 'On Request', 60),
    clientName: clampString(project.clientName || 'Private Client', 120),
    timeline: clampString(project.timeline || 'TBD', 80),
    summary: clampString(project.summary, 600),
    scope: clampString(project.scope || '', 1600),
    imageUrl: sanitizeImageUrl(project.imageUrl || ''),
    featured: Boolean(project.featured),
  };

  try {
    if (existingId) {
      await updateDoc(doc(db, 'projects', existingId), {
        ...cleanBase,
        updatedAt: serverTimestamp(),
      });
      return existingId;
    } else {
      const ref = await addDoc(collection(db, 'projects'), {
        ...cleanBase,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
        createdBy: uid,
      });
      return ref.id;
    }
  } catch (error) {
    handleFirestoreError(
      error,
      existingId ? OperationType.UPDATE : OperationType.CREATE,
      existingId ? `projects/${existingId}` : 'projects'
    );
  }
}

export async function deleteProject(projectId: string): Promise<void> {
  try {
    await deleteDoc(doc(db, 'projects', projectId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, `projects/${projectId}`);
  }
}

export async function upsertPost(
  post: Omit<PostItem, 'id'>,
  existingId?: string
): Promise<string> {
  const uid = auth.currentUser?.uid;
  if (!uid) throw new Error('Admin authentication required');

  const validCategories = ['Site Update', 'Engineering', 'Company News', 'Milestone'];
  const category = validCategories.includes(post.category) ? post.category : 'Site Update';

  const cleanBase = {
    title: clampString(post.title, 160),
    category,
    excerpt: clampString(post.excerpt, 400),
    content: clampString(post.content, 4000),
    authorName: clampString(post.authorName, 100),
    publishedDate: clampString(post.publishedDate, 40),
    imageUrl: sanitizeImageUrl(post.imageUrl || ''),
    featured: Boolean(post.featured),
  };

  try {
    if (existingId) {
      await updateDoc(doc(db, 'posts', existingId), {
        ...cleanBase,
        updatedAt: serverTimestamp(),
      });
      return existingId;
    } else {
      const ref = await addDoc(collection(db, 'posts'), {
        ...cleanBase,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
        createdBy: uid,
      });
      return ref.id;
    }
  } catch (error) {
    handleFirestoreError(
      error,
      existingId ? OperationType.UPDATE : OperationType.CREATE,
      existingId ? `posts/${existingId}` : 'posts'
    );
  }
}

export async function deletePost(postId: string): Promise<void> {
  try {
    await deleteDoc(doc(db, 'posts', postId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, `posts/${postId}`);
  }
}

export async function upsertTestimonial(
  item: Omit<TestimonialItem, 'id'>,
  existingId?: string
): Promise<string> {
  const uid = auth.currentUser?.uid;
  if (!uid) throw new Error('Admin authentication required');

  const cleanBase = {
    clientName: clampString(item.clientName, 100),
    roleOrCompany: clampString(item.roleOrCompany, 120),
    projectTitle: clampString(item.projectTitle || '', 140),
    quote: clampString(item.quote, 600),
    rating: clampNumber(Number(item.rating), 1, 5),
  };

  try {
    if (existingId) {
      await updateDoc(doc(db, 'testimonials', existingId), {
        ...cleanBase,
        updatedAt: serverTimestamp(),
      });
      return existingId;
    } else {
      const ref = await addDoc(collection(db, 'testimonials'), {
        ...cleanBase,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
        createdBy: uid,
      });
      return ref.id;
    }
  } catch (error) {
    handleFirestoreError(
      error,
      existingId ? OperationType.UPDATE : OperationType.CREATE,
      existingId ? `testimonials/${existingId}` : 'testimonials'
    );
  }
}

export async function deleteTestimonial(testimonialId: string): Promise<void> {
  try {
    await deleteDoc(doc(db, 'testimonials', testimonialId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, `testimonials/${testimonialId}`);
  }
}

export async function upsertTeamMember(
  member: Omit<TeamMember, 'id'>,
  existingId?: string
): Promise<string> {
  const uid = auth.currentUser?.uid;
  if (!uid) throw new Error('Admin authentication required');

  const tier =
    member.tier === 'ceo' || member.tier === 'management' ? member.tier : 'staff';

  const cleanBase = {
    fullName: clampString(member.fullName, 120),
    role: clampString(member.role, 120),
    tier,
    department: clampString(member.department || 'Engineering', 100),
    qualifications: clampString(member.qualifications || '', 140),
    yearsExperience: clampNumber(Number(member.yearsExperience), 0, 80),
    email: clampString(member.email || '', 140),
    phone: clampString(member.phone || '', 40),
    bio: clampString(member.bio, 800),
    imageUrl: sanitizeImageUrl(member.imageUrl || ''),
    displayOrder: clampNumber(Number(member.displayOrder), 0, 1000),
  };

  try {
    if (existingId) {
      await updateDoc(doc(db, 'teamMembers', existingId), {
        ...cleanBase,
        updatedAt: serverTimestamp(),
      });
      return existingId;
    } else {
      const ref = await addDoc(collection(db, 'teamMembers'), {
        ...cleanBase,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
        createdBy: uid,
      });
      return ref.id;
    }
  } catch (error) {
    handleFirestoreError(
      error,
      existingId ? OperationType.UPDATE : OperationType.CREATE,
      existingId ? `teamMembers/${existingId}` : 'teamMembers'
    );
  }
}

export async function deleteTeamMember(memberId: string): Promise<void> {
  try {
    await deleteDoc(doc(db, 'teamMembers', memberId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, `teamMembers/${memberId}`);
  }
}

export async function upsertGalleryItem(
  item: Omit<GalleryItem, 'id'>,
  existingId?: string
): Promise<string> {
  const uid = auth.currentUser?.uid;
  if (!uid) throw new Error('Admin authentication required');

  const validCategories: GalleryCategory[] = [
    'Commercial',
    'Residential',
    'Civil & Steel',
    'Site Progress',
  ];
  const category: GalleryCategory = validCategories.includes(item.category)
    ? item.category
    : 'Site Progress';

  const cleanThumb = sanitizeImageUrl(item.thumbnailUrl || '');
  const cleanMedia =
    item.mediaType === 'video'
      ? sanitizeGalleryMediaUrl(item.mediaUrl || '') || 'reel:aerial-corridor'
      : sanitizeImageUrl(item.mediaUrl || cleanThumb) || cleanThumb;

  const cleanBase = {
    title: clampString(item.title, 160),
    mediaType: item.mediaType === 'video' ? ('video' as const) : ('photo' as const),
    category,
    location: clampString(item.location, 160),
    captureDate: clampString(item.captureDate || 'December 2026', 40),
    durationLabel: clampString(item.durationLabel || '', 40),
    summary: clampString(item.summary, 600),
    thumbnailUrl: cleanThumb,
    mediaUrl: cleanMedia,
    storyFrames: Array.isArray(item.storyFrames)
      ? item.storyFrames.map((f) => sanitizeImageUrl(f)).filter(Boolean).slice(0, 10)
      : [],
    featured: Boolean(item.featured),
    displayOrder: clampNumber(Number(item.displayOrder), 0, 1000),
  };

  try {
    if (existingId) {
      await updateDoc(doc(db, 'mediaGallery', existingId), {
        ...cleanBase,
        updatedAt: serverTimestamp(),
      });
      return existingId;
    } else {
      const ref = await addDoc(collection(db, 'mediaGallery'), {
        ...cleanBase,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
        createdBy: uid,
      });
      return ref.id;
    }
  } catch (error) {
    handleFirestoreError(
      error,
      existingId ? OperationType.UPDATE : OperationType.CREATE,
      existingId ? `mediaGallery/${existingId}` : 'mediaGallery'
    );
  }
}

export async function deleteGalleryItem(itemId: string): Promise<void> {
  try {
    await deleteDoc(doc(db, 'mediaGallery', itemId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, `mediaGallery/${itemId}`);
  }
}

export async function submitInquiry(payload: {
  fullName: string;
  email: string;
  phone: string;
  projectType: string;
  location: string;
  budgetRange: string;
  message: string;
}): Promise<string> {
  const cleanPayload = {
    fullName: clampString(payload.fullName, 120),
    email: clampString(payload.email, 140),
    phone: clampString(payload.phone, 40),
    projectType: clampString(payload.projectType, 80),
    location: clampString(payload.location, 160),
    budgetRange: clampString(payload.budgetRange || 'To be discussed', 80),
    message: clampString(payload.message, 1500),
    status: 'new' as const,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  };

  try {
    const ref = await addDoc(collection(db, 'inquiries'), cleanPayload);
    return ref.id;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, 'inquiries');
  }
}

export async function fetchInquiries(): Promise<InquiryItem[]> {
  try {
    const snap = await getDocs(
      query(collection(db, 'inquiries'), orderBy('createdAt', 'desc'), limit(50))
    );
    return snap.docs.map((d) => ({
      id: d.id,
      ...(d.data() as Omit<InquiryItem, 'id'>),
    }));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, 'inquiries');
  }
}

export async function updateInquiryStatus(
  inquiryId: string,
  status: InquiryStatus
): Promise<void> {
  try {
    await updateDoc(doc(db, 'inquiries', inquiryId), {
      status,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, `inquiries/${inquiryId}`);
  }
}

export async function deleteInquiry(inquiryId: string): Promise<void> {
  try {
    await deleteDoc(doc(db, 'inquiries', inquiryId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, `inquiries/${inquiryId}`);
  }
}

export async function checkIsUserAdmin(uid: string, email: string | null): Promise<boolean> {
  if (email && email.toLowerCase() === 'engr4uc@gmail.com') {
    return true;
  }
  try {
    const snap = await getDoc(doc(db, 'admins', uid));
    return snap.exists();
  } catch {
    return false;
  }
}

export async function fetchAdmins(): Promise<AdminUserItem[]> {
  try {
    const snap = await getDocs(query(collection(db, 'admins'), limit(30)));
    return snap.docs.map((d) => ({
      id: d.id,
      ...(d.data() as Omit<AdminUserItem, 'id'>),
    }));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, 'admins');
  }
}

export async function addAdminUser(
  uid: string,
  email: string,
  displayName: string,
  role: 'admin' | 'editor'
): Promise<void> {
  const addedBy = auth.currentUser?.uid;
  if (!addedBy) throw new Error('Admin authentication required');

  const cleanUid = uid.trim().replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 128);
  if (!cleanUid) throw new Error('Valid User UID is required');

  try {
    await setDoc(doc(db, 'admins', cleanUid), {
      email: clampString(email, 140),
      displayName: clampString(displayName, 100),
      role,
      createdAt: serverTimestamp(),
      addedBy,
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, `admins/${cleanUid}`);
  }
}
