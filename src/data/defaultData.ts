import type {
  FaqItem,
  GalleryItem,
  PostItem,
  ProjectItem,
  SiteConfig,
  TeamMember,
  TestimonialItem,
} from '../types';
import passportBuildingDirectorImg from '../assets/images/passport_building_director_1797138883234.jpg';
import passportChiefCivilImg from '../assets/images/passport_chief_civil_1797138883210.jpg';
import passportGeneralManagerImg from '../assets/images/passport_general_manager_1797138882473.jpg';
import passportHseManagerImg from '../assets/images/passport_hse_manager_1797138884115.jpg';
import passportPrincipalQsImg from '../assets/images/passport_principal_qs_1797138884317.jpg';
import passportSteelMepImg from '../assets/images/passport_steel_mep_1797138883704.jpg';

export const TEAM_PASSPORT_GENERAL_MANAGER = passportGeneralManagerImg;
export const TEAM_PASSPORT_CHIEF_CIVIL = passportChiefCivilImg;
export const TEAM_PASSPORT_BUILDING_DIRECTOR = passportBuildingDirectorImg;
export const TEAM_PASSPORT_STEEL_MEP = passportSteelMepImg;
export const TEAM_PASSPORT_PRINCIPAL_QS = passportPrincipalQsImg;
export const TEAM_PASSPORT_HSE_MANAGER = passportHseManagerImg;

export const HERO_IMAGE_PATH = '/assets/projects/commercial-complex-day.jpg';
export const HERO_ENGINEER_BANNER_PATH =
  '/assets/aistudio/pexels-rk-photography-36453960_0f6ff0d5.jpg';
export const COMMERCIAL_IMAGE_PATH = '/assets/projects/commercial-complex-night.jpg';
export const RESIDENTIAL_IMAGE_PATH = '/assets/projects/villa-twilight-cantilever.jpg';
export const INFRA_IMAGE_PATH = '/assets/projects/civil-culvert-wingwall.jpg';
export const MIXEDUSE_IMAGE_PATH = '/assets/projects/commercial-superstructure-scaffold.jpg';
export const SERVICES_INSPECTION_IMAGE_PATH = '/assets/projects/active-concrete-slab-pour.jpg';
export const GALLERY_DRONE_AERIAL_IMAGE_PATH = '/assets/projects/commercial-superstructure-scaffold.jpg';

// Authentic field construction photos supplied by Solid and Strong's Construction
export const FIELD_STEEL_FRAME_IMAGE =
  '/assets/aistudio/WhatsApp_Image_2026-12-08_at_1.16.59_AM_572e736e.jpeg';
export const FIELD_DUPLEX_PORTRAIT_IMAGE =
  '/assets/aistudio/WhatsApp_Image_2026-12-08_at_1.17.00_AM2_15f43e74.jpeg';
export const FIELD_DUPLEX_FACADE_IMAGE =
  '/assets/aistudio/WhatsApp_Image_2026-12-08_at_1.17.00_AM3_24514abf.jpeg';
export const FIELD_ROOF_TRUSS_IMAGE =
  '/assets/aistudio/WhatsApp_Image_2026-12-08_at_1.17.00_AM7_dbf5cdd3.jpeg';

// Curated company portfolio photography extracted from official project documentation
export const PORTFOLIO_COMMERCIAL_NIGHT = '/assets/projects/commercial-complex-night.jpg';
export const PORTFOLIO_COMMERCIAL_DAY = '/assets/projects/commercial-complex-day.jpg';
export const PORTFOLIO_COMMERCIAL_SCAFFOLD = '/assets/projects/commercial-superstructure-scaffold.jpg';
export const PORTFOLIO_SLAB_POUR = '/assets/projects/active-concrete-slab-pour.jpg';
export const PORTFOLIO_CULVERT_CIVIL = '/assets/projects/civil-culvert-wingwall.jpg';
export const PORTFOLIO_EXCAVATOR_EARTHWORKS = '/assets/projects/civil-excavator-earthworks.jpg';
export const PORTFOLIO_DUPLEX_GATED = '/assets/projects/duplex-gated-white.jpg';
export const PORTFOLIO_DUPLEX_BRICK = '/assets/projects/duplex-brick-completed.jpg';
export const PORTFOLIO_DUPLEX_BALCONY = '/assets/projects/duplex-glass-balcony.jpg';
export const PORTFOLIO_DUPLEX_TWILIGHT = '/assets/projects/duplex-twilight-terrace.jpg';
export const PORTFOLIO_VILLA_CANTILEVER = '/assets/projects/villa-twilight-cantilever.jpg';
export const PORTFOLIO_VILLA_FOUNTAIN = '/assets/projects/villa-cobblestone-fountain.jpg';
export const PORTFOLIO_POOL_DOLPHIN = '/assets/projects/pool-dolphin-rebar.jpg';
export const PORTFOLIO_POOL_CURVED = '/assets/projects/pool-curved-plumbing.jpg';
export const PORTFOLIO_CONCRETE_STEPS = '/assets/projects/concrete-flared-steps.jpg';
export const PORTFOLIO_FOUNDATION_GRID = '/assets/projects/foundation-rebar-grid.jpg';
export const PORTFOLIO_CANTILEVER_PAVILION = '/assets/projects/cantilever-pavilion-build.jpg';
export const PORTFOLIO_PAD_FOOTINGS = '/assets/projects/column-pad-footings.jpg';

