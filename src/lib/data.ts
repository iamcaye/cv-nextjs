export interface ProjectMetric {
    value: string
    label: string
}

export interface Project {
    /** URL segment of the case study at /projects/<slug>; its text lives in content/projects/<slug>.mdx */
    slug: string
    name: string
    /** Shown in the case study header, e.g. "2026 — Present" */
    period: string
    description: string
    image?: string
    tags: string[]
    metrics?: ProjectMetric[]
    highlights: string[]
    links: {
        demo?: string
        github?: string
    }
}

/** A product or client engagement inside one job. */
export interface ExperienceProject {
    name: string
    /** One line of context: what it is and who uses it */
    context: string
    bullets: string[]
}

export interface ExperienceEntry {
    role: string
    company: string
    companyUrl: string
    period: string
    description: string
    projects: ExperienceProject[]
    tags: string[]
}

export interface SkillGroup {
    label: string
    items: string[]
    primary: boolean
}

export const projects: Project[] = [
    {
        slug: 'puntoenv',
        name: 'puntoenv',
        period: 'Oct 2026 — Present',
        description:
            'A CLI-first workspace for managing application secrets and environments, injecting them at run time instead of writing .env files.',
        image: '/puntoenv-hero.png',
        tags: ['Rust', 'Go', 'TypeScript', 'TanStack Start', 'PostgreSQL', 'AWS KMS'],
        metrics: [
            { value: '4', label: 'layers of tenant isolation' },
            { value: '450+', label: 'automated tests' },
            { value: '6', label: 'architecture decisions' },
        ],
        highlights: [
            'Envelope encryption: root key → workspace key → per-write AES-256-GCM key',
            'Tenant isolation enforced in schema, queries and crypto, guarded by merge-blocking tests',
            'Rust CLI with device-flow login that injects secrets and forwards signals to the child process',
            'CI with race-detected tests, migration rollback checks, dependency audits and secret scanning',
        ],
        links: {
            demo: 'https://puntoenv.com?utm_source=cv&utm_medium=portfolio&utm_campaign=projects',
        },
    },
    {
        slug: 'kreate',
        name: 'Kreate',
        period: 'Nov 2025 — Present',
        description:
            'A platform that helps junior developers gain real-world experience by completing structured software projects.',
        image: '/kreate.webp',
        tags: ['Next.js', 'TypeScript', 'tRPC', 'PostgreSQL', 'Drizzle', 'Redis', 'Clerk'],
        metrics: [
            { value: '15', label: 'curriculum rules checked before publishing' },
            { value: '5', label: 'eval cases for the AI generator' },
            { value: '500+', label: 'automated tests' },
        ],
        highlights: [
            'Guided projects with phases and tasks that unlock through prerequisites',
            'Public submissions and profiles, with S3 presigned uploads and Redis rate limiting',
            'AI-assisted project authoring checked against a curriculum rubric and evals',
            'Role-based admin area for authoring and publishing projects',
        ],
        links: {
            demo: 'https://kreate.es?utm_source=cv&utm_medium=portfolio&utm_campaign=projects',
        },
    },
    {
        slug: 'run',
        name: 'Run',
        period: 'Oct 2026 — Present',
        description:
            'A mobile-first training tracker that builds an adaptive plan towards a race goal and syncs workouts from Apple Watch and Garmin.',
        image: '/run.png',
        tags: ['Next.js', 'TypeScript', 'PostgreSQL', 'Drizzle', 'Better Auth'],
        metrics: [
            { value: '600+', label: 'unit, property and E2E tests' },
            { value: '12', label: 'planning rules checked on random plans' },
            { value: '2', label: 'sync sources: Apple Watch, Garmin' },
        ],
        highlights: [
            'Deterministic plan generator: base → build → race-specific → taper',
            'Weekly adaptation from training load (ACWR), compliance and inactivity, explained in plain English',
            'Idempotent Apple Watch and Garmin sync with heart-rate zones, splits and route maps',
            'Per-user data access enforced by lint rules; other users\' rows return 404, not 403',
        ],
        links: {
            demo: 'https://run.caye.tv?utm_source=cv&utm_medium=portfolio&utm_campaign=projects',
        },
    },
]

export const experience: ExperienceEntry[] = [
    {
        role: 'Software Developer',
        company: 'Grupo Topdigital',
        companyUrl: 'https://grupotopdigital.es/',
        period: '2022 — Present',
        description:
            'Building business-critical platforms across backend, frontend and infrastructure, turning operational problems into maintainable technical solutions.',
        projects: [
            {
                name: 'RetailX',
                context: 'Sales platform used by Vodafone Spain',
                bullets: [
                    'Develop new features and troubleshoot production issues across the platform',
                    'Led a guided alliance configurator for partner sales teams, simplifying telecom sales for users without specialist training and reducing lead drop-off',
                    'Worked directly with Vodafone stakeholders to turn operational pain points into requirements and validate the final sales flow',
                ],
            },
            {
                name: 'Kit Digital platform',
                context: 'Application and operations platform for a public digitalisation grant programme',
                bullets: [
                    'Built customer forms and progress tracking, plus an internal platform for status management, document review and signature coordination',
                    'Automated file submissions to Red.es with a Python and Selenium browser robot, replacing repetitive manual uploads',
                ],
            },
            {
                name: 'Retail operations & stock management',
                context: 'ERP/CRM-style platform for a global consumer electronics client',
                bullets: [
                    'Contributed to centralising documentation and inventory by customer and warehouse',
                    'Helped key account managers spot shortages and surpluses, locate available stock across warehouses, and improved workflow traceability and auditability',
                ],
            },
        ],
        tags: [
            'Angular',
            'TypeScript',
            'Node.js',
            'Express',
            '.NET',
            'MariaDB',
            'Redis',
            'Python',
            'Selenium',
            'Docker',
            'Linux',
        ],
    },
]

export const skillGroups: SkillGroup[] = [
    {
        label: 'Core',
        items: ['TypeScript', 'Node.js', 'Express', 'Angular', 'Next.js'],
        primary: true,
    },
    {
        label: 'Backend & Data',
        items: ['REST APIs', 'PostgreSQL', 'MariaDB', 'Redis', 'tRPC', 'Drizzle'],
        primary: true,
    },
    {
        label: 'Infrastructure',
        items: ['Docker', 'Linux', 'CI/CD', 'Traefik', 'Kubernetes'],
        primary: false,
    },
    {
        label: 'Additional Experience',
        items: ['.NET', 'Python', 'Go', 'Rust', 'Embedded Systems'],
        primary: false,
    },
]
