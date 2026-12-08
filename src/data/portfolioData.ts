import reelNostalgiaImg from '../assets/images/reel_nostalgia_kickin_1796729550369.jpg';
import reelIntegrateImg from '../assets/images/reel_integrate_trend_1796729551287.jpg';
import reelAudienceHookImg from '../assets/images/reel_audience_hook_1796729550087.jpg';
import reelStageNarrativeImg from '../assets/images/reel_stage_narrative_1796729551843.jpg';

export interface NavItem {
  label: string;
  href: string;
}

export interface DescriptionSegment {
  text: string;
  bold?: boolean;
}

export interface BrandItem {
  id: string;
  name: string;
  category: string;
  accent: 'purple' | 'magenta';
  websiteUrl: string;
  description: DescriptionSegment[];
  focus: string;
}

export interface ReportMetric {
  label: string;
  value: string;
}

export interface CreatorPerformanceRow {
  name: string;
  reelUrl?: string;
  impressions?: string;
  views: string;
  reach: string;
  likes: string;
  comments: string;
  shares: string;
  reposts: string;
  saves: string;
  engagement: string;
  er: string;
  cpv?: string;
}

export interface DetailedReportData {
  subtitle: string;
  platform?: 'instagram' | 'linkedin';
  tableColumnLabel?: string;
  overallMetrics: ReportMetric[];
  creators: CreatorPerformanceRow[];
  learning?: string;
  spreadsheet?: {
    label: string;
    description: string;
    url: string;
  };
}

export interface ReportItem {
  id: string;
  code: string;
  brand: string;
  title: string;
  description: string;
  url: string;
  imageUrl: string;
  imageAlt: string;
  imageFit?: 'cover' | 'contain';
  highlights: string[];
  detailedReport?: DetailedReportData;
}

export interface InstagramItem {
  id: string;
  reelTag: string;
  title: string;
  description?: string;
  url: string;
  imageUrl: string;
  imageAlt: string;
}

export interface AcademicItem {
  id: string;
  level: string;
  degree: string;
  institution: string;
  period: string;
  highlight?: string;
}

export interface ExtracurricularItem {
  id: string;
  category: string;
  title: string;
  summary: string;
}

export interface SkillGroup {
  id: string;
  title: string;
  accent: 'purple' | 'magenta';
  skills: string[];
}

export const SITE_INFO = {
  masthead: 'The Content Times',
  name: 'Himanshu Upadhyay',
  editionLabel: 'VOL. 2026 · PORTFOLIO EDITION · DELHI, INDIA',
  categoryBadge: 'STRATEGY / CREATIVITY / GROWTH',
  designation: 'Content & Campaign Marketing | Brand Strategy | Creative Storytelling',
  intro:
    'I work at the intersection of brand strategy, creator-led campaigns, and narrative craft helping consumer brands translate cultural insight into clear, memorable communication and measurable campaign execution.',
  portraitUrl: '/assets/aistudio/My_photo_7eaf9010.jpg',
  portraitAlt: 'Portrait of Himanshu Upadhyay',
  portraitCaption: 'FIG. 01 · NEW DELHI',
  mottoLeft: 'PLAN. PROMOTE.',
  mottoRight: 'PERFORM.',
  email: 'updhimanshu@gmail.com',
  whatsappNumber: '+91-9625873413',
  whatsappUrl: 'https://wa.me/919625873413',
  location: 'Delhi, India',
  gmailComposeUrl: 'https://mail.google.com/mail/?view=cm&to=updhimanshu@gmail.com',
  linkedinUrl: 'https://linkedin.com/in/himanshu-upadhyay-93992b247',
};

export const NAV_ITEMS: NavItem[] = [
  { label: 'Home', href: '#home' },
  { label: 'Reports & Campaigns', href: '#reports' },
  { label: 'Brands', href: '#brands' },
  { label: 'Instagram Content', href: '#instagram' },
  { label: 'Beyond Work & Academics', href: '#creative' },
  { label: 'Skills', href: '#skills' },
];