export const DEFAULT_SITE_CONFIG: SiteConfig = {
  companyName: "Solid and Strong's Construction Company Limited",
  tagline: 'Structural Precision. Built to Endure.',
  heroKicker: 'Engineering excellence since 2008',
  heroHeadline: 'Building Landmarks That',
  heroAccent: 'Stand Strong',
  heroSubheadline:
    'We engineer, construct, and deliver durable commercial towers, civil infrastructure, modern residential estates and all kind of buildings on schedule and to international structural standards.',
  aboutTitle: 'About Us',
  aboutSummary:
    "Solid and Strong's Construction Company Limited is a full-service civil engineering and building contractor focused on structural integrity, schedule reliability, and strict site safety. From high-load bridge corridors to corporate headquarters and residential estates, our engineers execute complex builds to specification.",
  mission:
    'To deliver structurally sound, cost-transparent construction projects using certified materials, proven engineering methods, and disciplined site supervision.',
  vision:
    'To be the trusted construction partner for resilient commercial, residential, and civil infrastructure across Nigeria and West Africa.',
  yearsExperience: 18,
  projectsDelivered: 74,
  safetyCompliance: '99.4% LTI-Free',
  rcNumber: 'RC-8492104',
  hqAddress: 'Plot 14 Engineering Crescent, Victoria Island, Lagos',
  hqLat: 6.4281,
  hqLng: 3.4219,
  phone: '08062629810',
  whatsappNumber: '08062629810',
  email: 'projects@solidandstrongs.com',
  seoTitle: "Solid & Strong's Construction | Civil & Building Works",
  seoDescription:
    "Solid and Strong's Construction Company Limited delivers commercial, residential, and civil engineering projects across Nigeria. Explore active sites and request a quote.",
  socialFacebook: 'https://www.facebook.com/solidandstrongs',
  socialInstagram: 'https://www.instagram.com/solidandstrongs',
  socialLinkedin: 'https://www.linkedin.com/company/solidandstrongs',
  socialX: 'https://x.com/solidandstrongs',
  socialYoutube: 'https://www.youtube.com/@solidandstrongs',
  socialTiktok: 'https://www.tiktok.com/@solidandstrongs',
};

