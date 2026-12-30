export const profile = {
  name: 'Suraj Kumar Jha',
  role: 'Software Engineer · Backend & Distributed Systems',
  location: 'Faridabad, Haryana, India',
  email: 'surajkumarjha747@gmail.com',
  phone: '(+91) 8595917205',
  github: 'https://github.com/Surajkumarjha07',
  linkedin: 'https://www.linkedin.com/in/suraj-kumar-jha-1946712aa/',
  x: 'https://x.com/Surajkumar_747',
  resume: '/SurajResume.pdf',
  url: 'https://portfolio-five-beta-l1lom0piv5.vercel.app', // change this if you move to another domain
}

const gh = (repo: string) => `${profile.github}/${repo}`

export type Link = { label: string; href: string }

// What the radar in the hero shows. Tag a project with the areas it proves and it is listed there.
export const areas = [
  { name: 'Distributed systems', text: 'Separate services and workers that stay correct together, even when one crashes.' },
  { name: 'Concurrency', text: 'Atomic claims and row locks, so two workers never do the same job.' },
  { name: 'Scale', text: 'Handling large volumes in batches, and protecting services under load.' },
  { name: 'Payments', text: 'Money that is not lost or credited twice, even when a step fails.' },
  { name: 'Event-driven', text: 'Services that talk through queues and events instead of waiting on each other.' },
  { name: 'Reliability', text: 'Retries, idempotency, leases and circuit breakers for when things break.' },
] as const

export type Area = (typeof areas)[number]['name']

// work done in a job rather than in a public project
export const jobHighlights: { name: string; href: string; areas: Area[] }[] = [
  { name: 'Mogi I/O pipeline', href: '#experience', areas: ['Scale', 'Event-driven'] },
]

export const slug = (name: string) => name.toLowerCase().replace(/[^a-z0-9]+/g, '-')

export type Flagship = {
  code: string
  name: string
  kind: string
  summary: string
  flow: string[]
  points: string[]
  stack: string[]
  areas: Area[]
  links: Link[]
  image?: string
}

// The best few, shown large. When a stronger project comes along, move an older one down to `projects`.
export const flagships: Flagship[] = [
  {
    code: 'M-01',
    name: 'Seokdo',
    kind: 'Open-source idempotency library for Spring Boot',
    summary:
      'Makes endpoints safe to retry. Add @Idempotent to a method and duplicate requests run it once, then replay the saved response. Published on Maven Central.',
    flow: ['Request + key', 'Hash payload', 'Atomic claim', 'Run once', 'Replay'],
    points: [
      'Keys from a request header or a SpEL expression over method arguments',
      'Rejects a reused key with a different body, and duplicates still in flight',
      'In-memory, Redis and JDBC stores, or bring your own IdempotencyStore',
      'Spring auto-configuration with batched cleanup of expired records',
    ],
    stack: ['Java 17', 'Spring Boot', 'Spring AOP', 'Redis', 'JDBC', 'GitHub Actions'],
    areas: ['Reliability', 'Concurrency'],
    links: [
      { label: 'Source', href: gh('seokdo') },
      { label: 'Maven Central', href: 'https://central.sonatype.com/artifact/io.github.surajkumarjha07/idempotency-autoconfigure' },
    ],
  },
  {
    code: 'M-02',
    name: 'Distributed Job Scheduler',
    kind: 'Fault-tolerant scheduling service',
    summary:
      'Schedules jobs over REST or gRPC and runs them across multiple workers, using PostgreSQL row locks so that two workers never claim the same job.',
    flow: ['REST / gRPC', 'PostgreSQL', 'SKIP LOCKED claim', 'Worker pool', 'HTTP / RabbitMQ'],
    points: [
      'Heartbeat leases, plus a reaper that recovers jobs from dead workers',
      'Retries with exponential backoff and jitter, then a DEAD state',
      'Pluggable job handlers using the strategy pattern',
      'Graceful shutdown hands queued jobs back to the database',
    ],
    stack: ['Java', 'Spring Boot', 'PostgreSQL', 'gRPC', 'RabbitMQ', 'JPA'],
    areas: ['Distributed systems', 'Concurrency', 'Reliability'],
    links: [{ label: 'Source', href: gh('distributed_job_scheduler') }],
  },
  {
    code: 'M-03',
    name: 'Payment Service',
    kind: 'Part of SwiftRide (M-04), rebuilt in Spring Boot',
    summary:
      'A Node.js service migrated to Spring Boot and built so that a payment is not lost or credited twice. It uses my own Seokdo library for idempotent order creation.',
    flow: ['Create order', 'Razorpay', 'Verify signature', 'Atomic settle', 'Kafka event'],
    points: [
      'Three ways to learn of a payment: client callback, webhook and reconciliation job',
      'Unsent Kafka events are stored and retried (at-least-once delivery)',
      'Strategy + factory design so new payment providers plug in',
      'Versioned schema with Flyway, tests for retries, webhooks and reconciliation',
    ],
    stack: ['Java', 'Spring Boot', 'Hibernate', 'PostgreSQL', 'Kafka', 'Razorpay', 'Flyway', 'Docker'],
    areas: ['Payments', 'Distributed systems', 'Event-driven'],
    links: [{ label: 'Source', href: gh('Payment_Service_SpringBoot') }],
  },
  {
    code: 'M-04',
    name: 'SwiftRide',
    kind: 'Ride-sharing platform on microservices',
    summary:
      'Live location tracking, ride matching and real-time status across a gateway and independent rider, captain, ride and fare services in Node.js, with payments in Spring Boot.',
    flow: ['Next.js app', 'API gateway', 'Services', 'Kafka', 'Socket.IO updates'],
    points: [
      'Bounding-box geospatial queries cut nearby-captain lookup to ~10 ms (8–10× faster)',
      'Token-bucket rate limiting at the gateway',
      'Payment service written in Spring Boot, with Hibernate (JPA) on PostgreSQL',
      'Kafka for service-to-service events, Redis for low-latency data',
      'Docker images built by CI; fixed Redis/Kafka readiness ordering and service discovery for reliable startup',
    ],
    stack: ['TypeScript', 'Node.js', 'Java', 'Spring Boot', 'Hibernate', 'Kafka', 'Redis', 'PostgreSQL', 'Prisma', 'Next.js', 'Docker'],
    areas: ['Distributed systems', 'Event-driven'],
    links: [
      { label: 'Infra & setup', href: gh('SwiftRide-infra') },
      { label: 'Gateway', href: gh('SwiftRide-gateway') },
      { label: 'Frontend', href: gh('SwiftRide-Frontend') },
      { label: 'Payments', href: gh('Payment_Service_SpringBoot') },
    ],
    image: '/swiftRide.png',
  },
]

