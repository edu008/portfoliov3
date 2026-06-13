// All copy + data lives here so components stay dumb.
// Content is grounded in real (public + private) GitHub work; project names are
// NDA-safe renames of client/product repos, and metrics are intentionally
// architecture-focused rather than unverified numbers.

export const NAME = 'Eduan Roci'
export const ROLE = 'AI Engineer · Atos Switzerland'
export const EMAIL = 'info.eduanroci@gmail.com'

export const TAGLINES = [
  'Computer Vision',
  'LLM Applications',
  'Geospatial AI',
  'Intelligent Automation',
  'Applied AI',
]

export const HERO_TEXT =
  'I design and ship applied AI from Bern, Switzerland. Everything from object detection on massive architectural plans to LLM-powered tools that make everyday work measurably faster.'

export interface Social {
  label: string
  url: string
  icon: 'Github' | 'Linkedin' | 'Twitter' | 'Instagram'
}

export const SOCIALS: Social[] = [
  { label: 'GitHub', url: 'https://github.com/edu008/', icon: 'Github' },
  { label: 'LinkedIn', url: 'https://www.linkedin.com/in/eduan-roci-741b27211/', icon: 'Linkedin' },
  { label: 'X', url: 'https://www.twitter.com/eduuaan', icon: 'Twitter' },
  { label: 'Instagram', url: 'https://www.instagram.com/Eduanroci/', icon: 'Instagram' },
]

// ----------------------------------------------------------------
// About
// ----------------------------------------------------------------
export const ABOUT_HEADING = 'Based in Bern, building with AI'

export const ABOUT_BIO: string[] = [
  'I’m an engineer from Bern with a deep bias for Python, computer vision and automation. I like work where a model has to earn its place by doing something genuinely useful.',
  'I grew into applied AI the long way, from IT support and self-taught tooling into shipping production systems at Atos: detection pipelines on architectural plans, document-AI automation, and geospatial analysis.',
  'I’m drawn to problems where machine learning meets real operational value, and to teams that actually ship. If it doesn’t run in production, it’s just a demo.',
]

export interface Fact {
  icon: string
  label: string
}

export const FACTS: Fact[] = [
  { icon: 'MapPin', label: 'Bern, Switzerland' },
  { icon: 'Briefcase', label: 'AI Engineer @ Atos' },
  { icon: 'GraduationCap', label: 'BSc Digital Business and AI' },
  { icon: 'Globe', label: 'German · English · French · Albanian' },
  { icon: 'Flag', label: 'Swiss nationality' },
  { icon: 'Users', label: 'Mensa (High IQ Society) · Swiss Albanian Network' },
]

export interface Hobby {
  icon: string
  label: string
}

export const HOBBIES: Hobby[] = [
  { icon: 'Dumbbell', label: 'Gym' },
  { icon: 'Gamepad2', label: 'Gaming' },
  { icon: 'Mountain', label: 'Hiking' },
  { icon: 'Code2', label: 'Programming' },
]

// ----------------------------------------------------------------
// Skills — spec list kept + real, code-evidenced strengths added.
// `confidence` is a hand-set proficiency score (AI/CV core highest),
// framed as model confidence rather than a generic dot rating.
// `skillicon` = slug for https://skillicons.dev/icons?i=<slug>;
// otherwise `lucide` names a lucide-react icon.
// ----------------------------------------------------------------
export interface Skill {
  name: string
  confidence: number
  skillicon?: string
  lucide?: string
}

