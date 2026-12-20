import { ApiConfig, AppSettings, SubscriptionPlan, User } from './types';

// Multi-API Key Pool for rate-limit failover and high performance
let memoryTmdbPool = [
  '73beeed6a786560d443dca4430d0105c',
  process.env.TMDB_API_KEY || '73beeed6a786560d443dca4430d0105c',
];
let poolIndex = 0;

export function getNextTmdbApiKey(): string {
  if (memoryTmdbPool.length === 0) return '73beeed6a786560d443dca4430d0105c';
  const key = memoryTmdbPool[poolIndex % memoryTmdbPool.length];
  poolIndex++;
  return key;
}

// Server-side persistent state engine
let memoryApiConfig: ApiConfig = {
  tmdbApiKey: process.env.TMDB_API_KEY || '73beeed6a786560d443dca4430d0105c',
  tmdbReadToken: process.env.TMDB_READ_TOKEN || 'eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiI3M2JlZWVkNmE3ODY1NjBkNDQzZGNhNDQzMGQwMTA1YyIsIm5iZiI6MTc3MzY4MTkxNS4zMTgsInN1YiI6IjY5YjgzY2ZiYmRmZTY5MDhkMDAyMDI3NSIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.JYxdykDMsgFPob9v9jOGFzEX_S06Mn9mZnfg0uBfC4s',
  tvmazeApiKey: process.env.TVMAZE_API_KEY || 'ENSRKlq8CXFpUu8bE2X8667LGxCpv1hD',
  thetvdbApiKey: process.env.THETVDB_API_KEY || '3ee0377a-58c0-4099-952b-15576070a22f',
  isConnected: true,
  lastTestedAt: new Date().toISOString(),
};

let memorySettings: AppSettings = {
  enableAds: true,
  adPlacement: 'banner',
  siteName: 'OGI Entertainment',
  contactEmail: 'support@ogi-entertainment.com',
  aboutText: `OGI is an independent entertainment discovery platform created purely for entertainment and informational purposes.

It is not officially affiliated with, endorsed by, or sponsored by any movie studio, streaming service, celebrity, or third-party entertainment provider.

OGI does not host, upload, distribute, or provide unauthorized copyrighted movies or episodes. Only legally permitted metadata, posters, trailers, and external information links are displayed through authorized APIs.`,
  privacyPolicy: `Privacy Policy for OGI:

1. Information We Collect:
We collect user account information (email, username, encrypted password), watchlist selections, subscription plan preferences, and basic analytics data.

2. Third-Party Services:
Metadata and imagery are retrieved via third-party APIs such as TMDB. Advertising partners (e.g., Google AdSense/AdMob) may collect device identifiers and usage data as per their respective privacy policies.

3. Data Security & Retention:
All credentials are stored securely with industry-standard encryption. We do not sell user data to third parties.

4. Account & Data Deletion:
Users have the right to request deletion of their account and associated data at any time via Profile settings or by contacting privacy@ogi-entertainment.com.`,
  termsConditions: `Terms & Conditions for OGI:

1. Acceptance of Terms:
By accessing OGI, you agree to these Terms and Conditions. OGI is provided strictly for informational and discovery purposes.

2. Intellectual Property & Metadata:
Movie and TV metadata, poster images, and trailers are property of their respective copyright holders. TMDB API is used as the data provider. OGI claims no ownership over third-party media content.

3. User Accounts & Responsibilities:
Users are responsible for maintaining the confidentiality of their account credentials. Prohibited activities include automated scraping, abusing search endpoints, or exploiting security vulnerabilities.

4. Subscriptions & Payments:
Premium plans grant an ad-free browsing experience. Subscriptions can be managed and cancelled through user account settings.`,
};

let memoryPlans: SubscriptionPlan[] = [
  {
    id: 'free',
    name: 'OGI Free',
    priceMonthly: 0,
    priceYearly: 0,
    currency: 'USD',
    features: [
      'Access full Movie & TV Series discovery',
      'Instant Search & Filtering',
      'Personal Watchlist',
      'Standard ad-supported experience',
    ],
  },
  {
    id: 'premium',
    name: 'OGI Premium Pass',
    priceMonthly: 4.99,
    priceYearly: 44.99,
    currency: 'USD',
    features: [
      '100% Ad-Free Cinematic Experience',
      'Exclusive Premium Badge',
      'Unlimited Watchlists & Custom Lists',
      'Priority Metadata Refresh',
      'Multi-Device Sync (Android, iOS, Web)',
    ],
  },
];

let memoryUsers: User[] = [
  {
    id: 'admin-1',
    email: 'admin@ogi.com',
    name: 'Administrator',
    role: 'admin',
    plan: 'premium',
    createdAt: new Date().toISOString(),
  },
  {
    id: 'user-1',
    email: 'demo@ogi.com',
    name: 'Demo User',
    role: 'user',
    plan: 'free',
    createdAt: new Date().toISOString(),
  },
];

export function getApiConfig(): ApiConfig {
  return memoryApiConfig;
}

export function updateApiConfig(config: Partial<ApiConfig>): ApiConfig {
  memoryApiConfig = { ...memoryApiConfig, ...config };
  return memoryApiConfig;
}

export function getAppSettings(): AppSettings {
  return memorySettings;
}

export function updateAppSettings(settings: Partial<AppSettings>): AppSettings {
  memorySettings = { ...memorySettings, ...settings };
  return memorySettings;
}

export function getSubscriptionPlans(): SubscriptionPlan[] {
  return memoryPlans;
}

export function getUsers(): User[] {
  return memoryUsers;
}

export function updateUserRoleOrPlan(userId: string, role?: 'admin' | 'user', plan?: 'free' | 'premium'): User | null {
  const user = memoryUsers.find((u) => u.id === userId);
  if (!user) return null;
  if (role) user.role = role;
  if (plan) user.plan = plan;
  return user;
}
