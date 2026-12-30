/**
 * Project content, checked against repository source code and saved evaluation
 * files (December 2026). Where a README claimed more than the code shows, the
 * code wins. Update this file when a repository changes.
 */
const gh = 'https://github.com/kkeerthanaaaa/'

export interface Featured {
  slug: string
  title: string
  kind: string
  summary: string
  stack: string[]
  contribution: string
  problem: string
  implementation: string[]
  pipeline: { label: string; detail: string }[]
  metrics?: { value: string; label: string }[]
  metricsNote?: string
  limits: string[]
  repo: string
  demo?: string
}

export const featured: Featured[] = [
  {
    slug: 'docintel',
    title: 'DocIntel',
    kind: 'AI-powered document processing',
    summary: 'Turns PDFs and scans into editable text, tables and fields, with a human review step for results that need a second look.',
    stack: ['Python', 'FastAPI', 'Tesseract OCR', 'OpenCV', 'pdfplumber', 'SQLite'],
    contribution: 'Developed the OCR pipeline for PDFs and scans with OpenCV preprocessing and Tesseract. Co-authored project with Akash T.',
    problem: 'Information locked inside scanned and native PDFs has to be re-typed before anyone can search or check it.',
    implementation: [
      'A staged FastAPI pipeline that routes native PDFs and images through extraction, post-processing and scoring.',
      'Multi-pass Tesseract OCR over OpenCV-preprocessed pages, comparing several page segmentation modes.',
      'Regex-based entity recognition for fields such as email, phone, GST, PAN and money amounts.',
      'A review workflow where a person approves, rejects or corrects extracted values, plus keyword search and a rule-based document chat.',
    ],
    pipeline: [
      { label: 'Ingest', detail: 'PDF or image upload, validated and routed' },
      { label: 'Preprocess', detail: 'OpenCV enhancement before OCR' },
      { label: 'Extract', detail: 'Tesseract OCR and pdfplumber tables' },
      { label: 'Recognise', detail: 'Regex entities and key–value pairs' },
      { label: 'Review', detail: 'Confidence score and human corrections' },
    ],
    limits: ['Search is keyword-based, not semantic.', 'Entity recognition uses patterns rather than a trained model.'],
    repo: gh + 'Intelligent-Document-Processing-',
  },
  {
    slug: 'multilingual-sentiment-emotion',
    title: 'Multilingual Regional Sentiment & Emotion Analysis',
    kind: 'Low-resource Indian language NLP',
    summary: 'A research prototype for sentiment and emotion in text and speech, centred on seven low-resource Indian languages.',
    stack: ['XLM-RoBERTa', 'PyTorch', 'Scikit-learn', 'XLS-R', 'openSMILE', 'FastAPI'],
    contribution: 'Developed the text and speech processing pipelines, including script-aware preprocessing, language identification, code-mixing handling and feature extraction.',
    problem: 'Tulu, Santali, Bodo, Dogri and similar languages have little labelled data and uneven model support.',
    implementation: [
      'Script-aware preprocessing that keeps negations, emoji and colloquial forms, with language identification and code-mixing detection.',
      'A hybrid classifier combining word and character TF-IDF with XLM-RoBERTa embeddings.',
      'Gated and early-fusion PyTorch experiments combining text embeddings with acoustic features.',
      'A FastAPI service and dashboard for text, audio and combined inference.',
    ],
    pipeline: [
      { label: 'Normalise', detail: 'Unicode-safe text and 16 kHz audio' },
      { label: 'Identify', detail: 'Language, script and code-mixing' },
      { label: 'Represent', detail: 'TF-IDF, XLM-R and acoustic features' },
      { label: 'Fuse', detail: 'Ensemble, or gated multimodal fusion' },
      { label: 'Predict', detail: 'Three sentiments and five emotions' },
    ],
    metrics: [
      { value: '87.8%', label: 'Three-class text accuracy, 1,404 held-out samples' },
      { value: '0.81', label: 'Macro F1 on the same split' },
      { value: '83.9%', label: 'Five-class emotion accuracy (macro F1 0.66)' },
    ],
    metricsNote: 'From the saved evaluation report. The data is weighted toward better-resourced languages; several target languages have very few samples, so per-language scores for them are not reliable.',
    limits: [
      'Emotion labels are partly derived from keywords.',
      'Fusion models were trained on English speech as cross-lingual transfer (64.9% three-class accuracy).',
    ],
    repo: gh + 'Multilingual-Sentiment-Analysis',
  },
  {
    slug: 'codebase-rag',
    title: 'Codebase RAG',
    kind: 'Local retrieval over source code',
    summary: 'Ask a repository where something is implemented and get answers that cite files and line ranges, with every model running locally.',
    stack: ['FastAPI', 'tree-sitter', 'FAISS', 'Sentence Transformers', 'Ollama', 'SQLite', 'Streamlit'],
    contribution: 'Sole author in the repository history: parsing, indexing, retrieval, API and interface.',
    problem: 'Understanding an unfamiliar codebase is slow, and hosted assistants are not always an option for private code.',
    implementation: [
      'Syntax-tree parsing with tree-sitter, so chunks follow functions and classes instead of arbitrary line counts.',
      'Hybrid retrieval: bge-small embeddings in FAISS plus exact identifier lookup in SQLite.',
      'A relevance floor and source-numbered prompts that require citations and allow “not found”.',
      'A dependency graph, search filters and pytest coverage for parsing, chunking and the pipeline.',
    ],
    pipeline: [
      { label: 'Load', detail: 'Zip or local folder' },
      { label: 'Parse', detail: 'tree-sitter syntax trees' },
      { label: 'Index', detail: 'FAISS vectors and SQLite metadata' },
      { label: 'Retrieve', detail: 'Semantic plus identifier search' },
      { label: 'Answer', detail: 'Local LLM with file and line citations' },
    ],
    limits: ['Answer quality depends on the local model chosen.'],
    repo: gh + 'Codebase-RAG',
  },
]

