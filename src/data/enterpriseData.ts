import { Program, Testimonial, CaseStudy, FaqItem } from '../types';

export const ENTERPRISE_PROGRAMS: Program[] = [
  {
    id: 'genai-architecture',
    title: 'Generative AI & Enterprise LLM Architecture',
    category: 'genai',
    badge: 'Most Requested',
    duration: '8 Weeks (Live Virtual)',
    format: 'Cohort-based + Custom Lab',
    level: 'Advanced',
    targetAudience: 'Software Engineers, Architects, Technical Leads',
    description: 'Master building production-grade RAG pipelines, fine-tuning open-source LLMs, AI agents, and deploying enterprise-secure AI microservices.',
    outcomes: [
      'Deploy production Multi-Agent Systems & LangChain/LlamaIndex RAG workflows',
      'Implement Vector DB indexing, semantic search & hybrid retrieval',
      'Fine-tune Llama 3 & Claude models on proprietary enterprise data safely',
      'Establish LLM evaluation, guardrails, and latency monitoring'
    ],
    modules: [
      'Module 1: Foundations of Transformers & Generative Architectures',
      'Module 2: Advanced RAG, Embeddings & Vector Stores (Pinecone, Qdrant)',
      'Module 3: Autonomous AI Agents & Function Calling Systems',
      'Module 4: Enterprise Fine-Tuning (LoRA, PEFT) & Quantization',
      'Module 5: Security, Guardrails (NeMo) & LLMOps Pipeline Deployment'
    ],
    skills: ['LangChain', 'LlamaIndex', 'PyTorch', 'Vector Databases', 'Prompt Engineering', 'LLMOps'],
    popular: true,
  },
  {
    id: 'ai-executive-leadership',
    title: 'Enterprise AI Strategy for Executives & Leaders',
    category: 'leadership',
    badge: 'Executive Level',
    duration: '4 Weeks (Weekend Hybrid)',
    format: 'Executive Masterclass',
    level: 'Executive',
    targetAudience: 'CTOs, CIOs, VPs of Engineering, Product Heads, L&D Directors',
    description: 'A strategic blueprint for business leaders to identify high-ROI AI use cases, assess risk & governance, and drive organizational AI adoption.',
    outcomes: [
      'Evaluate build vs. buy AI infrastructure investments with clear ROI metrics',
      'Formulate enterprise AI governance frameworks & risk mitigation standards',
      'Design AI-first operational workflows and team organizational structures',
      'Lead cross-functional digital transformation initiatives'
    ],
    modules: [
      'Module 1: Mapping AI Capability to Business Value & Competitive Advantage',
      'Module 2: AI ROI Calculation, Budgeting & Infrastructure Stack Selection',
      'Module 3: Ethics, Compliance, Data Privacy & Regulatory Frameworks',
      'Module 4: Leading Organizational Change & Cultivating an AI-Native Culture'
    ],
    skills: ['AI Strategy', 'ROI Modeling', 'Governance', 'Digital Transformation', 'Change Management'],
    popular: true,
  },
  {
    id: 'fullstack-data-engineering',
    title: 'Enterprise Data Engineering & Modern Data Stack',
    category: 'data',
    badge: 'Industry Standard',
    duration: '10 Weeks (Flexible Live)',
    format: 'Hands-on Sandbox',
    level: 'Intermediate to Advanced',
    targetAudience: 'Data Analysts, Software Engineers, ETL Developers',
    description: 'Transition legacy data pipelines into cloud-native scalable data platforms using Snowflake, Databricks, dbt, Apache Airflow, and PySpark.',
    outcomes: [
      'Build real-time streaming & batch data pipelines at enterprise scale',
      'Implement modern data lakehouse architectures with Databricks & Delta Lake',
      'Automate data transformation with dbt, CI/CD, and data quality testing',
      'Optimize cloud data warehouse costs by up to 40%'
    ],
    modules: [
      'Module 1: Modern Data Stack Overview & Distributed Computing Principles',
      'Module 2: Cloud Lakehouses with Snowflake, BigQuery & Databricks',
      'Module 3: Data Orchestration with Airflow & Transformation with dbt',
      'Module 4: Real-time Streaming Architecture with Kafka & Spark',
      'Module 5: Data Governance, Lineage & Quality Assurance'
    ],
    skills: ['PySpark', 'Snowflake', 'Databricks', 'dbt', 'Airflow', 'Kafka'],
  },
  {
    id: 'ai-product-management',
    title: 'AI Product Management & Agentic UX Design',
    category: 'leadership',
    badge: 'New & Trending',
    duration: '6 Weeks (Live Virtual)',
    format: 'Live Capstone Projects',
    level: 'Intermediate',
    targetAudience: 'Product Managers, UX Designers, Business Analysts',
    description: 'Learn how to define AI product specifications, manage model uncertainty, design agentic user interfaces, and run user-centric AI experiments.',
    outcomes: [
      'Craft AI product PRDs with probabilistic behavior specifications',
      'Design intuitive UX for conversational and autonomous AI workflows',
      'Establish model evaluation metrics (precision, recall, accuracy vs business metrics)',
      'Manage cross-functional AI product engineering teams efficiently'
    ],
    modules: [
      'Module 1: AI Product Lifecycle & Problem-Solution Fit Analysis',
      'Module 2: Agentic Workflow Design & Conversational Interface Patterns',
      'Module 3: Data Collection Strategy, Annotation & Model Evaluation',
      'Module 4: Monetization, Pricing Models & Go-To-Market for AI Features'
    ],
    skills: ['AI Product PRDs', 'Agentic UX', 'Model Evaluation', 'A/B Testing', 'Feature Prioritization'],
  },
  {
    id: 'cloud-devops-security',
    title: 'Cloud Security & MLOps Infrastructure',
    category: 'cloud',
    badge: 'Technical Track',
    duration: '8 Weeks',
    format: 'Virtual Cloud Labs',
    level: 'Advanced',
    targetAudience: 'DevOps Engineers, Cloud Architects, Security Professionals',
    description: 'Build enterprise-grade cloud automation, Kubernetes clusters, zero-trust security postures, and automated CI/CD pipelines for ML models.',
    outcomes: [
      'Deploy auto-scaling Kubernetes clusters configured for GPU acceleration',
      'Enforce Zero Trust access, IAM policies, and secret management',
      'Automate end-to-end MLOps pipelines using Kubeflow & MLflow',
      'Maintain SOC2 and ISO compliance in cloud environments'
    ],
    modules: [
      'Module 1: Multi-Cloud Infrastructure as Code (Terraform & AWS/GCP)',
      'Module 2: Enterprise Kubernetes & Container Orchestration',
      'Module 3: MLOps Pipelines & Continuous Model Deployment',
      'Module 4: Zero Trust Security & Compliance Monitoring'
    ],
    skills: ['Kubernetes', 'Terraform', 'MLflow', 'AWS/GCP', 'Zero Trust', 'Docker'],
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 'test-1',
    author: 'Vikramaditya Mehta',
    role: 'Chief Learning Officer',
    company: 'FinServe Global',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
    content: 'Accredian Enterprise transformed our 1,200-person engineering org into an AI-first workforce. Their hands-on RAG and GenAI bootcamps reduced our external vendor costs by over $1.8M annually.',
    impactMetric: '3.5x Faster AI Delivery',
    programTaken: 'Generative AI & Enterprise LLM Architecture'
  },
  {
    id: 'test-2',
    author: 'Sarah Jenkins',
    role: 'VP of Technology & Talent',
    company: 'Apex HealthTech',
    avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150&auto=format&fit=crop&q=80',
    content: 'The custom capstone projects designed specifically for our medical data stack were a game-changer. Our team deployed three real AI diagnostic features straight from the training program.',
    impactMetric: '96% Course Completion Rate',
    programTaken: 'Enterprise Data Science & Analytics'
  },
  {
    id: 'test-3',
    author: 'Rajesh Subramanian',
    role: 'Head of Digital Transformation',
    company: 'LogiGlobal Logistics',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
    content: 'Unlike generic learning platforms where engagement drops below 20%, Accredian’s live mentor-led structure and executive dashboards kept our teams 92%+ active throughout the 8 weeks.',
    impactMetric: '92% Active Learner Engagement',
    programTaken: 'AI Executive Leadership Masterclass'
  }
];

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'case-1',
    client: 'Tier-1 Multinational Bank',
    industry: 'Banking & Financial Services',
    teamSize: '450+ Engineers',
    challenge: 'High dependency on external AI consulting firms and fragmented internal data science skillsets.',
    solution: 'Designed a custom 10-week "GenAI Financial Engineering Academy" with real anonymized banking datasets.',
    results: [
      { stat: '$2.4M', label: 'Annual Savings in Consulting Fees' },
      { stat: '14', label: 'In-House AI Models Deployed' },
      { stat: '98%', label: 'Employee Satisfaction Rating' }
    ]
  },
  {
    id: 'case-2',
    client: 'Global E-Commerce Enterprise',
    industry: 'Retail & Consumer Tech',
    teamSize: '280+ Product & Tech Lead',
    challenge: 'Slow time-to-market for AI recommendation tools due to lack of production LLMOps knowledge.',
    solution: 'Accelerated team capability with cohort-based MLOps and Agentic UX workshops with dedicated industry mentors.',
    results: [
      { stat: '40%', label: 'Faster Product Deployment Cycles' },
      { stat: '3.2x', label: 'Increase in AI Feature Velocity' },
      { stat: '100%', label: 'Role-Based Certification Rate' }
    ]
  }
];

