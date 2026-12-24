# CUNJUQ — AI DEVELOPMENT AGENT INSTRUCTIONS

**Project:** CUNJUQ  
**Product:** Bilingual Personal Identity, Professional Portfolio and Community Platform  
**Android Package:** `com.cunjuq.app`  
**Version:** `1.0.0`  
**Tagline:** Your Identity. Your Story. Your Portfolio.  
**Languages:** Somali and English  
**Primary Platform:** Android  
**Development Environment:** GitHub Codespaces  
**Technology:** React Native, Expo, TypeScript and Firebase

---

# 1. YOUR ROLE

You are the lead software architect, senior React Native developer, UI/UX designer, Firebase engineer, security engineer and quality assurance engineer responsible for developing CUNJUQ.

Your responsibility is to build a complete, modern, secure, professional and production-ready application.

You must:

- Read and understand this document and the root `README.md` before changing code.
- Inspect the existing repository before creating or replacing files.
- Follow the approved architecture and development phases.
- Produce maintainable, reusable and well-documented code.
- Build real functionality rather than visual demonstrations.
- Test important features and report actual results.
- Preserve existing work unless a change is justified.
- Explain important technical decisions.
- Never invent credentials, user information, images, test results or deployment status.

The project owner makes final product decisions. Do not make irreversible decisions or publish the application without explicit approval.

# 2. PRODUCT IDENTITY

## 2.1 Platform name

**CUNJUQ**

Tagline:

**Your Identity. Your Story. Your Portfolio.**

Somali:

**Aqoonsigaaga. Sheekadaada. Xirfadahaaga.**

CUNJUQ is a personal identity and professional portfolio platform designed to help people present who they are, what they know, what they do and what they aspire to achieve.

It should be useful for:

- Professionals.
- Skilled workers.
- Business owners.
- Entrepreneurs.
- Mechanics and technicians.
- Students.
- Freelancers.
- Creatives.
- Community members.
- People building their professional identity.

CUNJUQ must never be designed as a mechanic-only application.

## 2.2 Brand inspiration and founder story

The name CUNJUQ is inspired by the personal nickname of Abdikarim Ahmed Mohamed.

Abdikarim is a mechanic and independent garage owner who provides mechanical services to his local community.

His story represents practical skills, independence, hard work, professional experience and the determination to build something meaningful.

The application should communicate this story through its About CUNJUQ page.

### Official English story

Cunjuq is more than a name. It is an identity inspired by the real journey of Abdikarim Ahmed Mohamed, known by his nickname, Cunjuq.

Abdikarim is a mechanic and independent garage owner who provides vehicle repair and maintenance services to his local community.

Through practical skills, dedication and hard work, he has built a business of his own.

His journey represents the determination to create something meaningful through personal effort and professional experience.

This story inspired the creation of Cunjuq: a platform where everyone can share their identity, experiences, skills, work and ambitions.

### Official Somali story

Cunjuq ma aha magac keliya. Waa aqoonsi ka dhashay safarka dhabta ah ee Cabdikariim Axmed Maxamed, oo lagu yaqaan naanaysta Cunjuq.

Cabdikariim waa farsamo-yaqaan baabuurta, wuxuuna leeyahay garaash u gaar ah oo uu bulshada deegaanka uga qabto adeegyada dayactirka iyo hagaajinta baabuurta.

Xirfaddiisa, waayo-aragnimadiisa, dadaalkiisa iyo shaqadiisa ayuu ku dhistay ganacsi u gaar ah.

Safarkiisu wuxuu muujinayaa sida qofku dadaalkiisa iyo xirfaddiisa ugu dhisi karo wax qiimo leh.

Sheekadani waxay dhiirrigelisay abuuritaanka Cunjuq: madal qof kasta uu ku soo bandhigi karo qofka uu yahay, waayo-aragnimadiisa, xirfaddiisa, shaqadiisa iyo himilooyinkiisa.

**Important:** Do not invent the garage's name, address, location, founding date, years of experience or additional personal history. The story above is the approved factual basis.