export type Project = {
  name: string
  summary: string
  stack: string
  areas: Area[]
  links: Link[]
  image?: string
}

// Everything else worth showing: add as many as you like, the grid grows.
export const projects: Project[] = [
  {
    name: 'Notification Service',
    summary: 'Consumes jobs from RabbitMQ and sends templated email behind a circuit breaker, reporting status back to the scheduler over gRPC.',
    stack: 'Spring Boot · RabbitMQ · gRPC · Circuit breaker',
    areas: ['Reliability', 'Event-driven'],
    links: [{ label: 'Source', href: gh('notification_service') }],
  },
  {
    name: 'NexDesk',
    summary: 'Real-time collaborative whiteboard: shapes, sticky notes, images and in-room chat, synced live between everyone in a room.',
    stack: 'Next.js · Express · MongoDB · Socket.IO',
    areas: [],
    links: [
      { label: 'Live', href: 'https://nexdesk.onrender.com/' },
      { label: 'Source', href: gh('NexDesk') },
    ],
    image: '/whiteboard.png',
  },
  {
    name: 'Rate Limiter Strategies',
    summary: 'Token bucket, leaky bucket, fixed window, sliding window log and counter, implemented from scratch.',
    stack: 'Java · Data structures · System design',
    areas: ['Scale'],
    links: [{ label: 'Source', href: gh('RateLimiters-Strategies') }],
  },
]

export const skills: { group: string; items: string[] }[] = [
  { group: 'Languages', items: ['Java', 'TypeScript', 'JavaScript', 'C++'] },
  { group: 'Backend', items: ['Spring Boot', 'Node.js', 'Express', 'Hibernate', 'gRPC', 'Protocol Buffers', 'REST', 'Socket.IO'] },
  { group: 'Data & messaging', items: ['PostgreSQL', 'MySQL', 'MongoDB', 'DynamoDB', 'Redis', 'Kafka', 'RabbitMQ', 'AWS SQS'] },
  { group: 'Frontend & mobile', items: ['React', 'Next.js', 'Angular', 'React Native', 'Tailwind CSS'] },
  { group: 'Tooling', items: ['Docker', 'GitHub Actions', 'Git', 'Maven'] },
]
