-- ============================================================================
-- Seed Data for Arpit Trivedi's Portfolio
-- ============================================================================

-- ── Profile ──────────────────────────────────────────────────────────────────
INSERT INTO profile (
  full_name,
  title,
  tagline,
  bio,
  email,
  location,
  github_url,
  linkedin_url,
  twitter_url,
  website_url,
  years_of_experience,
  available_for_hire,
  meta_title,
  meta_description
) VALUES (
  'Arpit Trivedi',
  'SDE-3 / Senior Software Engineer',
  'I build scalable distributed systems',
  'Senior Software Engineer with 5+ years of experience specializing in building scalable distributed systems, microservices architectures, and high-performance backend services. Proficient in GoLang, Node.js, TypeScript, and Rust with deep expertise in event-driven architectures using Kafka, real-time systems, and cloud-native deployments on AWS and Kubernetes. Passionate about solving complex engineering challenges, optimizing system performance, and contributing to open-source projects. Experienced in blockchain development on the Solana ecosystem.',
  'arpittrivedi2425@gmail.com',
  'India',
  'https://github.com/arpittrivedi',
  'https://linkedin.com/in/arpittrivedi',
  'https://twitter.com/arpittrivedi',
  'https://arpittrivedi.dev',
  5,
  false,
  'Arpit Trivedi | Senior Software Engineer',
  'Senior Software Engineer specializing in building scalable distributed systems, microservices, and blockchain applications.'
);

-- ── Skills ───────────────────────────────────────────────────────────────────
INSERT INTO skills (name, category, proficiency, display_order, is_featured) VALUES
  ('JavaScript',    'language',   95, 1,  true),
  ('TypeScript',    'language',   90, 2,  true),
  ('GoLang',        'language',   90, 3,  true),
  ('Rust',          'language',   75, 4,  true),
  ('Node.js',       'framework',  95, 5,  true),
  ('Express.js',    'framework',  90, 6,  false),
  ('Fiber',         'framework',  85, 7,  false),
  ('Gin',           'framework',  85, 8,  false),
  ('MongoDB',       'database',   90, 9,  true),
  ('PostgreSQL',    'database',   85, 10, true),
  ('Redis',         'database',   85, 11, true),
  ('Kafka',         'devops',     85, 12, true),
  ('Kubernetes',    'devops',     80, 13, true),
  ('AWS',           'devops',     85, 14, true),
  ('Docker',        'devops',     90, 15, false),
  ('Solana',        'blockchain', 80, 16, true),
  ('Web3',          'blockchain', 75, 17, false),
  ('System Design', 'tool',       85, 18, true),
  ('Git',           'tool',       90, 19, false);

-- ── Experience ───────────────────────────────────────────────────────────────
INSERT INTO experience (company_name, company_url, role, location, start_date, end_date, description, technologies, display_order, is_visible) VALUES
(
  'HighLevel',
  'https://www.gohighlevel.com',
  'SDE-3 / Senior Software Engineer',
  'India',
  '2024-10-01',
  NULL,
  'Leading development of scalable backend services and distributed systems. Architecting high-throughput microservices handling millions of requests. Building real-time data pipelines and event-driven architectures using Kafka and Redis. Mentoring junior engineers and driving best practices across the engineering team.',
  ARRAY['GoLang', 'Node.js', 'TypeScript', 'Kafka', 'Redis', 'MongoDB', 'PostgreSQL', 'Kubernetes', 'AWS', 'Docker'],
  1,
  true
),
(
  'GoKwik',
  'https://www.gokwik.co',
  'Software Development Engineer',
  'India',
  '2021-05-01',
  '2024-10-01',
  'Built and maintained high-performance microservices processing millions of e-commerce transactions daily. Designed and implemented an Order Management System (OMS) handling 50K+ orders per day. Developed real-time campaign management platform (Kwikchat) with WhatsApp Business API integration. Created scalable alert search pipeline using Elasticsearch reducing query times by 70%. Built comprehensive dashboard analytics serving real-time metrics to 500+ merchants.',
  ARRAY['GoLang', 'Node.js', 'TypeScript', 'MongoDB', 'PostgreSQL', 'Redis', 'Kafka', 'Elasticsearch', 'AWS', 'Docker', 'Kubernetes'],
  2,
  true
),
(
  'Antino Labs',
  'https://www.antino.io',
  'Software Engineer',
  'India',
  '2020-06-01',
  '2021-05-01',
  'Developed full-stack web applications for enterprise clients. Built RESTful APIs and integrated third-party services. Collaborated with cross-functional teams to deliver projects on time. Implemented CI/CD pipelines and automated testing strategies.',
  ARRAY['JavaScript', 'Node.js', 'Express.js', 'MongoDB', 'React', 'AWS', 'Docker'],
  3,
  true
);