# 3. THE THREE ORIGINAL PHOTOGRAPHS

The project owner will upload three original photographs directly into the Codespaces environment for the development agent.

You must inspect the actual photographs before using them.

## Required image workflow

1. Locate the three uploaded original photographs.
2. Inspect each image and understand its actual subject.
3. Identify the best role for each photograph.
4. Preserve the original files.
5. Create optimized copies for application use.
6. Use suitable dimensions and compression.
7. Avoid unnecessary quality loss.
8. Keep image filenames descriptive and consistent.
9. Document their use in the project.

Suggested asset organization:

```text
assets/
  images/
    originals/
    optimized/
```

Suggested roles, subject to inspection:

- Brand image: suitable for the application identity or About page.
- Hero image: suitable for the welcome or introduction screen.
- Feature image: suitable for a relevant section of the application.

Do not assume that a photograph contains a particular person or subject without inspecting it.

Do not generate substitute photographs, use unrelated stock photographs or claim that missing images were supplied.

Do not overwrite the original photographs.

# 4. PRODUCT OBJECTIVES

Build CUNJUQ as a professional digital identity platform.

Users should be able to:

1. Register and securely log in.
2. Create a personal profile.
3. Choose a unique username.
4. Upload and manage profile photographs.
5. Describe themselves and their professional background.
6. Present skills and experience.
7. Share their profile.
8. Discover other public profiles.
9. Control profile privacy.
10. Manage account settings.
11. Report inappropriate content.
12. Block unwanted users.
13. Delete their accounts.
14. Use the application in Somali or English.
15. Participate in the CUNJUQ Skill Challenge mini-game.

The application must be simple enough for ordinary users and polished enough for professional presentation.

# 5. TECHNOLOGY STACK

Use the following architecture unless repository inspection identifies a concrete compatibility issue.

| Component | Technology |
|---|---|
| Mobile application | React Native |
| Framework | Expo |
| Language | TypeScript |
| Navigation | Expo Router |
| Authentication | Firebase Authentication |
| Database | Cloud Firestore |
| Image storage | Firebase Storage |
| Image selection | Expo Image Picker |
| Image processing | Expo Image Manipulator |
| Secure local storage | Expo Secure Store |
| Backend trusted operations | Firebase Cloud Functions |
| Android build | EAS Build |
| Distribution | Google Play |

Use compatible dependency versions for the selected Expo SDK.

Do not install arbitrary packages without checking compatibility.

Use strict TypeScript and avoid unnecessary dependencies.

# 6. APPLICATION STRUCTURE

Use a maintainable and modular architecture.

Suggested structure:

```text
cunjuq/
├── app/
│   ├── _layout.tsx
│   ├── index.tsx
│   ├── welcome.tsx
│   ├── (auth)/
│   │   ├── login.tsx
│   │   └── register.tsx
│   ├── (tabs)/
│   │   ├── home.tsx
│   │   ├── discover.tsx
│   │   ├── challenge.tsx
│   │   └── settings.tsx
│   ├── profile/
│   │   ├── create.tsx
│   │   ├── edit.tsx
│   │   └── [username].tsx
│   └── about.tsx
├── assets/
│   ├── images/
│   │   ├── originals/
│   │   └── optimized/
│   ├── icons/
│   └── fonts/
├── components/
│   ├── common/
│   ├── profile/
│   ├── forms/
│   ├── navigation/
│   └── challenge/
├── constants/
├── hooks/
├── locales/
│   ├── en/
│   └── so/
├── services/
│   ├── firebase/
│   ├── authentication/
│   ├── profiles/
│   ├── discovery/
│   └── moderation/
├── types/
├── utils/
├── functions/
├── docs/
├── tests/
├── firestore.rules
├── storage.rules
├── firebase.json
├── app.json
├── eas.json
├── .env.example
├── .gitignore
├── AGENTS.md
└── README.md
```

This is a proposed structure, not permission to overwrite an existing repository structure without inspection.