export const DEFAULT_TEAM_MEMBERS: TeamMember[] = [
  {
    id: 'team-ceo-md',
    fullName: 'Engr. Chukwuemeka Nwosu',
    role: 'Managing Director & Chief Executive Officer',
    tier: 'ceo',
    department: 'Executive Board',
    qualifications: 'B.Eng Civil Engineering, FNSE, COREN Registered',
    yearsExperience: 18,
    email: 'ceo@solidandstrongs.com',
    phone: '08062629810',
    bio: 'Leads overall corporate strategy, capital project oversight, and quality governance across all commercial, residential, and civil infrastructure contracts since founding the company in 2008.',
    imageUrl: HERO_ENGINEER_BANNER_PATH,
    displayOrder: 1,
  },
  {
    id: 'team-general-manager',
    fullName: 'Engr. Ezeugwu Emmanuel',
    role: 'General Manager',
    tier: 'management',
    department: 'Corporate Operations & Site Delivery',
    qualifications: 'B.Eng Civil Engineering, MNSE, COREN',
    yearsExperience: 16,
    email: 'gm@solidandstrongs.com',
    phone: '08062629810',
    bio: 'Directs multi-site operations, resource mobilization, contractor coordination, and schedule compliance across all commercial, residential, and civil infrastructure divisions.',
    imageUrl: TEAM_PASSPORT_GENERAL_MANAGER,
    displayOrder: 2,
  },
  {
    id: 'team-chief-civil',
    fullName: 'Ogbodo Kingsley Chinonso',
    role: 'Chief Civil & Structural Engineer',
    tier: 'management',
    department: 'Civil & Bridges Division',
    qualifications: 'M.Sc Structural Engineering, MNSE, COREN',
    yearsExperience: 15,
    email: 'civil@solidandstrongs.com',
    phone: '09070575179',
    bio: 'Directs geotechnical foundation design, prestressed concrete viaducts, structural steel portal framing, and independent cube-strength materials testing across active sites.',
    imageUrl: TEAM_PASSPORT_CHIEF_CIVIL,
    displayOrder: 3,
  },
  {
    id: 'team-director-building',
    fullName: 'Engr. Chidinma Okafor',
    role: 'Director of Building Works',
    tier: 'management',
    department: 'Building & Estates',
    qualifications: 'B.Sc Building, MNIOB, PMP',
    yearsExperience: 14,
    email: 'buildings@solidandstrongs.com',
    phone: '08062629810',
    bio: 'Oversees residential estates, classical duplex developments, commercial office blocks, and multi-trade finishing schedules from substructure through client handover.',
    imageUrl: TEAM_PASSPORT_BUILDING_DIRECTOR,
    displayOrder: 4,
  },
  {
    id: 'team-steel-mep',
    fullName: 'Engr. Ibrahim Danjuma',
    role: 'Head of Structural Steel & MEP',
    tier: 'staff',
    department: 'Industrial & MEP',
    qualifications: 'B.Eng Mechanical & Structural Steel, COREN',
    yearsExperience: 12,
    email: 'industrial@solidandstrongs.com',
    phone: '08062629810',
    bio: 'Manages wide-span steel portal fabrication, crane rigging erection plans, industrial concrete floor slabs, and mechanical, electrical, and plumbing coordination.',
    imageUrl: TEAM_PASSPORT_STEEL_MEP,
    displayOrder: 5,
  },
  {
    id: 'team-lead-qs',
    fullName: 'QS Folake Adeyemi',
    role: 'Principal Quantity Surveyor',
    tier: 'staff',
    department: 'Commercial & Tenders',
    qualifications: 'B.Tech Quantity Surveying, MNIQS, RQS',
    yearsExperience: 11,
    email: 'tenders@solidandstrongs.com',
    phone: '08062629810',
    bio: 'Prepares transparent Bills of Quantities (BOQ), stage valuation schedules, procurement audits, and tender cost control for private and institutional clients.',
    imageUrl: TEAM_PASSPORT_PRINCIPAL_QS,
    displayOrder: 6,
  },
  {
    id: 'team-hse-qa',
    fullName: 'Engr. Emmanuel Osei',
    role: 'Quality Control & HSE Manager',
    tier: 'staff',
    department: 'Health, Safety & QA',
    qualifications: 'B.Eng Civil, NEBOSH IGC, ISO 9001 Lead Auditor',
    yearsExperience: 10,
    email: 'hse@solidandstrongs.com',
    phone: '08062629810',
    bio: 'Enforces daily site safety briefings, scaffold & crane load inspections, rebar mill-certificate traceability, and concrete slump verification across every active site.',
    imageUrl: TEAM_PASSPORT_HSE_MANAGER,
    displayOrder: 7,
  },
];

