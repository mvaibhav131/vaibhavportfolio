import type { TechItem } from "./types";

/** Single registry of technologies. Skills and projects reference these ids. */
export const tech = {
  // Frontend
  html: { label: "HTML5", icon: "logos:html-5" },
  css: { label: "CSS3", icon: "logos:css-3" },
  javascript: { label: "JavaScript", icon: "logos:javascript" },
  typescript: { label: "TypeScript", icon: "logos:typescript-icon" },
  react: { label: "React", icon: "logos:react" },
  nextjs: { label: "Next.js", icon: "logos:nextjs-icon", invertOnDark: true },
  redux: { label: "Redux", icon: "logos:redux" },
  zustand: { label: "Zustand", icon: "noto:bear" },
  reactrouter: { label: "React Router", icon: "logos:react-router" },
  tailwind: { label: "Tailwind CSS", icon: "logos:tailwindcss-icon" },
  vite: { label: "Vite", icon: "logos:vitejs" },
  sass: { label: "Sass", icon: "logos:sass" },
  webpack: { label: "Webpack", icon: "logos:webpack" },
  storybook: { label: "Storybook", icon: "logos:storybook-icon" },
  reactnative: { label: "React Native", icon: "logos:react" },
  antd: { label: "Ant Design", icon: "logos:ant-design" },
  chakra: { label: "Chakra UI", icon: "simple-icons:chakraui" },
  mui: { label: "Material UI", icon: "logos:material-ui" },
  bootstrap: { label: "Bootstrap", icon: "logos:bootstrap" },
  axios: { label: "Axios", icon: "simple-icons:axios" },
  chartjs: { label: "Chart.js", icon: "simple-icons:chartdotjs" },

  // Backend & APIs
  nodejs: { label: "Node.js", icon: "logos:nodejs-icon" },
  express: { label: "Express", icon: "logos:express", invertOnDark: true },
  fastify: { label: "Fastify", icon: "logos:fastify-icon", invertOnDark: true },
  nestjs: { label: "NestJS", icon: "logos:nestjs" },
  graphql: { label: "GraphQL", icon: "logos:graphql" },
  socketio: { label: "Socket.io", icon: "logos:socket-io", invertOnDark: true },
  swagger: { label: "Swagger", icon: "logos:swagger" },
  rest: { label: "REST APIs", icon: "mdi:api" },
  hasura: { label: "Hasura", icon: "logos:hasura-icon" },

  // Testing & quality
  jest: { label: "Jest", icon: "logos:jest" },
  cypress: { label: "Cypress", icon: "logos:cypress-icon" },
  playwright: { label: "Playwright", icon: "logos:playwright" },
  cucumber: { label: "Cucumber", icon: "logos:cucumber" },
  mocha: { label: "Mocha", icon: "logos:mocha" },
  sonarqube: { label: "SonarQube", icon: "logos:sonarqube" },

  // Cloud & DevOps
  aws: { label: "AWS", icon: "logos:aws", invertOnDark: true },
  ec2: { label: "EC2", icon: "logos:aws-ec2" },
  s3: { label: "S3", icon: "logos:aws-s3" },
  lambda: { label: "Lambda", icon: "logos:aws-lambda" },
  sqs: { label: "SQS", icon: "logos:aws-sqs" },
  gcp: { label: "Google Cloud", icon: "logos:google-cloud" },
  azure: { label: "Azure", icon: "logos:microsoft-azure" },
  docker: { label: "Docker", icon: "logos:docker-icon" },
  kubernetes: { label: "Kubernetes", icon: "logos:kubernetes" },
  nginx: { label: "Nginx", icon: "logos:nginx" },
  githubactions: { label: "GitHub Actions", icon: "logos:github-actions" },
  terraform: { label: "Terraform", icon: "logos:terraform-icon" },
  bamboo: { label: "Bamboo", icon: "logos:atlassian" },
  netlify: { label: "Netlify", icon: "logos:netlify" },
  vercel: { label: "Vercel", icon: "logos:vercel-icon", invertOnDark: true },
  heroku: { label: "Heroku", icon: "logos:heroku-icon" },
  git: { label: "Git", icon: "logos:git-icon" },
  github: { label: "GitHub", icon: "logos:github-icon", invertOnDark: true },
  bitbucket: { label: "Bitbucket", icon: "logos:bitbucket" },
  npm: { label: "npm", icon: "logos:npm-icon" },
  pnpm: { label: "pnpm", icon: "logos:pnpm" },

  // Data
  mongodb: { label: "MongoDB", icon: "logos:mongodb-icon" },
  postgresql: { label: "PostgreSQL", icon: "logos:postgresql" },
  mysql: { label: "MySQL", icon: "logos:mysql-icon" },
  azuresql: { label: "Azure SQL", icon: "devicon:azuresqldatabase" },
  redis: { label: "Redis", icon: "logos:redis" },
  firebase: { label: "Firebase", icon: "logos:firebase" },
  prisma: { label: "Prisma", icon: "logos:prisma", invertOnDark: true },
  mongoose: { label: "Mongoose", icon: "simple-icons:mongoose" },
  kafka: { label: "Kafka", icon: "logos:kafka-icon", invertOnDark: true },
  rabbitmq: { label: "RabbitMQ", icon: "logos:rabbitmq-icon" },
  elasticsearch: { label: "Elasticsearch", icon: "logos:elasticsearch" },

  // Design & product
  figma: { label: "Figma", icon: "logos:figma" },
  adobexd: { label: "Adobe XD", icon: "logos:adobe-xd" },
  jira: { label: "Jira", icon: "logos:jira" },
  confluence: { label: "Confluence", icon: "logos:confluence" },
  notion: { label: "Notion", icon: "logos:notion-icon", invertOnDark: true },

  // APIs used by personal projects
  youtubeapi: { label: "YouTube API", icon: "logos:youtube-icon" },
  openweather: { label: "OpenWeather API", icon: "mdi:weather-partly-cloudy" },
  mantine: { label: "Mantine", icon: "logos:mantine" },
  reactquery: { label: "TanStack Query", icon: "simple-icons:reactquery", tone: "fg" },
  lightweightcharts: {
    label: "Lightweight Charts",
    icon: "mdi:chart-line",
    tone: "accent",
  },
  telegram: { label: "Telegram Bot", icon: "logos:telegram" },
  zod: { label: "Zod", icon: "logos:zod" },
  vitest: { label: "Vitest", icon: "logos:vitest" },
  render: { label: "Render", icon: "simple-icons:render", tone: "fg" },

  // AI & agentic engineering
  openai: { label: "OpenAI", icon: "logos:openai-icon", invertOnDark: true },
  claude: { label: "Claude", icon: "devicon:claude" },
  gemini: { label: "Gemini", icon: "logos:google-gemini" },
  openrouter: { label: "OpenRouter", icon: "simple-icons:openrouter", tone: "fg" },
  deepseek: { label: "DeepSeek", icon: "logos:deepseek-icon" },
  langchain: { label: "LangChain", icon: "logos:langchain-icon", invertOnDark: true },
  langgraph: { label: "LangGraph", icon: "simple-icons:langgraph", tone: "fg" },
  mcp: { label: "MCP", icon: "simple-icons:modelcontextprotocol", tone: "fg" },
  huggingface: { label: "Hugging Face", icon: "logos:hugging-face-icon" },
  ollama: { label: "Ollama", icon: "logos:ollama", invertOnDark: true },
  pgvector: { label: "pgvector", icon: "logos:postgresql" },
  pinecone: { label: "Pinecone", icon: "logos:pinecone-icon", invertOnDark: true },
  chroma: { label: "Chroma", icon: "logos:chroma" },
  rag: { label: "RAG", icon: "mdi:database-search-outline", tone: "accent" },
  embeddings: { label: "Embeddings", icon: "mdi:vector-polyline", tone: "accent" },
  agents: { label: "AI Agents", icon: "mdi:robot-outline", tone: "accent" },
  toolcalling: { label: "Tool Calling", icon: "mdi:tools", tone: "accent" },
  promptengineering: {
    label: "Prompt & Context Engineering",
    icon: "mdi:text-box-edit-outline",
    tone: "accent",
  },
  evals: { label: "LLM Evals", icon: "mdi:clipboard-check-outline", tone: "accent" },
  guardrails: { label: "Guardrails", icon: "mdi:shield-check-outline", tone: "accent" },

  // AI-assisted development tools
  cursor: { label: "Cursor", icon: "logos:cursor-icon", invertOnDark: true },
  copilot: { label: "GitHub Copilot", icon: "logos:github-copilot", invertOnDark: true },
  claudecode: { label: "Claude Code", icon: "mdi:console-line", tone: "accent" },

  // Architecture & leadership
  systemdesign: { label: "System Design", icon: "mdi:sitemap-outline", tone: "accent" },
  microservices: {
    label: "Microservices",
    icon: "mdi:hexagon-multiple-outline",
    tone: "accent",
  },
  eventdriven: {
    label: "Event-Driven",
    icon: "mdi:lightning-bolt-outline",
    tone: "accent",
  },
  cleanarchitecture: {
    label: "Clean Architecture",
    icon: "mdi:layers-outline",
    tone: "accent",
  },
  decisions: {
    label: "Design Docs & ADRs",
    icon: "mdi:file-document-edit-outline",
    tone: "accent",
  },
  leadership: {
    label: "Tech Leadership",
    icon: "mdi:account-star-outline",
    tone: "accent",
  },
  mentoring: { label: "Mentoring", icon: "mdi:school-outline", tone: "accent" },
  codereview: { label: "Code Reviews", icon: "mdi:eye-check-outline", tone: "accent" },
  agile: { label: "Agile / Scrum", icon: "mdi:sync", tone: "accent" },
  observability: {
    label: "Observability",
    icon: "mdi:chart-timeline-variant",
    tone: "accent",
  },
} as const satisfies Record<string, TechItem>;

export type TechId = keyof typeof tech;

export function getTech(id: string): TechItem {
  const item = (tech as Record<string, TechItem>)[id];
  return item ?? { label: id, icon: "mdi:code-tags" };
}