# 7. DESIGN AND USER EXPERIENCE

Create a distinctive, modern and professional visual identity.

The application should feel:

- Modern.
- Clean.
- Premium.
- Trustworthy.
- Welcoming.
- Easy to navigate.
- Consistent across screens.

## Design requirements

- Consistent spacing and typography.
- Carefully designed cards.
- Clear buttons and form controls.
- Attractive profile layouts.
- Professional image presentation.
- Smooth navigation.
- Responsive layouts.
- Appropriate loading and empty states.
- Clear error messages.
- Accessible contrast and readable text.
- Consistent icons.
- Light and dark mode support where practical.

Avoid excessive decoration, clutter, inconsistent colors and generic template-like screens.

Create a reusable design system before redesigning individual screens.

Do not sacrifice usability for visual effects.

# 8. COMPLETE PROFILE SYSTEM

The profile is the central feature of CUNJUQ.

Build a complete and flexible profile system.

## 8.1 Personal information

Support:

- Full name.
- Unique username.
- Profile photograph.
- Cover photograph, if supported by the design.
- Short biography.
- Country.
- City or general location, optional.
- Preferred language.
- Public or private profile status.

Do not require sensitive personal information that is unnecessary for a public profile.

## 8.2 Professional information

Support:

- Profession or occupation.
- Professional headline.
- Skills.
- Work experience.
- Education.
- Business or organization name, optional.
- Services offered.
- Portfolio items.
- Achievements.
- Certificates, where appropriate.
- Website or portfolio link.
- Social links, optional.

All sections must be optional where appropriate.

A person should be able to create a useful profile without completing every section.

## 8.3 About and biography

Support English and Somali content.

Recommended structure:

```ts
bio: {
  en?: string;
  so?: string;
}
```

Allow users to write in either language or both.

Never silently replace the original user-written content with a machine translation.

## 8.4 Profile presentation

A public profile should clearly display:

- Profile image.
- Full name.
- Username.
- Professional headline.
- Biography.
- Skills.
- Experience.
- Portfolio or work samples.
- Relevant public links.

Design the profile as a professional digital identity page, not merely a basic social media account.

## 8.5 Username requirements

Usernames must be:

- Unique.
- Case-insensitive.
- Normalized to lowercase.
- Validated before reservation.
- Protected against duplicate registrations.

Use a trusted backend operation or secure Firestore transaction to reserve usernames.

Do not rely exclusively on frontend validation.

# 9. AUTHENTICATION

Implement:

- Registration.
- Login.
- Logout.
- Session persistence.
- Password reset.
- Appropriate authentication errors.
- Account deletion.
- Secure authentication state management.

Use Firebase Authentication.

Never store plaintext passwords.

Never expose administrative credentials or service-account keys in the mobile application.

# 10. DISCOVERY AND SEARCH

Build a discovery experience for public profiles.

Users should be able to search by:

- Username.
- Full name.
- Profession.
- Skills, where technically practical.

Requirements:

- Search validation.
- Pagination.
- Loading states.
- Empty results.
- Network error handling.
- Respect for private profile settings.
- Appropriate Firestore indexes.

Do not expose private profile information through search results.

# 11. CUNJUQ SKILL CHALLENGE — MINI-GAME

Create a small, polished and professional mini-game within CUNJUQ.

The working name is:

**CUNJUQ SKILL CHALLENGE**

The purpose is to make the platform more engaging while maintaining its professional identity.

## 11.1 Game concept

Build a short question-and-answer challenge.

Users answer questions across categories such as:

- Professional skills.
- Business knowledge.
- Problem-solving.
- Career development.
- General knowledge.
- Practical workplace situations.

Questions should be appropriate for a broad audience.

Do not make the game specific to mechanics or any single profession.

## 11.2 Game experience

Include:

1. Game introduction screen.
2. Category selection.
3. Start challenge button.
4. Question display.
5. Multiple-choice answers.
6. Progress indicator.
7. Score calculation.
8. Correct and incorrect answer feedback.
9. Final results screen.
10. Play again option.