export const DEFAULT_PROJECTS: ProjectItem[] = [
  {
    id: 'proj-meridian-hq',
    title: 'Meridian Corporate & Financial Complex',
    status: 'concluded',
    sector: 'Commercial Building',
    location: 'Victoria Island, Lagos',
    lat: 6.4315,
    lng: 3.4288,
    progressPercent: 100,
    budgetLabel: '₦18.5B',
    clientName: 'Meridian Holdings Plc',
    timeline: 'Jan 2023 – Nov 2024',
    summary:
      'Multi-story corporate headquarters featuring illuminated grand porte-cochère entrance columns, curtain-wall glazing, security gatehouse, and paved forecourt.',
    scope:
      'Reinforced concrete superstructure, unitized blue glass curtain wall, porte-cochère canopy steelwork, exterior architectural lighting, and stormwater compound grading.',
    imageUrl: PORTFOLIO_COMMERCIAL_NIGHT,
    featured: true,
  },
  {
    id: 'proj-heritage-duplex',
    title: 'Heritage Classical Two-Story Duplex Residence',
    status: 'ongoing',
    sector: 'Residential Building',
    location: 'Lekki Phase I, Lagos',
    lat: 6.4478,
    lng: 3.4723,
    progressPercent: 76,
    budgetLabel: '₦480M',
    clientName: 'Private Family Development',
    timeline: 'Apr 2025 – Q2 2026',
    summary:
      'Two-story luxury residential duplex featuring double-height portico columns, precast cornice eaves, stone-coated roofing, and smooth sand-cement exterior rendering.',
    scope:
      'Reinforced concrete superstructure, stone-coated steel roof installation, molded exterior cornice fascia, full scaffolding & exterior plastering, and first-fix MEP.',
    imageUrl: FIELD_DUPLEX_FACADE_IMAGE,
    featured: true,
  },
  {
    id: 'proj-delta-logistics',
    title: 'Delta Wide-Span Steel Portal Frame Hall',
    status: 'ongoing',
    sector: 'Industrial & Logistics',
    location: 'Onne Port Corridor, Rivers',
    lat: 4.7254,
    lng: 7.1519,
    progressPercent: 64,
    budgetLabel: '₦3.2B',
    clientName: 'Atlantic Freight Partners',
    timeline: 'Nov 2025 – Q3 2026',
    summary:
      'Clear-span structural steel portal hall engineered with heavy-duty red-oxide I-beam stanchions, pitched roof rafters, and reinforced concrete pad footings.',
    scope:
      'Pad foundation anchor bolting, steel stanchion erection with lattice rigging masts, roof truss assembly, insulated cladding, and heavy-axle concrete apron.',
    imageUrl: FIELD_STEEL_FRAME_IMAGE,
    featured: true,
  },
  {
    id: 'proj-atlas-interchange',
    title: 'Atlas Corridor Culvert & Civil Drainage Works',
    status: 'ongoing',
    sector: 'Civil Infrastructure',
    location: 'Lekki-Epe Expressway, Lagos',
    lat: 6.4474,
    lng: 3.5411,
    progressPercent: 68,
    budgetLabel: '₦4.6B',
    clientName: 'Regional Transit Authority',
    timeline: 'Feb 2025 – Q4 2026',
    summary:
      'Heavy civil drainage channel, reinforced wing-wall concrete culvert abutment, and excavator-cut retaining embankment engineered for high-load corridor runoff.',
    scope:
      'Mechanical excavator bulk earthworks, laterite sub-base compaction, high-density wing-wall steel reinforcement, concrete invert slab pours, and erosion protection.',
    imageUrl: PORTFOLIO_CULVERT_CIVIL,
    featured: true,
  },
  {
    id: 'proj-oakridge-villas',
    title: 'Oakridge Cantilever Luxury Residential Estate',
    status: 'concluded',
    sector: 'Residential Estate',
    location: 'Maitama District, Abuja',
    lat: 9.0882,
    lng: 7.4934,
    progressPercent: 100,
    budgetLabel: '₦7.8B',
    clientName: 'Oakridge Urban Living',
    timeline: 'Mar 2022 – Aug 2024',
    summary:
      'Cantilevered contemporary stone-and-glass estate villas complete with warm architectural uplighting, terraced landscaping, and paved internal driveways.',
    scope:
      'Site earthworks, cantilevered reinforced slabs, natural stone facade cladding, architectural lighting, interlocking driveways, and central water treatment.',
    imageUrl: PORTFOLIO_VILLA_CANTILEVER,
    featured: true,
  },
  {
    id: 'proj-horizon-plaza',
    title: 'Horizon Civic & Corporate Campus',
    status: 'concluded',
    sector: 'Institutional',
    location: 'GRA Phase II, Port Harcourt',
    lat: 4.8242,
    lng: 7.0036,
    progressPercent: 100,
    budgetLabel: '₦9.4B',
    clientName: 'Horizon Energy Services',
    timeline: 'Jun 2021 – Dec 2023',
    summary:
      'Architectural multi-wing administrative complex with a deep-blue glazed elevator tower, arched security gates, shaded entrance canopy, and palm-lined courtyard.',
    scope:
      'Subsurface dewatering, reinforced concrete frame, unitized vertical glazing tower, ornate entrance gates, interior acoustic partitioning, and landscaped plaza.',
    imageUrl: PORTFOLIO_COMMERCIAL_DAY,
    featured: true,
  },
  {
    id: 'proj-enugu-civic-pavilion',
    title: 'Enugu Cantilevered Institutional Hall & Tower',
    status: 'ongoing',
    sector: 'Institutional',
    location: 'Independence Layout, Enugu',
    lat: 6.4402,
    lng: 7.5159,
    progressPercent: 58,
    budgetLabel: '₦2.9B',
    clientName: 'Eastern Heritage Foundation',
    timeline: 'May 2025 – Q4 2026',
    summary:
      'Sculptural cantilevered concrete civic pavilion progressing through angled structural ribs, skylight steel truss framing, and full perimeter shoring.',
    scope:
      'Isolated reinforced pad footings, inclined cast-in-place concrete beams, exposed concrete ceiling coffers, scaffold shoring, and custom glazed skylight framing.',
    imageUrl: PORTFOLIO_CANTILEVER_PAVILION,
    featured: false,
  },
  {
    id: 'proj-victoria-royal-duplex',
    title: 'Royal Crest Brick & Stone Portico Residence',
    status: 'concluded',
    sector: 'Residential Building',
    location: 'Gwarinpa Extension, Abuja',
    lat: 9.1088,
    lng: 7.4046,
    progressPercent: 100,
    budgetLabel: '₦620M',
    clientName: 'Private Executive Client',
    timeline: 'Jan 2024 – May 2025',
    summary:
      'Completed terracotta brick and stone-columned residence with double-height balcony portico, pitched stone-coated roof, and expansive paved courtyard.',
    scope:
      'Turnkey structural concrete build, natural brick and stone masonry cladding, bespoke balcony balustrades, pitched roof framing, and stamped concrete paving.',
    imageUrl: PORTFOLIO_DUPLEX_BRICK,
    featured: false,
  },
  {
    id: 'proj-cedar-bungalow',
    title: 'Cedar Ridge Executive Villa & Roof Framing',
    status: 'ongoing',
    sector: 'Residential Building',
    location: 'Asaba Urban District, Delta',
    lat: 6.2059,
    lng: 6.6959,
    progressPercent: 72,
    budgetLabel: '₦145M',
    clientName: 'Cedar Homes Syndicate',
    timeline: 'Jul 2025 – Q2 2026',
    summary:
      'Single-level executive villa progressing through treated hardwood hip-roof truss framing, exterior plastering, rainwater downpipes, and casement window glazing.',
    scope:
      'Substructure & damp-proof membrane, sandcrete blockwork, exterior plastering with window architraves, seasoned timber hipped roof trusses, and concealed plumbing.',
    imageUrl: FIELD_ROOF_TRUSS_IMAGE,
    featured: false,
  },
];