export const BRANDS: BrandItem[] = [
  {
    id: 'adani',
    name: 'ADANI',
    category: 'CEMENT & INFRA',
    accent: 'purple',
    websiteUrl: 'https://www.adani.com',
    description: [
      { text: 'Executed narrative-based and festive campaigns across the Adani portfolio, gaining strong audience interaction for ' },
      { text: 'Ambuja Kawach', bold: true },
      { text: ' and ' },
      { text: 'ACC Gold Water Shield Cement', bold: true },
      { text: '.' },
    ],
    focus: 'Narrating the ethos of trust and strength of the brand through content and influencer stories.',
  },
  {
    id: 'red-label',
    name: 'RED LABEL',
    category: 'FMCG · AUDIENCE INSIGHT',
    accent: 'magenta',
    websiteUrl: 'https://www.hul.co.in',
    description: [
      { text: 'Worked on active promotion across ' },
      { text: 'Tier 1 metros and Tier 2/3 cities', bold: true },
      { text: ', designing tailored creator narratives by deeply understanding each local audience and household media habit.' },
    ],
    focus: "Audience-first content adaptation across urban and regional markets using influencers' daily content.",
  },
  {
    id: 'wild-stone',
    name: 'WILD STONE',
    category: "MEN'S GROOMING",
    accent: 'purple',
    websiteUrl: 'https://www.wildstone.in',
    description: [
      { text: 'Led ' },
      { text: "men's fragrance", bold: true },
      { text: ' creator initiatives combining ' },
      { text: 'always-on campaigns', bold: true },
      { text: ' with high-impact ' },
      { text: 'master activity amplification', bold: true },
      { text: ' across youth lifestyle channels.' },
    ],
    focus: 'Always-on fragrance storytelling & master activity for creating strong brand impression.',
  },
  {
    id: 'wozoyo',
    name: 'WOZOYO',
    category: 'CONSUMER TECH · LAUNCH',
    accent: 'magenta',
    websiteUrl: 'https://wozoyo.com/',
    description: [
      { text: 'Introduced the ' },
      { text: 'Hong Kong-based', bold: true },
      { text: ' tech brand across India—solving everyday consumer needs from ' },
      { text: 'docking stations and smart tech solutions', bold: true },
      { text: ' to addressing air quality challenges with the ' },
      { text: 'Wozoyo air purifier', bold: true },
      { text: '.' },
    ],
    focus: 'Problem-centric tech positioning across docking stations, everyday tech gadgets, and air quality solutions.',
  },
  {
    id: 'lays',
    name: "LAY'S",
    category: 'F&B · STORYTELLING',
    accent: 'purple',
    websiteUrl: 'https://www.lays.com',
    description: [
      { text: 'Promoted ' },
      { text: 'different flavors', bold: true },
      { text: ' across ' },
      { text: 'metro hubs like Delhi & Mumbai and Tier 2/3 markets', bold: true },
      { text: ' through relatable ' },
      { text: 'storytelling and creative alignment', bold: true },
      { text: ', turning everyday gathering and snacking moments into high-interaction social conversations.' },
    ],
    focus: 'Multi-flavor snacking stitched with storytelling & creative interaction among audiences.',
  },
  {
    id: 'denver',
    name: 'DENVER',
    category: 'FRAGRANCE · STRATEGY',
    accent: 'magenta',
    websiteUrl: 'https://www.denverformen.com',
    description: [
      { text: 'Planned strategic content calendars and creator-ready social concepts to keep engagement and brand recall consistent across launches.' },
    ],
    focus: 'Content calendars, brand strategy, and social ideation.',
  },
];