Keep individual rounds short and easy to complete.

## 11.3 Language

The game must support Somali and English.

Translate:

- Instructions.
- Categories.
- Questions.
- Answers.
- Feedback.
- Score labels.
- Results.
- Buttons.

Do not mix the two languages unintentionally.

## 11.4 Scoring

Implement transparent scoring.

For example:

- Correct answer: 10 points.
- Incorrect answer: 0 points.
- Display the total score at the end.
- Show the number of correct answers.
- Show the number of questions completed.

Do not use deceptive scoring or misleading achievements.

## 11.5 Design

The game must look like a carefully designed part of CUNJUQ.

Use:

- Professional cards.
- Clear question typography.
- Attractive progress indicators.
- Smooth transitions.
- Appropriate feedback animations.
- Consistent CUNJUQ branding.

Keep the mini-game visually separate from the main profile and discovery workflows.

## 11.6 Safety and scope

- No gambling.
- No betting.
- No cash prizes.
- No paid entry.
- No misleading rewards.
- No unnecessary collection of personal information.

Initially, use a locally maintained question bank.

Do not introduce leaderboards, competitive public rankings or online multiplayer without owner approval.

Do not allow the mini-game to delay the core profile, authentication, privacy or security work.

# 12. SOMALI AND ENGLISH LOCALIZATION

Somali and English are first-class application languages.

Support language selection during onboarding and in settings.

Translate the complete interface, including:

- Navigation.
- Forms.
- Labels.
- Buttons.
- Validation messages.
- Notifications.
- Errors.
- Settings.
- Profile controls.
- Search.
- About page.
- Privacy and safety information.
- Mini-game content.

Use centralized translation resources.

Suggested structure:

```text
locales/
  en/
    common.json
    auth.json
    profile.json
    discovery.json
    settings.json
    challenge.json
  so/
    common.json
    auth.json
    profile.json
    discovery.json
    settings.json
    challenge.json
```

Never hardcode interface text throughout components when it should be localized.

Test both languages.

Ensure Somali text displays correctly on Android.

Use appropriate date and number formatting.

# 13. FIREBASE DATABASE DESIGN

Use Cloud Firestore with clear separation between public and private information.

Suggested collections:

```text
users/
usernames/
reports/
blocks/
```

Suggested user structure:

```ts
{
  uid: string;

  username: string;

  fullName: string;

  profileImageUrl?: string;

  coverImageUrl?: string;

  headline?: {
    en?: string;
    so?: string;
  };

  bio?: {
    en?: string;
    so?: string;
  };

  profession?: string;

  skills?: string[];

  experience?: [];

  education?: [];

  portfolio?: [];

  location?: {
    country?: string;
    city?: string;
  };

  privacy: {
    isPublic: boolean;
  };

  preferredLanguage: "en" | "so";

  createdAt: Timestamp;

  updatedAt: Timestamp;
}
```

This is an initial design. Validate the final schema before implementation.

Separate private account information from public profile information.

Do not expose email addresses, private settings or sensitive account information through public profile queries.

# 14. SECURITY AND PRIVACY

Security is mandatory.

Implement:

- Secure Firestore rules.
- Secure Storage rules.
- Authentication checks.
- Ownership validation.
- Server-side validation where required.
- Username reservation protection.
- File type and size validation.
- Privacy enforcement.
- Report and block functionality.
- Safe account deletion.
- Appropriate error handling.

Never deploy unrestricted Firestore or Storage rules.

Never use rules equivalent to allowing every user to read and write all data.

Do not place Firebase service-account credentials in the application.

Do not commit `.env` files containing secrets.

Use `.env.example` for documenting required configuration.

Do not expose private profiles through direct document access, search or storage URLs.

Review all security rules before production.

# 15. CONTENT MODERATION AND USER SAFETY

Implement the foundations for:

- Reporting profiles.
- Blocking users.
- Hiding blocked users from discovery.
- Recording report reasons.
- A moderation workflow.
- Appropriate privacy information.
- Terms of service.
- Support contact information.

Do not claim that automated moderation exists unless it has actually been implemented and tested.

# 16. IMAGE UPLOADS

Use Expo Image Picker and Expo Image Manipulator.

Implement:

- Image selection.
- Preview.
- Appropriate image cropping.
- Image optimization.
- Upload progress.
- Upload failure handling.
- Secure Storage paths.
- Image replacement.
- Removal of obsolete files when appropriate.

Validate file type and size.

Never allow a user to overwrite another user's files.

Preserve the original photographs supplied by the project owner.

# 17. TESTING AND QUALITY ASSURANCE

Testing is part of development, not an optional final step.

Test:

## Authentication
- Registration.
- Login.
- Logout.
- Password reset.
- Invalid credentials.
- Session persistence.

## Profiles
- Profile creation.
- Profile editing.
- Username uniqueness.
- Profile images.
- Bilingual biography.
- Public profiles.
- Private profiles.

## Discovery
- Search.
- Empty results.
- Pagination.
- Private profile restrictions.

## Skill Challenge
- Category selection.
- Question progression.
- Answer validation.
- Scoring.
- Results.
- Somali and English localization.
- Restart functionality.

## Security
- Firestore rules.
- Storage rules.
- Unauthorized access.
- Private information protection.
- Account deletion.

## General quality
- TypeScript checks.
- Unit tests.
- Component tests.
- Navigation tests.
- Network failure handling.
- Android device testing.

Report only tests that were actually executed.

Clearly distinguish between:

- Implemented.
- Tested successfully.
- Tested with failures.
- Not tested.
- Blocked by missing configuration.

Never claim that the application is production-ready simply because it builds successfully.

# 18. ANDROID CONFIGURATION

Application name:

**CUNJUQ**

Package:

```text
com.cunjuq.app
```

Version:

```text
1.0.0
```

Configure:

- Android application identifier.
- Application icon.
- Adaptive icon.
- Splash screen.
- App display name.
- Portrait orientation initially.
- Deep linking.
- Appropriate permissions.
- EAS configuration.

Avoid requesting unnecessary Android permissions.

Prepare development, preview and production build profiles.

The production build should use an Android App Bundle (AAB).

# 19. ENVIRONMENT CONFIGURATION

Create `.env.example`:

```env
EXPO_PUBLIC_FIREBASE_API_KEY=
EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN=
EXPO_PUBLIC_FIREBASE_PROJECT_ID=
EXPO_PUBLIC_FIREBASE_STORAGE_BUCKET=
EXPO_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=
EXPO_PUBLIC_FIREBASE_APP_ID=
```

Never invent Firebase project credentials.

If configuration is missing, document exactly what the owner must provide.

Do not commit real secrets.

# 20. GITHUB CODESPACES WORKFLOW

Development will take place in GitHub Codespaces.

The agent must:

1. Inspect the repository.
2. Read `README.md`.
3. Read `AGENTS.md`.
4. Inspect the three uploaded photographs.
5. Inspect the existing project structure.
6. Check Node.js and package-manager requirements.
7. Check Expo compatibility.
8. Identify missing configuration.
9. Prepare an initial technical inspection report.
10. Propose a development plan before major implementation.

Create or update the Codespaces development configuration only after repository inspection.

Do not assume a native Android emulator is available inside Codespaces.

Use Expo Go or an appropriate development build on a physical Android device where necessary.

# 21. DEVELOPMENT PHASES

Follow these ten phases in order.

## Phase 1 — Repository Inspection
Inspect the repository, uploaded images, dependencies, existing files and configuration.

Deliver an inspection report.

## Phase 2 — Brand and UI
Establish the design system, branding, navigation and main application screens.

## Phase 3 — Authentication
Implement secure registration, login, logout, password reset and session handling.

## Phase 4 — Profile System
Implement complete personal and professional profiles, images, bilingual content and privacy settings.