export const DEFAULT_POSTS: PostItem[] = [
  {
    id: 'post-slab-superstructure',
    title: 'Deck Formwork & Reinforced Concrete Slab Placement Across Active Commercial Sites',
    category: 'Site Update',
    excerpt:
      'Structural concreting teams completed upper-deck beam formwork and column starter bars ahead of scheduled concrete pump placement.',
    content:
      "Solid and Strong's site engineering crews completed multi-bay slab decking, propping shoring, and steel bar verification across our commercial superstructure sites. Cube test samples were cast simultaneously for 7-day and 28-day compressive verification.",
    authorName: 'Ogbodo Kingsley Chinonso, Chief Civil Engineer',
    publishedDate: 'December 6, 2026',
    imageUrl: PORTFOLIO_SLAB_POUR,
    featured: true,
  },
  {
    id: 'post-duplex-balcony',
    title: 'Smoked-Glass Balustrades & Exterior Facade Finishing on Completed Residences',
    category: 'Milestone',
    excerpt:
      'Architectural glazing crews installed tempered smoked-glass balcony panels with stainless handrails alongside smooth weatherproof exterior rendering.',
    content:
      'Our residential building division finalized architectural glass balcony balustrades, recessed LED soffit lighting, and smooth exterior plaster finishes across our Victoria Island and Abuja residential commissions.',
    authorName: 'Engr. Chidinma Okafor, Director of Building Works',
    publishedDate: 'November 26, 2026',
    imageUrl: PORTFOLIO_DUPLEX_BALCONY,
    featured: true,
  },
  {
    id: 'post-civil-excavator',
    title: 'Heavy Earthworks & Storm Culvert Sub-Base Excavation Deployed in Corridor Expansion',
    category: 'Engineering',
    excerpt:
      'Tracked hydraulic excavators and wing-wall formwork crews cleared corridor drainage channels and compacted laterite embankments ahead of culvert casting.',
    content:
      'Mobilizing SANY tracked excavators and reinforced culvert formwork systems, our Civil & Bridges division established stabilized invert gradients and reinforced wing walls designed to handle peak wet-season stormwater flows.',
    authorName: 'Engr. Ezeugwu Emmanuel, General Manager',
    publishedDate: 'November 18, 2026',
    imageUrl: PORTFOLIO_EXCAVATOR_EARTHWORKS,
    featured: true,
  },
  {
    id: 'post-steel-portal',
    title: 'Primary Steel Portal Stanchions & Roof Rafters Erected on Delta Hall',
    category: 'Site Update',
    excerpt:
      'Our structural steel rigging crew completed hoisting and alignment of the wide-span red-oxide I-beam columns and pitched gable rafters.',
    content:
      "Solid and Strong's structural steel division completed erection of the primary portal frame bays at the Delta Industrial Hall. Every column baseplate was torque-checked against anchor bolts and braced with tension cables ahead of purlin installation.",
    authorName: 'Engr. Ibrahim Danjuma, Structural Steel & MEP',
    publishedDate: 'November 9, 2026',
    imageUrl: FIELD_STEEL_FRAME_IMAGE,
    featured: false,
  },
  {
    id: 'post-foundation-qa',
    title: 'High-Density Trench Foundation & Column Pad Footing Inspections Passed',
    category: 'Company News',
    excerpt:
      'COREN field supervisors verified rebar cover blocks, column starter alignment, and damp-proof trench masonry across active multi-story sites.',
    content:
      'Every rebar batch, column pad footing cage, and concrete mix at Solid and Strong’s Construction Company Limited is logged for full traceability. Our latest internal quality audits confirmed full compliance prior to blinding and concrete pours.',
    authorName: 'Quality & HSE Assurance Office',
    publishedDate: 'October 28, 2026',
    imageUrl: PORTFOLIO_PAD_FOOTINGS,
    featured: false,
  },
];