export interface SkillCategory {
  id: string
  label: string
  skills: Skill[]
}

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'ai',
    label: 'AI & Machine Learning',
    skills: [
      { name: 'Python', confidence: 0.98, skillicon: 'py' },
      { name: 'Computer Vision', confidence: 0.96, lucide: 'ScanEye' },
      { name: 'YOLO / Object Detection', confidence: 0.95, lucide: 'ScanSearch' },
      { name: 'SAHI Tiling', confidence: 0.92, lucide: 'LayoutGrid' },
      { name: 'LLMs & Prompt Engineering', confidence: 0.96, lucide: 'BrainCircuit' },
      { name: 'Vertex AI / Gemini', confidence: 0.94, lucide: 'Sparkles' },
      { name: 'GPT-4 Vision', confidence: 0.9, lucide: 'Eye' },
      { name: 'Google Document AI', confidence: 0.91, lucide: 'ScanText' },
      { name: 'Model Training & Eval', confidence: 0.88, lucide: 'Target' },
      { name: 'Roboflow', confidence: 0.85, lucide: 'Boxes' },
      { name: 'Azure AI / Copilot Studio', confidence: 0.83, lucide: 'Bot' },
      { name: 'MCP', confidence: 0.81, lucide: 'Cable' },
    ],
  },
  {
    id: 'lang',
    label: 'Languages & Frameworks',
    skills: [
      { name: 'Python', confidence: 0.98, skillicon: 'py' },
      { name: 'TypeScript', confidence: 0.95, skillicon: 'ts' },
      { name: 'React', confidence: 0.95, skillicon: 'react' },
      { name: 'JavaScript', confidence: 0.92, skillicon: 'js' },
      { name: 'Node.js', confidence: 0.88, skillicon: 'nodejs' },
      { name: 'FastAPI', confidence: 0.92, skillicon: 'fastapi' },
      { name: 'Flask', confidence: 0.88, skillicon: 'flask' },
      { name: 'Tailwind CSS', confidence: 0.93, skillicon: 'tailwind' },
      { name: 'HTML', confidence: 0.96, skillicon: 'html' },
      { name: 'CSS', confidence: 0.94, skillicon: 'css' },
      { name: 'Angular', confidence: 0.78, skillicon: 'angular' },
      { name: 'R', confidence: 0.74, skillicon: 'r' },
    ],
  },
  {
    id: 'cloud',
    label: 'Cloud & Tools',
    skills: [
      { name: 'Google Cloud', confidence: 0.92, skillicon: 'gcp' },
      { name: 'Supabase', confidence: 0.93, skillicon: 'supabase' },
      { name: 'Docker', confidence: 0.9, skillicon: 'docker' },
      { name: 'AWS', confidence: 0.83, skillicon: 'aws' },
      { name: 'Azure', confidence: 0.82, skillicon: 'azure' },
      { name: 'RunPod (GPU)', confidence: 0.85, lucide: 'Cpu' },
      { name: 'Celery / Redis', confidence: 0.86, skillicon: 'redis' },
      { name: 'n8n', confidence: 0.82, lucide: 'Workflow' },
      { name: 'Mapbox', confidence: 0.87, lucide: 'Map' },
      { name: 'GitHub', confidence: 0.96, skillicon: 'github' },
      { name: 'Selenium', confidence: 0.8, skillicon: 'selenium' },
      { name: 'VS Code', confidence: 0.95, skillicon: 'vscode' },
      { name: 'Figma', confidence: 0.79, skillicon: 'figma' },
      { name: 'VMware vSphere', confidence: 0.75, lucide: 'Server' },
      { name: 'Cisco', confidence: 0.73, lucide: 'Network' },
    ],
  },
  {
    id: 'data',
    label: 'Data',
    skills: [
      { name: 'SQL', confidence: 0.93, lucide: 'Database' },
      { name: 'PostgreSQL', confidence: 0.92, skillicon: 'postgres' },
      { name: 'Document AI / OCR', confidence: 0.9, lucide: 'ScanText' },
      { name: 'Geospatial (Landsat/Sentinel)', confidence: 0.88, lucide: 'Satellite' },
      { name: 'Data Engineering', confidence: 0.87, lucide: 'Database' },
      { name: 'Data Visualization', confidence: 0.86, lucide: 'BarChart3' },
      { name: 'Firebase', confidence: 0.83, skillicon: 'firebase' },
      { name: 'MySQL / MariaDB', confidence: 0.8, skillicon: 'mysql' },
      { name: 'MongoDB', confidence: 0.78, skillicon: 'mongodb' },
    ],
  },
]

// ----------------------------------------------------------------
// Projects — all 5 real projects, renamed NDA-safe. Metrics softened
// to architecture/pipeline language. Public repos link out; private
// and concept cards do not. `size` drives the bento layout.
// ----------------------------------------------------------------
export interface Project {
  id: string
  tag: string
  title: string
  description: string
  chips: string[]
  confidence: number
  href?: string
  concept?: boolean
  size: 'feature' | 'wide' | 'standard'
}

export const PROJECTS: Project[] = [
  {
    id: 'plansight',
    tag: 'computer_vision',
    title: 'PlanSight',
    description:
      'A YOLO + SAHI adaptive-tiling pipeline that detects doors and openings on ultra-high-resolution architectural floor plans, paired with an LLM vision pass for plan understanding and a database-backed specification lookup. Inference runs on serverless GPU.',
    chips: ['Python', 'YOLO', 'SAHI', 'Vertex AI', 'Flask', 'Supabase'],
    confidence: 0.97,
    size: 'feature',
  },
  {
    id: 'ledgerlens',
    tag: 'document_ai',
    title: 'LedgerLens',
    description:
      'Full-stack invoice & receipt automation: Document-AI OCR, structured field extraction, a human review UI, and one-click sync to accounting software, all on an async task pipeline that removes the bulk of manual data entry.',
    chips: ['Python', 'FastAPI', 'React', 'Document AI', 'Celery', 'Redis'],
    confidence: 0.95,
    size: 'standard',
  },
  {
    id: 'heatquest',
    tag: 'geospatial_ai',
    title: 'HeatQuest',
    description:
      'An urban heat-island platform that fuses satellite imagery (Landsat 8/9, Sentinel-2) with multi-LLM hotspot analysis and a gamified action layer. Parent/child cell caching cuts repeat API calls dramatically.',
    chips: ['Python', 'FastAPI', 'React', 'Mapbox', 'Vertex AI'],
    confidence: 0.94,
    href: 'https://github.com/edu008/HeatQuest',
    size: 'wide',
  },
  {
    id: 'roadeye',
    tag: 'edge_vision',
    title: 'RoadEye',
    description:
      'Real-time road-hazard detection from a vehicle-mounted camera (YOLOv12 + OpenCV), GPS-tagging each detection and exporting them to an interactive map for municipal maintenance planning.',
    chips: ['Python', 'YOLOv12', 'Flask', 'OpenCV'],
    confidence: 0.92,
    href: 'https://github.com/edu008/Pothole-Computer-Vision-Project',
    size: 'standard',
  },
  {
    id: 'voicereach',
    tag: 'voice_ai',
    title: 'VoiceReach',
    description:
      'A concept for batched outbound AI voice calls that place many simultaneous calls, ask a short scripted question, and collect structured yes/no answers for scheduling at scale.',
    chips: ['LLM', 'Speech', 'Automation'],
    confidence: 0.9,
    concept: true,
    size: 'standard',
  },
]

// Single-page section ids, in order.
export const SECTIONS = ['hero', 'about', 'skills', 'projects', 'contact'] as const
export type SectionId = (typeof SECTIONS)[number]