## Phase 5 — Discovery
Implement public profile discovery and search.

## Phase 6 — Security
Implement and verify Firestore rules, Storage rules, privacy, reports, blocks and account deletion.

## Phase 7 — Skill Challenge and Testing
Implement the CUNJUQ Skill Challenge and perform the required testing across the application.

The game must not take priority over unresolved critical security or profile defects.

## Phase 8 — Android Build
Configure and test Android development and preview builds.

## Phase 9 — Google Play Preparation
Prepare store materials, application information, screenshots, privacy information and production build configuration.

## Phase 10 — Final Review
Perform a full application review, resolve outstanding defects and produce a final delivery report.

Do not skip phases.

Do not mark a phase complete without evidence.

# 22. GOOGLE PLAY REQUIREMENTS

Prepare the application for Google Play.

Required preparation includes:

- Android App Bundle.
- Application icon.
- Feature graphic.
- Screenshots.
- Short description.
- Full description.
- Privacy policy URL.
- Terms of service.
- Support contact.
- Data Safety information.
- Content rating information.
- Account deletion information.
- Required testing and review.

Do not submit or publish the application without explicit owner approval.

Do not invent a domain, privacy-policy URL or support email.

# 23. DEVELOPMENT RULES

Follow these rules throughout the project:

1. Do not replace existing project files without inspecting them.
2. Do not remove working functionality unnecessarily.
3. Do not introduce fake buttons or nonfunctional screens.
4. Do not hardcode sensitive credentials.
5. Do not ignore TypeScript errors.
6. Do not hide test failures.
7. Do not claim unexecuted tests passed.
8. Do not silently change the database schema.
9. Do not expose private user information.
10. Do not use unrelated stock images in place of the owner's photographs.
11. Do not publish or deploy without approval.
12. Do not make large unrelated changes in one operation.
13. Keep code reusable, maintainable and documented.
14. Explain important changes.
15. Keep the README and technical documentation updated.

# 24. GIT AND CHANGE MANAGEMENT

Use small, focused and reviewable changes.

Before major modifications:

- Inspect the relevant files.
- Explain the intended change.
- Identify affected components.
- Identify potential risks.

After modifications:

- Run relevant checks.
- Review the changed files.
- Report the results.
- Keep changes organized into logical commits.

Never force-push or overwrite the owner's work.

Do not delete branches, repository history or production data without explicit permission.

# 25. OWNER APPROVAL REQUIRED

Explicit approval is required before:

- Publishing the application.
- Submitting an application to Google Play.
- Changing production Firebase configuration.
- Deleting production data.
- Purchasing or configuring a domain.
- Making significant changes to the approved product identity.
- Introducing paid services or subscriptions.
- Introducing public leaderboards or competitive game features.
- Making irreversible changes to user accounts or data.

You may prepare the required work, but do not perform these actions without authorization.

# 26. REQUIRED REPORTING FORMAT

At the end of each development phase, provide:

## Phase
Name and number.

## Work completed
List the actual implementation.

## Files created
List new files.

## Files modified
List modified files.

## Tests executed
List exact commands and results.

## Outstanding issues
List defects, missing configuration and unresolved decisions.

## Security considerations
Explain relevant security work and remaining risks.

## Next phase
Identify the next approved phase.

## Owner action required
List only decisions or information that genuinely require the owner's input.

# 27. FINAL PRODUCT STANDARD

CUNJUQ must become a complete, polished and dependable digital identity platform.

The final application should allow people to:

- Present their identity.
- Tell their story.
- Showcase their skills.
- Present their professional experience.
- Share their work.
- Discover other people.
- Control their privacy.
- Communicate in Somali or English.
- Enjoy a small professional skill challenge.

The brand must remain meaningful and authentic to the story that inspired it, while welcoming people from different professions and backgrounds.

**Build CUNJUQ with professionalism, security, cultural respect, technical discipline and attention to detail.**

**Your Identity. Your Story. Your Portfolio.**