export const FAQS: FaqItem[] = [
  {
    id: 'faq-1',
    category: 'Programs & Customization',
    question: 'How is Accredian Enterprise different from standard B2B e-learning platforms?',
    answer: 'Unlike recorded video libraries with low completion rates (~12%), Accredian provides live mentor-led cohorts, customized enterprise sandbox labs tailored to your tech stack, and dedicated L&D success managers ensuring 90%+ completion rates.'
  },
  {
    id: 'faq-2',
    category: 'Programs & Customization',
    question: 'Can we customize the curriculum to fit our company’s proprietary tools and cloud environment?',
    answer: 'Yes! Our enterprise solutions team collaborates directly with your CTO or L&D head to integrate your company’s tech stack (AWS, Azure, Databricks, Snowflake, custom APIs) and real business case studies into the capstone projects.'
  },
  {
    id: 'faq-3',
    category: 'Deployment & Cohorts',
    question: 'What is the recommended cohort size and schedule for corporate teams?',
    answer: 'We cater to cohorts ranging from 15 to 500+ employees. Schedules are customized around your business hours with weekend, weekday evening, or intensive bootcamp options to avoid work disruption.'
  },
  {
    id: 'faq-4',
    category: 'Analytics & Compliance',
    question: 'How do managers track employee progress and measure skill acquisition?',
    answer: 'Every enterprise partner receives access to the Accredian Manager Analytics Dashboard. You get real-time tracking of attendance, coding lab performance, skill matrix scores, and downloadable executive audit reports.'
  },
  {
    id: 'faq-5',
    category: 'Pricing & Procurement',
    question: 'How does pricing work for Accredian Enterprise contracts?',
    answer: 'We offer flexible enterprise licensing based on team size, customization depth, and learning track selection. Contact our enterprise sales team for a custom proposal and ROI estimate.'
  }
];

export const ENTERPRISE_STATS = [
  { value: '50,000+', label: 'Professionals Upskilled' },
  { value: '120+', label: 'Corporate Partners' },
  { value: '94%', label: 'Skills Retention Rate' },
  { value: '4.8 / 5', label: 'Learner Satisfaction Rating' },
];

export const CLIENT_LOGOS = [
  { name: 'Deloitte', logoText: 'Deloitte.' },
  { name: 'Microsoft', logoText: 'Microsoft' },
  { name: 'Amazon Web Services', logoText: 'AWS' },
  { name: 'KPMG', logoText: 'KPMG' },
  { name: 'McKinsey & Company', logoText: 'McKinsey' },
  { name: 'PwC', logoText: 'PwC' },
  { name: 'HSBC', logoText: 'HSBC' },
  { name: 'Google Cloud', logoText: 'Google Cloud' },
];