export const REPORTS: ReportItem[] = [
  {
    id: 'report-01',
    code: '01 · ADANI CEMENT',
    brand: 'Adani Cement',
    title: 'Festive Led Campaign- Ganesh Chaturthi Edition',
    description:
      'Ganesh Chaturthi celebrated with brand ethos storytelling across Ambuja Kawach and ACC Gold Water Shield Cement.',
    url: '/reports/adani-ganesh-chaturthi-report.html',
    imageUrl: '/assets/aistudio/adanic_cement_d1872dda.png',
    imageAlt: 'Adani Cement logo',
    imageFit: 'contain',
    highlights: [
      'Narrative-based and festive campaigns for Ambuja Kawach and ACC Gold Water Shield Cement',
      'Influencer storytelling rooted in trust, durability, and brand strength',
      'Audience interaction metrics and campaign performance breakdown',
    ],
    detailedReport: {
      subtitle: 'Ganesh Chaturthi Campaign · Creator Report (Instagram Reels)',
      overallMetrics: [
        { label: 'Plays / Views', value: '1,139,400' },
        { label: 'Reach', value: '574,600' },
        { label: 'Total Engagement', value: '51,452' },
        { label: 'Likes', value: '47,000' },
        { label: 'Shares', value: '2,818' },
        { label: 'Saves', value: '1,306' },
        { label: 'Comments', value: '133' },
      ],
      creators: [
        {
          name: 'Smruti and Onkar',
          reelUrl: 'https://www.instagram.com/reel/DdgsiwTPxHD/?utm_source=ig_web_copy_link&stkn=NTc4MTIwNjQ2YQ==',
          views: '857,200',
          reach: '432,300',
          likes: '30,000',
          comments: '37',
          shares: '946',
          reposts: '97',
          saves: '975',
          engagement: '32,055',
          er: '7.4%',
        },
        {
          name: 'Khushaal',
          reelUrl: 'https://www.instagram.com/reels/DdbwKqugIMV/',
          views: '206,100',
          reach: '103,200',
          likes: '13,200',
          comments: '63',
          shares: '1,800',
          reposts: '63',
          saves: '331',
          engagement: '15,457',
          er: '15.0%',
        },
        {
          name: 'Prasad Vidhate',
          reelUrl: 'https://www.instagram.com/reels/DdnYvLys5Jb/',
          views: '76,100',
          reach: '39,100',
          likes: '3,800',
          comments: '33',
          shares: '72',
          reposts: '36',
          saves: '115',
          engagement: '4,056',
          er: '10.4%',
        },
      ],
    },
  },
  {
    id: 'report-02',
    code: '02 · WILD STONE CODE',
    brand: 'Wild Stone CODE',
    title: 'JAS: Quarterly Campaign - The Amplification Way',
    description:
      'Micro and niche-specific creators-led approach for amplification of the brand and product USP among the daily active audience.',
    url: '/reports/wild-stone-code-jas-report.html',
    imageUrl: '/assets/aistudio/code---_b3d96f26.jpeg',
    imageAlt: 'Wild Stone CODE logo',
    imageFit: 'contain',
    highlights: [
      "Creator narratives tailored to men's grooming and everyday lifestyle media habits",
      'Micro and niche-specific creator amplification highlighting product USPs',
      'Always-On, Regal & Glory, and Rakhi campaign results totaling 3.95M+ views at ₹0.3 CPV',
    ],
    detailedReport: {
      subtitle: 'CODE JAS Always-On Campaign · 1 IG Reel + Story Repost',
      tableColumnLabel: 'Campaign Cohort',
      overallMetrics: [
        { label: 'Plays / Views', value: '3,953,499' },
        { label: 'Reach', value: '2,011,754' },
        { label: 'Total Engagement', value: '53,979' },
        { label: 'Overall ER%', value: '2.7%' },
        { label: 'Total Cost', value: '₹1,328,500' },
        { label: 'Overall CPV', value: '₹0.3' },
        { label: 'Likes', value: '38,866' },
        { label: 'Shares / Saves', value: '11,512 / 1,554' },
      ],
      creators: [
        {
          name: 'Always On',
          reelUrl: 'https://www.instagram.com/reel/DdlGzHPxO64/?utm_source=ig_web_copy_link&knvt=NTc4MTIwNjQ2YQ==',
          views: '130,665',
          reach: '70,350',
          likes: '4,035',
          comments: '204',
          shares: '421',
          reposts: '38',
          saves: '91',
          engagement: '4,789',
          er: '8.5%',
          cpv: '₹5.1',
        },
        {
          name: 'Regal and Glory',
          reelUrl: 'https://www.instagram.com/reel/Dd01_2xumb8/?utm_source=ig_web_copy_link&knvt=NTc4MTIwNjQ2YQ==',
          views: '3,731,778',
          reach: '1,893,884',
          likes: '30,141',
          comments: '655',
          shares: '10,952',
          reposts: '991',
          saves: '1,284',
          engagement: '44,023',
          er: '5%',
          cpv: '₹0.2',
        },
        {
          name: 'Rakhi Campaign',
          reelUrl: 'https://www.instagram.com/reel/DcL85BCMDVp/?utm_source=ig_web_copy_link&gwpx=NTc4MTIwNjQ2YQ==',
          views: '91,056',
          reach: '47,520',
          likes: '4,690',
          comments: '146',
          shares: '139',
          reposts: '13',
          saves: '179',
          engagement: '5,167',
          er: '7.5%',
          cpv: '₹4.7',
        },
      ],
      spreadsheet: {
        label: 'View Performance Spreadsheet',
        description:
          'For a better understanding of the metrics across Instagram (37 creators), YouTube (15 creators), commercials, and consolidated CPV, open the performance spreadsheet.',
        url: '/reports/wild-stone-code-jas-sheet.html',
      },
    },
  },
  {
    id: 'report-03',
    code: '03 · WOZOYO',
    brand: 'Wozoyo',
    title: 'The Solution - Wozoyo: Problem-Centric Tech Approach',
    description:
      'Problem-centric creator campaign highlighting everyday tech solutions like docking stations alongside the Wozoyo air purifier for air quality challenges.',
    url: '/reports/wozoyo-september-always-on-report.html',
    imageUrl: '/assets/aistudio/wozoyo_1746f6d4.jpeg',
    imageAlt: 'Wozoyo logo',
    imageFit: 'contain',
    highlights: [
      'Problem-centric tech storytelling showcasing docking stations and everyday tech solutions in real-life use cases',
      'Targeted product positioning addressing everyday air quality challenges with the Wozoyo air purifier',
      'September Always-On campaign delivering 2.62M+ views, 1.28M+ reach, and 4.19% engagement rate at ₹0.8 CPV',
    ],
    detailedReport: {
      subtitle: 'September Always On · Problem-Centric Tech Campaign (15 Creators)',
      tableColumnLabel: 'Featured Video References',
      overallMetrics: [
        { label: 'Plays / Views', value: '2,629,014' },
        { label: 'Reach', value: '1,287,280' },
        { label: 'Total Engagement', value: '53,893' },
        { label: 'Eng Rate', value: '4.19%' },
        { label: 'Overall CPV', value: '₹0.8' },
        { label: 'Total Cost', value: '₹2,085,000' },
        { label: 'Likes', value: '37,300' },
        { label: 'Shares / Saves', value: '9,628 / 5,665' },
      ],
      creators: [
        {
          name: 'Tarun Kinra + sister',
          reelUrl:
            'https://www.instagram.com/reel/Det5e57SvyS/?utm_source=ig_web_copy_link&gwpx=NTc4MTIwNjQ2YQ==',
          views: '344,000',
          reach: '173,500',
          likes: '10,100',
          comments: '31',
          shares: '165',
          reposts: '29',
          saves: '161',
          engagement: '10,486',
          er: '6.04%',
          cpv: '₹0.9',
        },
        {
          name: 'Pulkit Bangia',
          reelUrl:
            'https://www.instagram.com/reel/Detm9E3IqnX/?utm_source=ig_web_copy_link&dmpr=NTc4MTIwNjQ2YQ==',
          views: '8,699',
          reach: '4,400',
          likes: '485',
          comments: '37',
          shares: '88',
          reposts: '21',
          saves: '10',
          engagement: '641',
          er: '14.57%',
          cpv: '₹6.9',
        },
      ],
      learning:
        'High-quality creator videos ensured that even product-led content felt engaging, resulting in strong audience interaction, healthy reach, and solid overall performance since their content was based on real-life use cases.',
      spreadsheet: {
        label: 'View Performance Spreadsheet',
        description:
          'For a complete understanding of the metrics across all 15 creators, deliverables, commercials (₹2,085,000), live reel links, and consolidated CPV (₹0.8), open the performance spreadsheet.',
        url: '/reports/wozoyo-september-always-on-sheet.html',
      },
    },
  },
  {
    id: 'report-04',
    code: '04 · CP PLUS',
    brand: 'CP PLUS',
    title: 'THE PR OF GOOD WORK: CP PLUS',
    description:
      'LinkedIn creator collaboration campaign spotlighting Made in Bharat surveillance innovation across 19 creators, delivering 1.14M+ impressions and 505K+ video views.',
    url: '/reports/cp-plus-linkedin-report.html',
    imageUrl: '/assets/aistudio/CP_PLUS_a1f0eb8c.jpeg',
    imageAlt: 'CP PLUS surveillance camera product image',
    imageFit: 'contain',
    highlights: [
      'LinkedIn thought-leadership storytelling across 19 tech, marketing, and business creators',
      'Made in Bharat brand-building narrative driving 1,149,863 impressions and 820,839 reach',
      'Strong video consumption and conversation depth with 505,262 video views and 720 comments',
    ],
    detailedReport: {
      subtitle: 'LinkedIn Collaboration Report · 19 Creators',
      platform: 'linkedin',
      tableColumnLabel: 'Top LinkedIn Creators',
      overallMetrics: [
        { label: 'Impressions', value: '1,149,863' },
        { label: 'Reach', value: '820,839' },
        { label: 'Video Views', value: '505,262' },
        { label: 'Likes', value: '5,448' },
        { label: 'Comments', value: '720' },
        { label: 'Reposts', value: '29' },
        { label: 'Saves', value: '69' },
        { label: 'Creators', value: '19' },
      ],
      creators: [
        {
          name: 'Shivam Chhirolya',
          reelUrl: 'https://lnkd.in/p/duFqMUa4',
          impressions: '213,669',
          reach: '166,658',
          views: '71,054',
          likes: '834',
          comments: '13',
          shares: '0',
          reposts: '5',
          saves: '33',
          engagement: '885',
          er: '—',
        },
        {
          name: 'Amit Singh',
          reelUrl: 'https://lnkd.in/p/d9h4U946',
          impressions: '152,987',
          reach: '93,498',
          views: '63,043',
          likes: '658',
          comments: '42',
          shares: '0',
          reposts: '1',
          saves: '3',
          engagement: '704',
          er: '—',
        },
        {
          name: 'Ashish',
          reelUrl: 'https://lnkd.in/p/d7ztztDy',
          impressions: '111,732',
          reach: '91,158',
          views: '81,492',
          likes: '664',
          comments: '85',
          shares: '0',
          reposts: '2',
          saves: '1',
          engagement: '752',
          er: '—',
        },
        {
          name: 'Shubhangi Shrivastava',
          reelUrl:
            'https://www.linkedin.com/posts/shubhangi-shrivastava-39161bb7_cpplus-cpplusmadeinbharat-technology-ugcPost-7524114744493080576-qbNn',
          impressions: '94,370',
          reach: '72,558',
          views: '45,671',
          likes: '552',
          comments: '11',
          shares: '0',
          reposts: '4',
          saves: '1',
          engagement: '568',
          er: '—',
        },
        {
          name: 'Sai Kumar Reddy',
          reelUrl: 'https://lnkd.in/p/dwD5kV8F',
          impressions: '92,933',
          reach: '59,040',
          views: '37,936',
          likes: '504',
          comments: '52',
          shares: '0',
          reposts: '8',
          saves: '20',
          engagement: '584',
          er: '—',
        },
        {
          name: 'Shivanshi Mahajan',
          reelUrl:
            'https://www.linkedin.com/posts/shivanshimahajan_cpplus-cpplusmadeinbharat-technology-activity-7524428361146957824-ONtK',
          impressions: '58,125',
          reach: '32,008',
          views: '23,237',
          likes: '262',
          comments: '40',
          shares: '0',
          reposts: '0',
          saves: '1',
          engagement: '303',
          er: '—',
        },
      ],
      spreadsheet: {
        label: 'View Performance Spreadsheet',
        description:
          'For a complete creator-by-creator breakdown across all 19 LinkedIn voices—including follower counts, impressions, video views, profile links, and live post links—open the performance spreadsheet.',
        url: '/reports/cp-plus-linkedin-sheet.html',
      },
    },
  },
];