export const DEFAULT_TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'test-meridian',
    clientName: 'Dr. Babatunde Cole',
    roleOrCompany: 'Director of Facilities, Meridian Holdings Plc',
    projectTitle: 'Meridian Corporate & Financial Complex',
    quote:
      'Solid and Strong’s delivered our corporate complex three weeks ahead of contractual handover with transparent cost reporting at every valuation stage.',
    rating: 5,
  },
  {
    id: 'test-oakridge',
    clientName: 'Amina Yusuf-Bello',
    roleOrCompany: 'Managing Partner, Oakridge Urban Living',
    projectTitle: 'Oakridge Cantilever Luxury Residential Estate',
    quote:
      'Their hillside retaining structures and architectural finishes converted a challenging plot into a durable, well-drained residential community.',
    rating: 5,
  },
  {
    id: 'test-horizon',
    clientName: 'Engr. Kenneth Briggs',
    roleOrCompany: 'VP Infrastructure, Horizon Energy Services',
    projectTitle: 'Horizon Civic & Corporate Campus',
    quote:
      'From subsurface dewatering to final glazed tower cladding, their site discipline and safety record met every audit requirement our board set.',
    rating: 5,
  },
];

export const DEFAULT_GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-aerial-corridor-reel',
    title: 'Multi-Site Construction Progress Reel: Superstructures & Civil Works',
    mediaType: 'video',
    category: 'Site Progress',
    location: 'Lagos, Rivers & Abuja Sites',
    captureDate: 'December 2026',
    durationLabel: '01:20 Field Reel',
    summary:
      'Active construction documentation capturing multi-story scaffolded frames, live deck concrete pours, excavator earthworks, and illuminated handovers.',
    thumbnailUrl: PORTFOLIO_COMMERCIAL_SCAFFOLD,
    mediaUrl: 'reel:aerial-corridor',
    storyFrames: [
      PORTFOLIO_COMMERCIAL_SCAFFOLD,
      PORTFOLIO_SLAB_POUR,
      PORTFOLIO_EXCAVATOR_EARTHWORKS,
      PORTFOLIO_COMMERCIAL_NIGHT,
    ],
    featured: true,
    displayOrder: 1,
  },
  {
    id: 'gal-meridian-tower-photo',
    title: 'Illuminated Corporate Porte-Cochère & Security Gatehouse Handover',
    mediaType: 'photo',
    category: 'Commercial',
    location: 'Victoria Island, Lagos',
    captureDate: 'November 2026',
    summary:
      'Completed commercial complex entrance featuring architectural uplighting, clean stone soffits, custom iron gates, and paved forecourt.',
    thumbnailUrl: PORTFOLIO_COMMERCIAL_NIGHT,
    mediaUrl: PORTFOLIO_COMMERCIAL_NIGHT,
    featured: true,
    displayOrder: 2,
  },
  {
    id: 'gal-civil-excavator-photo',
    title: 'Tracked SANY Excavator Trenching & Site Clearing Operations',
    mediaType: 'photo',
    category: 'Civil & Steel',
    location: 'Lekki-Epe Corridor, Lagos',
    captureDate: 'November 2026',
    summary:
      'Heavy hydraulic excavation clearing corridor drainage channels and preparing compacted sub-base grades for concrete works.',
    thumbnailUrl: PORTFOLIO_EXCAVATOR_EARTHWORKS,
    mediaUrl: PORTFOLIO_EXCAVATOR_EARTHWORKS,
    featured: true,
    displayOrder: 3,
  },
  {
    id: 'gal-duplex-walkthrough-reel',
    title: 'Residential Delivery Reel: Roof Framing to Luxury Villa Handover',
    mediaType: 'video',
    category: 'Residential',
    location: 'Lekki, Asaba & Maitama',
    captureDate: 'November 2026',
    durationLabel: '01:05 Walkthrough',
    summary:
      'Step-by-step residential progress reel following treated timber trusses, exterior scaffold plastering, brick porticos, smoked-glass balconies, and twilight villas.',
    thumbnailUrl: PORTFOLIO_VILLA_CANTILEVER,
    mediaUrl: 'reel:residential-walkthrough',
    storyFrames: [
      FIELD_ROOF_TRUSS_IMAGE,
      FIELD_DUPLEX_FACADE_IMAGE,
      PORTFOLIO_DUPLEX_BRICK,
      PORTFOLIO_DUPLEX_BALCONY,
      PORTFOLIO_VILLA_CANTILEVER,
    ],
    featured: true,
    displayOrder: 4,
  },
  {
    id: 'gal-pool-dolphin-photo',
    title: 'Custom Dolphin Swimming Pool Steel Rebar & Hydraulic Piping Shell',
    mediaType: 'photo',
    category: 'Civil & Steel',
    location: 'Banana Island, Lagos',
    captureDate: 'November 2026',
    summary:
      'Complex curved-contour swimming pool steel reinforcement cage and pressurized PVC circulation plumbing installed prior to gunite concreting.',
    thumbnailUrl: PORTFOLIO_POOL_DOLPHIN,
    mediaUrl: PORTFOLIO_POOL_DOLPHIN,
    featured: true,
    displayOrder: 5,
  },
  {
    id: 'gal-culvert-wingwall-photo',
    title: 'Reinforced Concrete Culvert Wing-Wall & Drainage Abutment Crew',
    mediaType: 'photo',
    category: 'Civil & Steel',
    location: 'Rivers State Industrial Axis',
    captureDate: 'October 2026',
    summary:
      'Engineers in full PPE supervising wing-wall formwork bracing and invert concrete curing on a heavy stormwater culvert channel.',
    thumbnailUrl: PORTFOLIO_CULVERT_CIVIL,
    mediaUrl: PORTFOLIO_CULVERT_CIVIL,
    featured: true,
    displayOrder: 6,
  },
  {
    id: 'gal-viaduct-reel',
    title: 'Foundations, Footings & Structural Civil Execution Reel',
    mediaType: 'video',
    category: 'Civil & Steel',
    location: 'Lagos & Port Harcourt',
    captureDate: 'October 2026',
    durationLabel: '01:30 Civil Reel',
    summary:
      'Engineering reel showcasing deep trench reinforcement grids, isolated column pad footings, concrete wing-walls, and cantilevered concrete shells.',
    thumbnailUrl: PORTFOLIO_FOUNDATION_GRID,
    mediaUrl: 'reel:civil-viaduct',
    storyFrames: [
      PORTFOLIO_FOUNDATION_GRID,
      PORTFOLIO_PAD_FOOTINGS,
      PORTFOLIO_CULVERT_CIVIL,
      PORTFOLIO_CANTILEVER_PAVILION,
    ],
    featured: false,
    displayOrder: 7,
  },
  {
    id: 'gal-slab-pour-photo',
    title: 'Multi-Level Deck Formwork & Concrete Slab Crew Supervision',
    mediaType: 'photo',
    category: 'Site Progress',
    location: 'Victoria Island, Lagos',
    captureDate: 'December 2026',
    summary:
      'Upper-floor timber/steel propping deck and rotary mixer batching supporting continuous monolithic concrete beam pours.',
    thumbnailUrl: PORTFOLIO_SLAB_POUR,
    mediaUrl: PORTFOLIO_SLAB_POUR,
    featured: false,
    displayOrder: 8,
  },
  {
    id: 'gal-commercial-day-photo',
    title: 'Horizon Civic & Corporate Campus Blue-Glass Tower Wing',
    mediaType: 'photo',
    category: 'Commercial',
    location: 'GRA Phase II, Port Harcourt',
    captureDate: 'October 2026',
    summary:
      'Daytime exterior elevation showing shaded corporate porte-cochère, vertical glazed atrium wing, and perimeter entrance gates.',
    thumbnailUrl: PORTFOLIO_COMMERCIAL_DAY,
    mediaUrl: PORTFOLIO_COMMERCIAL_DAY,
    featured: false,
    displayOrder: 9,
  },
  {
    id: 'gal-duplex-gated-photo',
    title: 'Completed Classical Residence Behind Ornate Steel Perimeter Gate',
    mediaType: 'photo',
    category: 'Residential',
    location: 'Asaba Urban District, Delta',
    captureDate: 'November 2026',
    summary:
      'Handover-ready two-story residential building featuring pillared brick perimeter fencing, paved entrance apron, and tropical landscaping.',
    thumbnailUrl: PORTFOLIO_DUPLEX_GATED,
    mediaUrl: PORTFOLIO_DUPLEX_GATED,
    featured: false,
    displayOrder: 10,
  },
  {
    id: 'gal-cantilever-pavilion-photo',
    title: 'Sculptural Cantilevered Concrete Pavilion Under Construction',
    mediaType: 'photo',
    category: 'Commercial',
    location: 'Independence Layout, Enugu',
    captureDate: 'December 2026',
    summary:
      'Exposed-concrete geometric overhangs, angled structural ribs, and multi-tier exterior shoring scaffolds in active execution.',
    thumbnailUrl: PORTFOLIO_CANTILEVER_PAVILION,
    mediaUrl: PORTFOLIO_CANTILEVER_PAVILION,
    featured: false,
    displayOrder: 11,
  },
  {
    id: 'gal-villa-fountain-photo',
    title: 'Cobblestone Courtyard & Classical Water Fountain Residence',
    mediaType: 'photo',
    category: 'Residential',
    location: 'Maitama District, Abuja',
    captureDate: 'September 2026',
    summary:
      'Bespoke neoclassical mansion featuring radial cobblestone paving, central water fountain, and colonnaded upper gallery.',
    thumbnailUrl: PORTFOLIO_VILLA_FOUNTAIN,
    mediaUrl: PORTFOLIO_VILLA_FOUNTAIN,
    featured: false,
    displayOrder: 12,
  },
  {
    id: 'gal-steel-portal-photo',
    title: 'Wide-Span Red-Oxide I-Beam Portal Frame Erection',
    mediaType: 'photo',
    category: 'Civil & Steel',
    location: 'Onne Port Corridor, Rivers',
    captureDate: 'December 2026',
    summary:
      'Primary structural steel stanchions and pitched roof rafters braced with lattice rigging masts over reinforced pad footings.',
    thumbnailUrl: FIELD_STEEL_FRAME_IMAGE,
    mediaUrl: FIELD_STEEL_FRAME_IMAGE,
    featured: false,
    displayOrder: 13,
  },
  {
    id: 'gal-concrete-steps-photo',
    title: 'Form-Cast Flared Architectural Concrete Entrance Steps',
    mediaType: 'photo',
    category: 'Site Progress',
    location: 'Lekki Phase I, Lagos',
    captureDate: 'November 2026',
    summary:
      'Precision curved stepped concrete staircase poured over double-mat steel reinforcement and cured prior to natural stone cladding.',
    thumbnailUrl: PORTFOLIO_CONCRETE_STEPS,
    mediaUrl: PORTFOLIO_CONCRETE_STEPS,
    featured: false,
    displayOrder: 14,
  },
];