export const categories = [
  'Artificial Intelligence & Machine Learning',
  'NLP & LLM Applications',
  'Agentic AI',
  'Backend & Full-Stack Development',
  'Computer Vision',
  'Other Technical Projects',
] as const

export interface Other {
  title: string
  description: string
  stack: string[]
  category: (typeof categories)[number]
  status?: string
  repo: string
}

export const others: Other[] = [
  {
    title: 'Sell-or-Store',
    description: 'Helps farmers decide whether to sell a harvest now or store it, with price prediction and explained recommendations.',
    stack: ['Python', 'Scikit-learn', 'Pandas', 'Streamlit'],
    category: 'Artificial Intelligence & Machine Learning',
    repo: gh + 'Sell-or-Store',
  },
  {
    title: 'CineMatch',
    description: 'Explainable movie recommendations that deliberately mix in variety and lesser-known titles.',
    stack: ['FastAPI', 'Node.js', 'MongoDB', 'React', 'Scikit-learn'],
    category: 'Artificial Intelligence & Machine Learning',
    repo: gh + 'CineMatch',
  },
  {
    title: 'Road Damage Detection & Reporting',
    description: 'Classical vision pipeline that scores pothole and crack severity and ranks a repair queue.',
    stack: ['Python', 'OpenCV', 'FastAPI'],
    category: 'Computer Vision',
    status: 'Working baseline demo',
    repo: gh + 'AI-Based-Road-Pothole-Detection-and-Reporting-System',
  },
  {
    title: 'Secure Login System',
    description: 'Session authentication and isolated file access, built once by hand and once on Appwrite.',
    stack: ['Node.js', 'Express', 'PostgreSQL', 'Appwrite', 'bcrypt'],
    category: 'Backend & Full-Stack Development',
    status: 'Custom backend tested; Appwrite version not run live',
    repo: gh + 'Secure-Login-System',
  },
  {
    title: 'Dayflow HRMS',
    description: 'HR management with five-role access control, multi-stage leave approval and an audit trail.',
    stack: ['Flask', 'SQLAlchemy', 'SQLite', 'Bootstrap'],
    category: 'Backend & Full-Stack Development',
    status: 'Hackathon project',
    repo: gh + 'Odoo-Hackathon',
  },
]