export const INSTAGRAM_POSTS: InstagramItem[] = [
  {
    id: 'ig-link-01',
    reelTag: 'REEL 01 · WILD STONE',
    title: 'The Nostalgia Kick-In',
    description:
      "Uses Salman Khan's bodyguard Shera to catch the 'bhai zone' trend, tying it to Rakhi and positioning Wild Stone perfume as the clever solution.",
    url: 'https://www.instagram.com/reel/DcSxIA9z1S_/?utm_source=ig_web_copy_link&evlk=MzRlODBiNWFlZA==&avpt=MzRlODBiNWFlZA==',
    imageUrl: reelNostalgiaImg,
    imageAlt: 'The Nostalgia Kick-In Instagram Reel thumbnail',
  },
  {
    id: 'ig-link-02',
    reelTag: 'REEL 02 · WILD STONE',
    title: 'Integrate with Trend',
    description:
      "Uses Hardik Arora's 'The Bachelords IP' as an organic Wild Stone perfume promotion ground.",
    url: 'https://www.instagram.com/reel/DgkUOfrS9K6/?utm_source=ig_web_copy_link&bqrl=MzRlODBiNWFlZA==&avpt=MzRlODBiNWFlZA==',
    imageUrl: reelIntegrateImg,
    imageAlt: 'Integrate with Trend Instagram Reel thumbnail',
  },
  {
    id: 'ig-link-03',
    reelTag: 'REEL 03 · CODE',
    title: 'The Audience Hook',
    description:
      "Creator-led approach showing how sharp editing and a strong hook grab the audience's attention toward the content and brand.",
    url: 'https://www.instagram.com/reel/Dd1FGz4zJ4h/?utm_source=ig_web_copy_link&jplx=MzRlODBiNWFlZA==&avpt=MzRlODBiNWFlZA==',
    imageUrl: reelAudienceHookImg,
    imageAlt: 'The Audience Hook Instagram Reel thumbnail',
  },
  {
    id: 'ig-link-04',
    reelTag: 'REEL 04 · AFLATOON',
    title: 'Stage and Narrative Piece',
    description:
      'Promo for an original stage play I wrote and directed, balancing creativity and production management to make content work.',
    url: 'https://www.instagram.com/reel/DVBzgBRkubP/?utm_source=ig_web_copy_link&cnvx=MzRlODBiNWFlZA==&avpt=MzRlODBiNWFlZA==',
    imageUrl: reelStageNarrativeImg,
    imageAlt: 'Stage and Narrative Piece Instagram Reel thumbnail',
  },
];