export const DEFAULT_FAQS: FaqItem[] = [
  {
    id: 'faq-boq-pricing',
    category: 'Cost & BOQ',
    question: 'How does Solid and Strong’s Construction price projects in Nigeria?',
    answer:
      'Every project is priced transparently from a detailed Bill of Quantities (BOQ) denominated in Nigerian Naira (₦). Once architectural and structural drawings are reviewed—or after an initial site inspection—our Quantity Surveyors break down substructure, superstructure, roofing, MEP, and finishing rates so clients have clear cost visibility before mobilization.',
  },
  {
    id: 'faq-project-types',
    category: 'Engineering & Quality',
    question: 'What types of buildings and civil works do you construct?',
    answer:
      'We design and execute commercial office towers, private residential duplexes and bungalows, gated residential estates, wide-span industrial steel portal warehouses, institutional complexes (schools, clinics, civic halls), road & bridge infrastructure, and major structural renovations.',
  },
  {
    id: 'faq-coren-quality',
    category: 'Engineering & Quality',
    question: 'How do you guarantee structural safety and material quality on site?',
    answer:
      'All works are supervised by COREN-registered civil and structural engineers and MNIOB builders. We verify steel reinforcement mill certificates, run concrete slump and 7/28-day compressive cube strength tests, enforce geotechnical soil investigations before foundation design, and maintain a 99.4% LTI-free HSE record.',
  },
  {
    id: 'faq-locations',
    category: 'Permits & Regions',
    question: 'Which cities and states in Nigeria do you operate in?',
    answer:
      'Our headquarters is in Victoria Island, Lagos, with active engineering teams delivering projects across Lagos, Abuja (FCT), Rivers State (Port Harcourt / Onne), Delta State (Asaba / Warri), and regional industrial corridors across West Africa.',
  },
  {
    id: 'faq-stage-payments',
    category: 'Timelines & Contracts',
    question: 'How are contract payments and construction milestones structured?',
    answer:
      'We structure milestone-based valuation schedules tied directly to verifiable physical progress: mobilization & foundation works, ground/first-floor structural frame, roofing & glazing, first/second-fix MEP, and final commissioning handover.',
  },
  {
    id: 'faq-diaspora',
    category: 'Timelines & Contracts',
    question: 'Can diaspora or corporate clients track construction progress remotely?',
    answer:
      'Yes. Clients receive scheduled photo and video site inspection reels, engineer sign-off valuations, and live milestone percentages published alongside WhatsApp and email engineering updates so remote owners maintain full site visibility.',
  },
  {
    id: 'faq-approvals',
    category: 'Permits & Regions',
    question: 'Do you assist with soil testing, structural drawings, and statutory approvals?',
    answer:
      'Yes. Our engineering desk coordinates geotechnical borehole soil tests, structural calculation sheets stamped by COREN engineers, and technical documentation needed for Lagos State (LASBCA/LASPPPA) and state urban development building permits.',
  },
  {
    id: 'faq-start-quote',
    category: 'Cost & BOQ',
    question: 'How quickly can I get a site visit or engineering consultation?',
    answer:
      'Submit your project sector, location, and estimated budget through our Contact page or click the floating WhatsApp desk button to reach our directors immediately on 08062629810. Preliminary consultations are scheduled within 24–48 business hours.',
  },
];
