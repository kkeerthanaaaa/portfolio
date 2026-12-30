/**
 * EDIT ME: personal details, links, experience and certifications.
 * Items wrapped in [Add: ...] render as clearly marked placeholders on the site.
 */
import resume from '../assets/Keerthana-K-Resume.pdf?url'

export const profile = {
  name: 'Keerthana K.',
  location: 'Bengaluru, India',
  role: 'AI & Machine Learning Engineer | Applied NLP | LLM & Retrieval Systems',
  email: 'helloimkeerthana@gmail.com',
  github: 'https://github.com/kkeerthanaaaa',
  linkedin: 'https://www.linkedin.com/in/keerthana-k-177890332/',
  leetcode: 'https://leetcode.com/u/2411021061431k',
  /** Replace src/assets/Keerthana-K-Resume.pdf to update the download. */
  resumeFile: resume,
  /** Optional portrait: put it in public/ and set e.g. 'me.jpg'. Empty hides it. */
  photoFile: '',
}

export const experience = [
  {
    period: 'Jul – Aug 2026',
    role: 'Industry Internship Programme',
    org: 'CoE Computer Vision, Alliance University',
    points: ['Built an offline OpenCV prototype for pothole and road-crack detection, using image preprocessing, contour-based severity scoring and report generation.'],
  },
  {
    period: 'Dec 2025 – Jan 2026',
    role: 'Sustainable AI Intern',
    org: '1M1B, IBM SkillsBuild & AICTE · Remote',
    points: [
      'Built and debugged AI models for UN Sustainable Development Goal use cases.',
      'Automated model-training workflows as part of an Agile team.',
    ],
  },
]

export const certifications = [
  { issuer: 'Oracle', name: 'Agentic AI Certified Foundations Associate' },
  { issuer: 'Oracle', name: 'OCI 2025 AI Foundations Associate' },
  { issuer: 'Google', name: 'AI Professional Certificate' },
  { issuer: 'Google', name: 'Data Analytics Certificate' },
  { issuer: 'HackerRank', name: 'Python, Gold' },
  { issuer: 'HackerRank', name: 'C++, Gold' },
  { issuer: 'NPTEL', name: 'Data Structures & Algorithms' },
  { issuer: 'NPTEL', name: 'Database Management Systems' },
  { issuer: 'NPTEL', name: 'Cryptography' },
]

export const skills = [
  { group: 'Programming', items: ['Python', 'C++', 'C', 'Java', 'SQL'] },
  { group: 'Machine Learning', items: ['PyTorch', 'Scikit-learn', 'Feature engineering', 'Classification', 'Model evaluation', 'Predictive analytics'] },
  { group: 'NLP & Transformers', items: ['Hugging Face', 'XLM-RoBERTa', 'IndicBERT', 'XLS-R', 'NER', 'Multilingual NLP', 'Speech features', 'Sentence Transformers'] },
  { group: 'LLM & Retrieval', items: ['RAG', 'LLM integration', 'Prompt templates', 'Semantic search', 'Embeddings', 'FAISS', 'pgvector'] },
  { group: 'Backend & Data', items: ['FastAPI', 'REST APIs', 'JWT', 'Tesseract', 'PostgreSQL', 'SQLAlchemy', 'Pandas', 'NumPy', 'OpenCV'] },
  { group: 'Tools', items: ['Git', 'GitHub Actions', 'Jupyter', 'DSA', 'OOP', 'DBMS', 'Operating Systems', 'Computer Networks'] },
]