-- ── Projects ─────────────────────────────────────────────────────────────────
INSERT INTO projects (title, slug, description, long_description, technologies, category, metrics, is_featured, is_visible, display_order) VALUES
(
  'Alert Search Pipeline',
  'alert-search-pipeline',
  'High-performance alert search and aggregation pipeline built with Elasticsearch, processing millions of alerts in real-time.',
  'Designed and implemented a scalable alert search pipeline that processes and indexes millions of alerts from distributed microservices. The system uses Elasticsearch for full-text search with custom analyzers, Kafka for reliable event streaming, and Redis for caching frequently accessed queries. Achieved a 70% reduction in query response times and enabled merchants to search through historical alerts with sub-second latency.',
  ARRAY['GoLang', 'Elasticsearch', 'Kafka', 'Redis', 'AWS', 'Docker'],
  'Backend',
  'Reduced query times by 70%, processing millions of alerts daily',
  true,
  true,
  1
),
(
  'OMS Microservice',
  'oms-microservice',
  'Order Management System microservice handling 50K+ orders per day with event-driven architecture.',
  'Built a comprehensive Order Management System as a distributed microservice handling the complete order lifecycle for e-commerce platforms. The system processes 50K+ orders daily with guaranteed delivery using Kafka event streaming. Implemented saga pattern for distributed transactions, CQRS for optimized read/write operations, and circuit breaker patterns for resilience. The service maintains 99.9% uptime with horizontal scaling on Kubernetes.',
  ARRAY['GoLang', 'Node.js', 'MongoDB', 'Kafka', 'Redis', 'Kubernetes', 'Docker'],
  'Backend',
  '50K+ orders/day, 99.9% uptime',
  true,
  true,
  2
),
(
  'Kwikchat Campaign Platform',
  'kwikchat-campaign',
  'Real-time campaign management platform with WhatsApp Business API integration for targeted marketing.',
  'Developed a real-time campaign management platform enabling merchants to create, schedule, and manage marketing campaigns via WhatsApp Business API. The platform supports audience segmentation, template management, delivery tracking, and analytics dashboards. Built with event-driven architecture using Kafka for reliable message delivery and Redis for real-time status tracking. Handles millions of messages monthly with delivery rate optimization.',
  ARRAY['Node.js', 'TypeScript', 'MongoDB', 'Kafka', 'Redis', 'WhatsApp API', 'AWS'],
  'Full Stack',
  'Millions of messages monthly, real-time tracking',
  true,
  true,
  3
),
(
  'Dashboard Analytics',
  'dashboard-analytics',
  'Comprehensive real-time analytics dashboard serving metrics to 500+ merchants with sub-second refresh.',
  'Created a real-time analytics dashboard that aggregates and visualizes key business metrics for 500+ merchants. The system processes streaming data from multiple microservices, computes aggregations using time-series optimizations, and serves interactive dashboards with sub-second refresh rates. Built custom data pipeline with Kafka Streams for real-time aggregation and Redis for pre-computed metric caching.',
  ARRAY['TypeScript', 'Node.js', 'PostgreSQL', 'Kafka', 'Redis', 'React', 'D3.js'],
  'Full Stack',
  '500+ merchants, sub-second refresh rates',
  true,
  true,
  4
);