export const CREATIVE_SECTION = {
  kicker: '04 · BEYOND WORK & ACADEMICS',
  headline: 'Stories Beyond Spreadsheets & Academics.',
  imageUrl: '/assets/aistudio/vintage-newspaper-collage-16x9-4k_fd631bc4.png',
  imageAlt: 'Aflatoon Theatre Society stage and street play collage',
  extracurriculars: [
    {
      id: 'theatre-society',
      category: 'EXTRACURRICULARS · THEATRE',
      title: 'Aflatoon: Theatre Society, Former President',
      summary:
        'Actively performed, directed, and managed stage and street productions—sharpening team coordination, audience reading, and live storytelling.',
    },
    {
      id: 'public-speaking',
      category: 'EXTRACURRICULARS · MINDSET',
      title: 'Public Speaking, Travel Volunteering & College Event Coordination',
      summary:
        'Active public engagements built independent thinking, persuasion, and creative problem-solving skills that translate directly into marketing.',
    },
  ] as ExtracurricularItem[],
  academics: [
    {
      id: 'bca',
      level: 'GRADUATION · BCA',
      degree: 'Bachelor of Computer Applications',
      institution: 'Vivekananda Institute of Professional Studies, GGSIPU, Delhi',
      period: 'Aug 2023 – June 2026',
      highlight: 'CGPA: 8.4',
    },
    {
      id: 'hsc',
      level: 'HSC · SENIOR SECONDARY',
      degree: 'HSC, Science (Class XII)',
      institution: 'Mother Khazani Convent School, Delhi',
      period: '2022',
    },
    {
      id: 'ssc',
      level: 'SSC · HIGH SCHOOL',
      degree: 'SSC, Science (Class X)',
      institution: 'Mother Khazani Convent School, Delhi',
      period: '2020',
    },
  ] as AcademicItem[],
};

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'content-communication',
    title: 'Content & Communication',
    accent: 'purple',
    skills: [
      'Content Strategy',
      'Creative Writing',
      'Copywriting',
      'Brand Communication',
    ],
  },
  {
    id: 'marketing-campaigns',
    title: 'Marketing & Campaigns',
    accent: 'magenta',
    skills: [
      'Campaign Management',
      'Digital Marketing',
      'Brand Marketing',
      'Social Media Management',
    ],
  },
  {
    id: 'research-analytics',
    title: 'Research & Analytics',
    accent: 'purple',
    skills: [
      'Audience Insights',
      'Campaign Reporting',
      'Market Analysis',
      'Performance Tracking',
    ],
  },
  {
    id: 'creative-production',
    title: 'Creative & Production',
    accent: 'magenta',
    skills: [
      'Creative Ideation',
      'Storytelling',
      'Art Direction',
      'Theatre & Production',
    ],
  },
];

export const TOOLS: string[] = [
  'Canva',
  'Google Sheets',
  'Google Slides',
  'Google AI Studio',
  'AI & Prompting Knowledge',
  'Video Editing',
];
