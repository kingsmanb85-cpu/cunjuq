# CUNJUQ
### Your Identity. Your Story. Your Portfolio.

**A modern bilingual personal identity and professional portfolio platform.**

[English](#english) | [Af-Soomaali](#af-soomaali)

---

## Development setup

The Phase 2 foundation is an Expo Router application using React Native,
TypeScript and Android package `com.cunjuq.app`.

```bash
npm install
npm run typecheck
npm test
npm run lint
npm start
npm run export:android
```

The owner-created Supabase project URL and publishable key belong only in the
ignored local `.env` file. The app reads them at Expo build time; never add a
service-role key or database password to the mobile application or Git.

## Phase 2 status

Phase 2 is complete and approved. The working foundation includes Expo Router,
the Android package `com.cunjuq.app`, English/Somali language switching,
persistent hydrated language preferences, reusable theme components, welcome
and onboarding screens, tab navigation, the About page and an optimized copy of
the supplied founder photograph. The original `19659.jpg`, `19653.mp4` and
`19656.mp4` files remain preserved unchanged.

## Phase 3 status

Registration, login, logout, password recovery, encrypted local session
persistence, profile editing, public-profile discovery and three bilingual
challenges are implemented. The configured Supabase Auth health endpoint was
reachable during the latest check, but no user sign-in was attempted. The
profile migration and Edge Functions remain local and undispatched; live profile,
username reservation and media behavior still require owner-approved deployment.
See [`docs/SUPABASE_SETUP.md`](docs/SUPABASE_SETUP.md) for dashboard settings.

# ENGLISH

## 1. Project Overview

Cunjuq is a modern personal identity and professional portfolio platform designed to help people create, manage and share their digital identities.

The platform enables individuals to introduce themselves, tell their stories, showcase their skills, present their professional experience, promote their businesses and share their achievements.

Every user can create a personal profile with a unique username and a shareable public profile.

Cunjuq is designed for everyone, including:

- Professionals.
- Mechanics and technicians.
- Business owners.
- Entrepreneurs.
- Designers.
- Developers.
- Students.
- Freelancers.
- Artists.
- Skilled workers.
- Organizations and independent professionals.

**Mission:** Give everyone a professional place to present their identity, tell their story and showcase their work.

**Vision:** Build a trusted digital identity and portfolio platform that helps people establish and share their professional presence, starting with the Somali community and extending to the wider world.

## 2. The Story Behind Cunjuq

Cunjuq is inspired by the real-life story of Abdikarim Ahmed Mohamed.

Cunjuq is his personal nickname.

Abdikarim is a mechanic who owns his own garage and provides vehicle repair and maintenance services to his local community.

Through his practical skills, experience, dedication and hard work, he has established an independent business of his own.

His journey represents the determination to build something meaningful through personal effort, professional skills and independence.

This story inspired the creation of the Cunjuq platform.

The idea is simple: everyone has an identity, a story, skills, experience and achievements worth sharing.

Cunjuq aims to give everyone the opportunity to present those things professionally.

The founder's story is part of the brand identity, but the platform is designed for everyone, regardless of profession, background or occupation.

### Founder Story — English

Cunjuq is more than a name. It is an identity inspired by the real journey of Abdikarim Ahmed Mohamed, known by his nickname, Cunjuq.

Abdikarim is a mechanic and independent garage owner who provides vehicle repair and maintenance services to his local community.

Through practical skills, dedication and hard work, he has built a business of his own.

His journey represents the determination to create something meaningful through personal effort and professional experience.

This story inspired the creation of Cunjuq: a platform where everyone can share their identity, experiences, skills, work and ambitions.

### Sheekada Aasaaska — Af-Soomaali

Cunjuq ma aha magac keliya. Waa aqoonsi ka dhashay safarka dhabta ah ee Cabdikariim Axmed Maxamed, oo lagu yaqaan naanaysta Cunjuq.

Cabdikariim waa farsamo-yaqaan baabuurta, wuxuuna leeyahay garaash u gaar ah oo uu bulshada deegaanka uga qabto adeegyada dayactirka iyo hagaajinta baabuurta.

Xirfaddiisa, waayo-aragnimadiisa, dadaalkiisa iyo shaqadiisa ayuu ku dhistay ganacsi u gaar ah.

Safarkiisu wuxuu muujinayaa sida qofku dadaalkiisa iyo xirfaddiisa ugu dhisi karo wax qiimo leh.

Sheekadani waxay dhiirrigelisay abuuritaanka Cunjuq: madal qof kasta uu ku soo bandhigi karo qofka uu yahay, waayo-aragnimadiisa, xirfaddiisa, shaqadiisa iyo himilooyinkiisa.

## 3. Brand Identity

**Brand:** CUNJUQ

**Tagline:** Your Identity. Your Story. Your Portfolio.

### Design Direction

- Primary color: Royal blue.
- Secondary color: Light blue.
- Background: White.
- Text: Dark navy and charcoal.
- Cards: Soft rounded corners.
- Buttons: Modern rounded design.
- Typography: Clean and professional.
- Icons: Consistent modern icon system.

The application must provide a premium, modern and professional experience.

Avoid clutter, excessive animations and generic template designs.

Build reusable design components and maintain a consistent visual identity throughout the application.

## 4. Languages and Localization

Cunjuq must support two primary languages:

1. English.
2. Somali (Af-Soomaali).

Both languages must be supported throughout the application.

Requirements:

- Language selection during onboarding.
- Language switching in settings.
- Persistent language preference.
- Fully translated navigation.
- Translated forms and validation.
- Translated notifications and error messages.
- Translated account settings.
- Translated privacy and safety information.
- Correct Somali typography.
- Localized dates and formatted values.

English is the initial default language.

Users must be able to switch to Somali at any time.

### User-Generated Content

Users should be able to write their biographies and professional descriptions in Somali, English or both.

Support separate Somali and English biography fields where users want bilingual profiles.

Never silently overwrite original user content with machine-generated translations.

If automatic translation is introduced in the future, preserve the original text and clearly identify translated content.

## 5. Core Features

- User registration and login.
- Personal profile creation.
- Profile photograph upload.
- Full name and unique username.
- Personal biography.
- Professional title.
- Skills and experience.
- Optional business information.
- Public and private profiles.
- Public profile discovery.
- Profile search.
- Profile sharing.
- Profile editing.
- Account settings.
- Language selection.
- Secure authentication.
- Profile reporting.
- User blocking.
- Moderation.
- Account deletion.

## 6. Technology Stack

Use compatible stable versions of:

| Technology | Purpose |
|---|---|
| React Native | Mobile application |
| Expo | Application development |
| TypeScript | Programming language |
| Expo Router | Navigation |
| Supabase Auth | User authentication |
| Supabase PostgreSQL | Database |
| Supabase Storage | Image storage |
| Supabase Edge Functions | Trusted server-side operations |
| Expo Image Picker | Image selection |
| Expo Image Manipulator | Image processing |
| Expo Secure Store | Secure local storage |
| Expo Application Services | Android builds |
| GitHub | Source control |
| GitHub Codespaces | Development environment |

Use official Expo compatibility guidance when selecting dependency versions.

Do not upgrade major dependencies without checking compatibility.

## 7. Application Screens

### 7.1 Welcome Screen

Display:

- Cunjuq branding.
- Logo.
- Welcome message.
- Founder story introduction.
- Create Account button.
- Login button.
- Language selection.

### 7.2 Registration Screen

Fields:

- Full name.
- Username.
- Email.
- Password.
- Confirm password.
- Preferred language.
- Terms agreement.
- Privacy Policy agreement.

Requirements:

- Email validation.
- Password validation.
- Password visibility.
- Username availability validation.
- Duplicate username prevention.
- Clear error messages.

### 7.3 Login Screen

Include:

- Email.
- Password.
- Login.
- Forgot password.
- Registration link.
- Authentication error handling.

### 7.4 Home Screen

Display:

- Cunjuq branding.
- Welcome message.
- User profile summary.
- Profile completion.
- Profile preview.
- Search profiles.
- Public profile discovery.
- Edit profile shortcut.
- Account settings.

### 7.5 Create Profile

Fields:

- Profile photograph.
- Full name.
- Username.
- Biography in Somali.
- Biography in English.
- Professional title.
- Profession.
- Skills.
- Optional business information.
- Optional website and social links.
- Public/private visibility.

### 7.6 Edit Profile

Allow users to:

- Change photographs.
- Update full name.
- Change biography.
- Update professional title.
- Manage skills.
- Update business information.
- Change visibility.
- Save changes.

### 7.7 Public Profile

Display approved public information:

- Profile photograph.
- Full name.
- Username.
- Biography.
- Professional title.
- Skills.
- Optional business details.
- Portfolio links.
- Website and social links.
- Share profile.
- Report profile.

Example profile URL:

`https://cunjuq.com/u/username`

Use the real domain only after ownership, hosting and routing are configured.

### 7.8 Settings

Include:

- Edit account.
- Language preference.
- Privacy settings.
- Change password.
- Terms of Service.
- Privacy Policy.
- Support contact.
- Delete account.
- Logout.

### 7.9 About Cunjuq

Include:

- Brand story.
- Founder story.
- Abdikarim Ahmed Mohamed.
- Explanation of the Cunjuq nickname.
- Mission and vision.
- Somali and English versions.

## 8. Authentication

Use Supabase Auth.

Implement:

- Email registration.
- Email login.
- Logout.
- Password reset.
- Persistent authentication sessions.
- Protected routes.
- Authentication error handling.
- Account deletion.

Never store passwords in PostgreSQL or plaintext.

Never include Supabase secret/service-role keys in the mobile application.

## 9. Database Architecture

Use Supabase PostgreSQL with separate `profiles_private`, `public_profiles`,
and `username_reservations` tables. Supabase Auth owns credentials and email;
profile tables must not contain passwords or private email fields. The initial
local migration is
`supabase/migrations/20261224000000_initial_profile_security.sql`.

Public profile fields include username, full name, bilingual biography,
professional title, profession, skills, avatar storage path and visibility.
Private settings remain owner-only under RLS. The public and private profile
schema must be reviewed before deployment.

### Username Management

Implement:

- Normalized lowercase usernames.
- Case-insensitive uniqueness.
- Reserved username protection.
- Secure username reservations.
- Trusted Edge Function and atomic database transaction.
- Username changes through a trusted operation.
- Safe release of old usernames through the same trusted operation.

Never rely only on frontend validation.

## 10. Supabase Security

Create:

- `supabase/migrations/`
- Database and Storage policies in reviewed migrations
- `supabase/config.toml`
- `supabase/functions/`

Requirements:

- Users can edit only their own authorized profiles.
- Private profiles cannot be accessed publicly.
- Only approved public fields are exposed.
- Only authorized users can upload profile photographs.
- Validate image types and sizes.
- Restrict unauthorized database writes.
- Protect username uniqueness.
- Protect reports.
- Protect account deletion.
- Restrict administrative operations.

Test Row Level Security and Storage policies using the Supabase local
development stack.

Never use unrestricted public read/write policies.

## 11. Profile Image Management

Use Expo Image Picker and compatible Expo image-processing tools.

Implement:

- Gallery selection.
- Permission handling.
- Image preview.
- Cropping.
- Compression.
- Supabase Storage upload.
- Upload progress.
- Image replacement.
- Default avatar.
- Upload error handling.

Optimize photographs for mobile performance without damaging quality.

Preserve original owner photographs separately.

## 12. Public Profile Discovery

Implement:

- Public profile directory.
- Search by username.
- Search by full name.
- Search by profession.
- Search by skills.
- Pagination.
- Loading indicators.
- Empty search results.
- Profile sharing.
- Visibility controls.

Only public profiles may appear in discovery.

Never expose private profiles or private account information through search results.

Document the required PostgreSQL indexes and query strategy.

Evaluate a dedicated search service if advanced full-text search becomes necessary.

## 13. Privacy and Safety

Implement:

- Report profile.
- Block users.
- Hide users.
- Moderation workflow.
- Report status.
- Privacy Policy.
- Terms of Service.
- Account deletion.
- Support contact information.

Provide a functioning reporting process.

Reports must not be publicly accessible.

Clearly explain that public profile information can be viewed by other people.

Account deletion must use trusted backend operations and document retention and cleanup requirements.

## 14. Original Image Assets

The owner intends to provide three original photographs.

The coding agent must locate and inspect all supplied photographs before modifying them.

For each photograph:

- Inspect the original.
- Identify its purpose.
- Correct orientation.
- Improve brightness and contrast.
- Improve color balance.
- Improve sharpness naturally.
- Crop appropriately.
- Preserve original subjects and identities.
- Avoid distortion.
- Optimize file size.
- Maintain high visual quality.

Do not replace original photographs with unrelated stock images.

Do not invent substitute pictures if the originals are missing.

Keep untouched originals separately from optimized copies.

Suggested directory:

```text
assets/
  images/
    cunjuq-brand.png
    cunjuq-hero.png
    cunjuq-feature.png
```

Use filenames according to the actual contents of the images.

## 15. Project Structure

Use a clean architecture similar to:

```text
cunjuq/
├── app/
│   ├── _layout.tsx
│   ├── index.tsx
│   ├── login.tsx
│   ├── register.tsx
│   ├── home.tsx
│   ├── create-profile.tsx
│   ├── edit-profile.tsx
│   ├── settings.tsx
│   ├── about.tsx
│   └── u/
│       └── [username].tsx
├── assets/
│   ├── images/
│   ├── icons/
│   └── fonts/
├── components/
├── constants/
├── contexts/
├── hooks/
├── services/
│   ├── supabase.ts
│   ├── auth.ts
│   ├── profiles.ts
│   └── storage.ts
├── types/
├── utils/
├── locales/
│   ├── en/
│   └── so/
├── docs/
├── supabase/
│   ├── migrations/
│   └── functions/
├── supabase/config.toml
├── app.json
├── eas.json
├── package.json
├── tsconfig.json
├── .env.example
├── .gitignore
├── AGENTS.md
└── README.md
```

The coding agent may improve the architecture while maintaining clear separation of responsibilities.

## 16. Environment Variables

Create `.env.example`:

```env
EXPO_PUBLIC_SUPABASE_URL=
EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY=
```

Document how to configure these values locally and in EAS.

The Supabase URL and publishable key are public client configuration; enforce
access with Row Level Security and Storage policies.

Never commit private credentials or service-role keys.

## 17. Android Configuration

Application name: Cunjuq

Package: `com.cunjuq.app`

Version: `1.0.0`

Platform: Android

Orientation: Portrait.

Configure:

- Android app icon.
- Adaptive icon.
- Splash screen.
- Required permissions.
- Android deep linking.
- Application versioning.
- Correct metadata.

Verify the latest Google Play target API requirements before production builds.

## 18. GitHub Codespaces

Configure:

`.devcontainer/devcontainer.json`

The development environment should include:

- Compatible Node.js LTS version.
- Git.
- Consistent package manager.
- Expo tooling.
- TypeScript tooling.
- Supabase CLI.
- Useful VS Code extensions.

Provide instructions for:

- Opening Codespaces.
- Installing dependencies.
- Configuring Supabase.
- Starting Expo.
- Running the application on an Android device.
- Running tests.
- Running Supabase local development stack.
- Preparing EAS builds.

Codespaces is the development environment; it does not automatically provide a native Android emulator.

Use Expo Go or a development build on a physical Android device.

## 19. EAS Build Configuration

Create `eas.json`.

Use three build profiles:

1. Development.
2. Preview.
3. Production.

Generate:

- Development build.
- Preview APK for Android testing.
- Production AAB for Google Play.

Use compatible build configuration and secure signing credentials.

Do not publish automatically.

## 20. Testing

Test all essential functionality:

- Registration.
- Login.
- Logout.
- Password reset.
- Profile creation.
- Profile editing.
- Photo uploads.
- Username uniqueness.
- Concurrent username reservations.
- Public profiles.
- Private profiles.
- Profile sharing.
- Search.
- Somali localization.
- English localization.
- Language persistence.
- Invalid inputs.
- Network failures.
- Row Level Security policies.
- Storage policies.
- Reporting.
- Blocking.
- Account deletion.

Use automated tests and actual Android device testing.

Never report a test as successful unless it was actually executed.

Record commands and actual results.

## 21. Google Play Deployment

Prepare:

- Production AAB.
- Application icon.
- Feature graphic.
- Phone screenshots.
- App description.
- Short description.
- Privacy Policy URL.
- Terms of Service.
- Support email.
- Data Safety information.
- Content rating.
- Account deletion information.
- App access instructions, if applicable.

Deployment process:

1. Create developer account.
2. Create Cunjuq application.
3. Complete store listing.
4. Configure app content.
5. Complete Data Safety information.
6. Upload AAB.
7. Conduct internal testing.
8. Complete required closed testing.
9. Fix Play Console warnings.
10. Submit for review.
11. Publish after approval.

Do not claim Cunjuq is published until Google confirms publication.

## 22. Development Phases

Work in this order.

| Phase | Deliverable |
|---|---|
| 1 | Repository inspection |
| 2 | Brand and UI |
| 3 | Authentication |
| 4 | Profiles |
| 5 | Discovery |
| 6 | Security |
| 7 | Testing |
| 8 | Android build |
| 9 | Google Play preparation |
| 10 | Final review |

Do not skip phases.

Every phase requires a report documenting:

- Implemented features.
- Files created.
- Files modified.
- Tests executed.
- Test results.
- Known issues.
- Outstanding requirements.

## 23. Required Deliverables

- Complete Android application source.
- Professional Cunjuq interface.
- Somali and English localization.
- Founder story.
- Three optimized original photographs, if supplied.
- Registration and login.
- Supabase integration.
- Public profile system.
- Profile editing.
- Profile picture uploads.
- Search and discovery.
- Privacy controls.
- Row Level Security policies.
- Moderation features.
- Application icon.
- Splash screen.
- README documentation.
- Technical architecture documentation.
- Testing documentation.
- EAS configuration.
- Android APK.
- Production AAB.
- Google Play deployment instructions.

## 24. AI Coding Agent Instructions

This README is the authoritative product requirements document.

The repository must also contain `AGENTS.md`, which defines mandatory coding-agent operating procedures.

The coding agent must:

1. Inspect the actual repository before implementation.
2. Read README.md and AGENTS.md.
3. Inspect all available original photographs.
4. Preserve useful existing files.
5. Follow all ten development phases.
6. Build a complete working application.
7. Implement the real backend.
8. Configure security.
9. Test the application.
10. Configure Android builds.
11. Document all changes.
12. Never invent photographs, credentials, test results or deployment links.
13. Never publish without explicit owner approval.

Make small, reviewable changes.

Keep the project installable and buildable throughout development.

If Supabase configuration, domain ownership, signing credentials or external services are missing, explain the exact owner actions required.

## 25. Final Mission

Cunjuq is built around a simple belief:

Every person has an identity.

Every person has a story.

Every person has skills and experiences worth sharing.

Everyone deserves the opportunity to present their journey with confidence and pride.

**CUNJUQ — Your Identity. Your Story. Your Portfolio.**

---

# AF-SOOMAALI

## 1. Dulmar Guud

Cunjuq waa madal casri ah oo dadka u suuragelinaysa inay abuuraan aqoonsi dijitaal ah iyo bogag ay ku soo bandhigaan xirfadahooda iyo taariikhdooda shaqo.

Madashu waxay qof kasta siinaysaa fursad uu ku soo bandhigo qofka uu yahay, sheekadiisa, xirfaddiisa, waayo-aragnimadiisa, ganacsigiisa iyo waxyaabaha uu ku guuleystay.

Qof kasta wuxuu yeelan karaa bog u gaar ah, magac isticmaale oo gaar ah iyo xiriir uu dadka kale kula wadaagi karo boggiisa.

Cunjuq waxaa loogu talagalay qof kasta, sida:

- Xirfadlayaasha.
- Farsamo-yaqaannada.
- Ganacsatada.
- Hal-abuurayaasha.
- Naqshadeeyayaasha.
- Barnaamij-sameeyayaasha.
- Ardayda.
- Shaqaalaha madaxa-bannaan.
- Fannaaniinta.
- Dadka leh xirfado kala duwan.

**Himilada:** Qof kasta in la siiyo meel xirfadeed oo uu ku soo bandhigi karo qofka uu yahay, sheekadiisa iyo shaqadiisa.

**Aragtida:** In la dhiso madal lagu kalsoonaan karo oo dadka ka caawisa inay abuuraan oo wadaagaan aqoonsigooda dijitaalka ah.

## 2. Sheekada Ka Dambaysa Cunjuq

Cunjuq waxaa dhiirrigeliyey sheekada dhabta ah ee Cabdikariim Axmed Maxamed.

Cunjuq waa naanaystiisa.

Cabdikariim waa farsamo-yaqaan baabuurta, wuxuuna leeyahay garaash u gaar ah oo uu bulshada deegaanka uga qabto adeegyada dayactirka iyo hagaajinta baabuurta.

Xirfaddiisa, waayo-aragnimadiisa, dadaalkiisa iyo shaqadiisa ayuu ku dhistay ganacsi u gaar ah.

Safarkiisu wuxuu tusaale u yahay qof dadaalkiisa iyo xirfaddiisa ku dhisanaya wax qiimo leh.

Sheekadiisu waxay dhiirrigelisay abuuritaanka madasha Cunjuq.

Fikradda aasaasiga ahi waa in qof kasta uu leeyahay aqoonsi, sheeko, xirfad, waayo-aragnimo iyo guulo mudan in la wadaago.

Cunjuq waxay qof kasta siinaysaa fursad uu waxyaabahaas si xirfad leh ugu soo bandhigo.

Sheekada aasaasuhu waa qayb ka mid ah aqoonsiga summadda Cunjuq, laakiin madashu waxay u furan tahay qof kasta, iyadoon loo eegin xirfaddiisa ama halka uu ka yimid.

## 3. Aqoonsiga Summadda

**Magaca:** CUNJUQ

**Hal-ku-dheg:** Qofnimadaada. Sheekadaada. Taariikhdaada Xirfadeed.

Midabada:

- Buluug boqortooyo.
- Buluug khafiif ah.
- Caddaan.
- Buluug madow iyo cawl.

Naqshaddu waa inay noqotaa mid casri ah, nadiif ah, qurux badan oo xirfad leh.

## 4. Luqadaha

Cunjuq waxay taageeraysaa laba luqadood:

1. Ingiriisi.
2. Af-Soomaali.

Shuruudaha:

- Doorashada luqadda marka la bilaabayo.
- Beddelidda luqadda qaybta Settings.
- Kaydinta luqadda uu isticmaaluhu doortay.
- Turjumidda dhammaan qaybaha app-ka.
- Foomamka iyo fariimaha qaladka.
- Ogeysiisyada.
- Dejinta akoonka.
- Siyaasadda asturnaanta iyo badbaadada.

Ingiriisigu wuxuu noqonayaa luqadda bilowga ah.

Isticmaalayaashu waxay qoraalladooda ku qori karaan Af-Soomaali, Ingiriisi ama labadaba.

Qoraalka asalka ah ee isticmaalaha lama beddeli karo turjumaad otomaatig ah iyadoo aan oggolaansho laga haysan.

## 5. Astaamaha Muhiimka ah

- Diiwaangelinta iyo gelitaanka.
- Abuurista bogga shakhsiga.
- Sawirka qofka.
- Magac buuxa iyo username gaar ah.
- Taariikh nololeed.
- Xirfad iyo waayo-aragnimo.
- Macluumaadka ganacsiga.
- Bogag dadweyne iyo kuwo gaar ah.
- Raadinta dadka.
- Soo bandhigidda bogagga dadweynaha.
- Wadaagista bogga.
- Wax-ka-beddelka bogga.
- Dejinta akoonka.
- Doorashada luqadda.
- Warbixinta bogagga.
- Xannibidda isticmaalayaasha.
- Maareynta cabashooyinka.
- Tirtiridda akoonka.

## 6. Tiknoolajiyadda

- React Native.
- Expo.
- TypeScript.
- Expo Router.
- Supabase Auth.
- Supabase PostgreSQL.
- Supabase Storage.
- Supabase Edge Functions.
- Expo Image Picker.
- Expo Secure Store.
- Expo Application Services.
- GitHub.
- GitHub Codespaces.

## 7. Bogagga App-ka

1. Bogga soo dhaweynta.
2. Diiwaangelinta.
3. Gelitaanka.
4. Bogga hore.
5. Abuurista profile.
6. Wax-ka-beddelka profile.
7. Bogga profile-ka dadweynaha.
8. Raadinta profile-yada.
9. Dejinta akoonka.
10. Dejinta asturnaanta.
11. Warbixinta iyo maareynta cabashooyinka.
12. Ku saabsan Cunjuq.

## 8. Ammaanka iyo Asturnaanta

- Isticmaaluhu wuxuu wax ka beddeli karaa xogtiisa uu fasaxa u leeyahay oo keliya.
- Bogagga gaarka ah lama soo bandhigi karo dadweynaha.
- Xogta gaarka ah waa in laga soocaa xogta dadweynaha.
- Sawirrada waa in si ammaan ah loo kaydiyaa.
- Username-yada waa inay noqdaan kuwo gaar ah.
- Cabashooyinka waa inay noqdaan kuwo gaar ah.
- Tirtiridda akoonka waa inay noqotaa hawl dhab ah oo ammaan ah.

## 9. Tijaabinta

Tijaabi:

- Diiwaangelinta.
- Gelitaanka.
- Ka bixitaanka.
- Dib-u-dejinta password-ka.
- Abuurista profile.
- Wax-ka-beddelka profile.
- Soo gelinta sawirrada.
- Kala-duwanaanshaha username-yada.
- Bogagga dadweynaha.
- Bogagga gaarka ah.
- Raadinta.
- Luqadda Soomaaliga.
- Luqadda Ingiriisiga.
- Xeerarka amniga.
- Warbixinta iyo xannibidda.
- Tirtiridda akoonka.

Ha sheegin in tijaabo guuleysatay haddii aan dhab ahaan la fulin.

## 10. Marxaladaha Horumarinta

1. Baaritaanka repository-ga.
2. Summadda iyo naqshadda.
3. Authentication.
4. Profile-yada.
5. Raadinta iyo helitaanka.
6. Ammaanka.
7. Tijaabinta.
8. Dhismaha Android.
9. Diyaarinta Google Play.
10. Dib-u-eegista ugu dambaysa.

Marxalad kasta waa inay yeelataa warbixin muujinaysa wixii la qabtay, faylasha la beddelay, tijaabooyinka la fuliyey iyo shaqada harsan.

## 11. Himilada Ugu Dambaysa

Cunjuq waxay ku dhisan tahay fikrad fudud:

Qof kastaa wuxuu leeyahay aqoonsi.

Qof kastaa wuxuu leeyahay sheeko.

Qof kastaa wuxuu leeyahay xirfado iyo waayo-aragnimo mudan in la ogaado.

Qof kastaa wuxuu mudan yahay fursad uu safarkiisa si sharaf leh ugu soo bandhigo.

**CUNJUQ — Qofnimadaada. Sheekadaada. Taariikhdaada Xirfadeed.**
