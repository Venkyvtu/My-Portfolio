export const profile = {
  name: 'Banka Venkateswarlu',
  email: 'bankavenkateswarlu4@gmail.com',
  phone: '+91 93467 52894',
  github: 'https://github.com/Venkyvtu',
  linkedin: 'https://www.linkedin.com/in/venkateswarlu-banka-902835196',
}

export const education = [
  { school: 'Vel Tech University, Chennai', period: 'August 2022 — Present', degree: 'B.Tech, Computer Science Engineering', result: 'CGPA 8.3' },
  { school: 'Government Polytechnic College, Vijayawada', period: 'July 2019 — June 2022', degree: 'Diploma, Electronics and Communication Engineering', result: '83%' },
  { school: 'Holy Faith EM High School, Addanki', period: 'July 2018 — April 2019', degree: '10th Class', result: '98%' },
]

export const experience = {
  company: 'Tata Consultancy Services (TCS)',
  description: 'Worked hands-on with Generative AI and Agentic AI concepts, including LangGraph-based agent orchestration and LLM-powered application workflows. Built on cloud infrastructure spanning AWS — Amazon Bedrock, Lambda, S3, CloudTrail and EventBridge — and Azure OpenAI, with data stored in SQL Server and Neo4j. Also gained exposure to AI observability practices, using AWS X-Ray for tracing and structured logging for guardrail checks on LLM outputs.',
  tags: ['Generative AI', 'Agentic AI', 'LangGraph', 'AWS', 'Amazon Bedrock', 'Azure OpenAI', 'Neo4j', 'SQL Server', 'AI Observability'],
}

export const skillGroups = [
  { title: 'Programming', items: ['Python', 'Java', 'C', 'JavaScript'] },
  { title: 'Web & databases', items: ['HTML5', 'CSS3', 'React', 'Node.js', 'Express', 'PHP', 'JSP', 'SQL', 'MySQL', 'MongoDB', 'SQLite', 'SQL Server'] },
  { title: 'AI & machine learning', items: ['Machine Learning', 'Deep Learning', 'Computer Vision', 'TensorFlow', 'PyTorch', 'OpenCV', 'YOLO'] },
  { title: 'Generative & agentic AI', items: ['LLMs', 'Generative AI', 'Agentic AI', 'LangGraph', 'RAG', 'AI Agents', 'Guardrails'] },
  { title: 'Cloud & DevOps', items: ['AWS', 'Amazon Bedrock', 'Lambda', 'S3', 'CloudTrail', 'EventBridge', 'X-Ray', 'Azure OpenAI', 'Docker', 'Git'] },
]

export const projects = [
  { title: 'Delta — Autonomous Revenue Assurance', type: 'Featured · Agentic AI', visual: 'pipeline', description: 'An AI-powered prototype for the Order-to-Cash process: LangGraph-orchestrated agents take remittance data through matching, dispute handling, refund analysis and leakage detection.', technologies: ['Python', 'LangGraph', 'Groq LLM', 'GPT-OSS-120B', 'Streamlit', 'Pandas', 'PyMuPDF', 'PaddleOCR', 'SQLite'], accent: 'violet', github: null, detail: 'A working end-to-end prototype. The Remittance Agent extracts invoice numbers, ticket numbers, amounts and deductions from PDF/TXT files with fallback parsing. The Cash Application Agent uses deterministic pandas-based matching against invoice data. Dispute Resolution, Refund Analysis and Revenue Leakage agents extend the pipeline.' },
  { title: 'PPE Kit Detection Using Deep Learning', type: 'Computer Vision', visual: 'vision', description: 'A computer-vision system detecting personal protective equipment in images/video, comparing YOLOv8 variants against Faster R-CNN with a ResNet50 backbone.', technologies: ['YOLOv8', 'Faster R-CNN', 'ResNet50', 'OpenCV'], accent: 'cyan', github: null, detail: 'Trained and evaluated several YOLOv8 variants (n/s/m) alongside Faster R-CNN with a ResNet50 backbone. YOLOv8m achieved approximately 0.864 mAP@0.5 in project evaluation, the strongest result among tested variants.' },
  { title: 'Text to Speech Converter', type: 'AI / NLP', visual: 'waveform', description: 'A TTS system that converts written text into natural, human-like spoken audio.', technologies: ['Python', 'TensorFlow', 'NLP'], accent: 'blue', github: 'https://github.com/Venkyvtu/text-to-voice-converter', detail: 'Applied NLP and deep learning techniques with TensorFlow to synthesize speech from input text, building the conversion pipeline from text input through synthesized audio output.' },
  { title: 'Banking Application Using Java', type: 'Web Application', visual: 'ledger', description: 'A banking application covering user registration, account management and transaction handling with secure data management.', technologies: ['Java', 'JSP', 'MySQL'], accent: 'orange', github: 'https://github.com/Venkyvtu/banking_app', detail: 'A Java/JSP web application backed by MySQL, covering registration, account management and transactions with secure data handling.' },
  { title: 'Employee Work Log / Time Tracker', type: 'Web Application', visual: 'timeline', description: 'A system to track employee work hours, tasks and productivity for accurate, efficient record-keeping.', technologies: ['Java', 'JSP', 'MySQL'], accent: 'blue', github: null, detail: 'A Java/JSP application backed by MySQL for logging hours, tasks and productivity data.' },
  { title: 'Bone Fracture Detection', type: 'Computer Vision', visual: 'radiograph', description: 'A CNN-based system that analyzes medical images to detect bone fractures as a diagnostic aid for radiologists.', technologies: ['Python', 'TensorFlow', 'OpenCV'], accent: 'violet', github: 'https://github.com/Venkyvtu/ML-project-on-bone-facture', detail: 'A CNN-based image classification model built with TensorFlow and OpenCV preprocessing, intended as a diagnostic aid.' },
  { title: 'Object Detection', type: 'Computer Vision', visual: 'tracking', description: 'A real-time object detection system using OpenCV to identify and track objects in video feeds.', technologies: ['Python', 'OpenCV', 'Computer Vision'], accent: 'orange', github: 'https://github.com/Venkyvtu/object-recognization', detail: 'An OpenCV-based real-time detection and tracking pipeline for identifying objects across video frames.' },
  { title: 'Financial Management', type: 'Web Application', visual: 'finance', description: 'A web app for tracking personal expenses, managing budgets and generating financial reports.', technologies: ['PHP', 'MySQL', 'JavaScript'], accent: 'cyan', github: 'https://github.com/Venkyvtu/financial', detail: 'A PHP/MySQL web application with JavaScript interactivity for entering expenses, managing budgets and generating reports.' },
]

export const certifications = [
  { issuer: 'NPTEL', title: 'Design and Implementation on Human Computer Interface', label: 'Human-computer interaction' },
  { issuer: 'NPTEL', title: 'Nanotechnology in Agriculture', label: 'Emerging technology' },
  { issuer: 'Cisco', title: 'Cyber Security', label: 'Security fundamentals' },
]
