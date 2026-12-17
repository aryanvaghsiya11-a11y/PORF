const github = 'https://github.com/aryanvaghsiya11-a11y/';

export const projects = [
  {
    slug: 'wanderlust', title: 'Wanderlust AI', category: 'Travel planning',
    description: 'A trip starts with a preference, not a spreadsheet. I built Wanderlust to turn a traveler’s interests into a day-by-day itinerary with a narrated preview.',
    approach: 'LangGraph coordinates research on local food, seasons and transport. An editing step balances sightseeing with downtime, while FastAPI streams the plan into Next.js. The demo simulates flights, lodging and weather.',
    tools: ['LangGraph', 'FastAPI', 'Next.js'],
    github: github + 'Wanderlust-AI-The-Cinematic-Travel-Platform', deploy: 'https://wander-lustai.vercel.app/',
  },
  {
    slug: 'aetherdraft', title: 'AetherDraft AI', category: 'Editorial automation',
    description: 'I built a writing workspace that turns a topic into an illustrated Markdown article. Authors can follow each stage and download the draft, citations and images together.',
    approach: 'The workflow first decides whether the topic needs current information. It searches with Tavily when needed, then distributes sections across parallel writing agents before assembling the final ZIP.',
    tools: ['LangGraph', 'Tavily', 'FastAPI', 'Next.js'],
    github: github + 'AetherDraft-AI', deploy: 'https://aetherdraft-studio.vercel.app/',
  },
  {
    slug: 'vanlucentx', title: 'VanLucentX', category: 'Explainable AI',
    description: 'How might a reviewer inspect a model’s estimate alongside the chest X-ray that informed it? VanLucentX pairs a lung infiltration estimate with a visual explanation.',
    approach: 'The design combines image features, patient records and trends in heart rate and oxygen saturation. A Grad-CAM overlay highlights influential image regions. The public interface simulates inference and is not a diagnostic tool.',
    tools: ['DenseNet121', 'XGBoost', 'Grad-CAM'],
    github: github + 'VanLucentX', deploy: 'https://vanlucentx.vercel.app/',
  },
  {
    slug: 'canine', title: 'Canine Vision AI', category: 'Video analytics',
    description: 'I built a CCTV pipeline that tracks individual dogs across frames and distinguishes playing, fighting, resting and eating. It produces annotated video for review.',
    approach: 'YOLOv8 locates each dog. I fine-tuned VideoMAE on short clips to classify behavior over time and trained an Xception classifier for breed recognition. Adjusting detection thresholds for difficult poses raised detection coverage from 20.0% to 60.6% on the footage I evaluated.',
    tools: ['Python', 'PyTorch', 'YOLOv8', 'VideoMAE', 'Xception'],
  },
  {
    slug: 'dogcare', title: 'DogCare Facility Monitoring', category: 'Operations software',
    description: 'I designed three views of a dog care facility. Staff monitor occupancy and alerts, owners follow an activity timeline, and managers review incidents and reports.',
    approach: 'The frontend separates live updates from the records each role needs to revisit. TanStack Query handles server data and WebSockets carry events to the interface.',
    tools: ['TypeScript', 'Next.js', 'TanStack Query', 'WebSockets'], github: github + 'DogCare-Facility-Monitoring-Platform',
  },
  {
    slug: 'ev', title: 'Global EV Analytics', category: 'Business intelligence',
    description: 'I built an interactive Power BI report to explore electric vehicle performance across markets. It brings mileage and battery consumption into the same view.',
    approach: 'The report puts distance traveled alongside energy use so a reader can compare vehicles without treating a higher consumption figure as evidence of lower efficiency on its own.',
    tools: ['Power BI', 'Data visualization'],
  },
  {
    slug: 'movies', title: 'Movie Reco', category: 'Recommendation systems',
    description: 'Pick one film and find similar titles across a catalog of roughly 4,800 movies. The recommender works without an account or viewing history.',
    approach: 'I combined titles, plots, genres and keywords into text features. TF-IDF gives distinctive terms more weight, and cosine similarity ranks the nearest matches to the chosen film.',
    tools: ['Python', 'pandas', 'scikit-learn', 'TF-IDF'], github: github + 'Movie-reco',
  },
  {
    slug: 'screening', title: 'Tri-Modal Health Screening', category: 'Multimodal learning',
    description: 'This research prototype explores how to combine a single image, a row of clinical data and a sequence of vital signs into one lung infiltration prediction.',
    approach: 'I used DenseNet121 for images, XGBoost for structured records and a stacked bidirectional LSTM for time series. A regularized fusion network learns how to combine their outputs. It is not clinically validated.',
    tools: ['DenseNet121', 'XGBoost', 'Bi-LSTM', 'Grad-CAM'],
    github: github + 'tri-modal-health-screening', deploy: 'https://huggingface.co/spaces/aryan6970/tri-modal-health-screening',
  },
  {
    slug: 'chatbot', title: 'MediMind · Medical AI Bot', category: 'Retrieval & NLP',
    description: 'I built a health information chatbot that can interpret a follow-up question in the context of the conversation. It is designed for reference, not diagnosis.',
    approach: 'LangChain uses chat history to refine the query. Pinecone returns three relevant passages indexed with Hugging Face embeddings, and Gemini uses that context to compose the answer.',
    tools: ['Python', 'Flask', 'LangChain', 'Pinecone', 'Gemini'],
    github: github + 'Medical-Chat-Bot', deploy: 'https://huggingface.co/spaces/aryan6970/Medical_chatbot',
  },
  {
    slug: 'expression', title: 'Human Face Emotion Recognition', category: 'Computer vision',
    description: 'I built a classifier for seven visible facial expressions. The output displays a predicted label and confidence directly on the input image.',
    approach: 'OpenCV resizes and normalizes each image before a Keras model scores the categories. Transfer learning reuses existing visual features. The labels describe expressions, not a person’s internal emotional state.',
    tools: ['Keras', 'OpenCV', 'Transfer learning'], github: github + 'Emotion-Detection-Transfer-Learning',
  },
  {
    slug: 'churn', title: 'Customer Churn Prediction', category: 'Deep learning',
    description: 'I trained a neural network to estimate which banking customers might leave. The model turns a customer record into a churn prediction.',
    approach: 'I scaled numeric features before training so differences in measurement units would not dominate the inputs. Backpropagation adjusts the network weights against historical churn labels.',
    tools: ['Neural networks', 'Feature scaling', 'Backpropagation'],
  },
  {
    slug: 'restaurant', title: 'Restaurant Management System', category: 'Mobile development',
    description: 'I built a cross-platform app that lets restaurant staff manage reservations and track orders without switching between separate tools.',
    approach: 'Flutter provides the shared interface. Firebase synchronizes booking and order changes in real time so staff working on different devices can see the same updates.',
    tools: ['Flutter', 'Firebase'],
  },
  {
    slug: 'heart', title: 'Heart Disease Prediction', category: 'Machine learning',
    description: 'I compared four classifiers using 11 clinical features to study how different models identify heart disease in a research dataset.',
    approach: 'I ran 100 Optuna trials to tune the models. Confusion matrices distinguish missed cases from false alarms, while feature importance helps explain which inputs drove predictions. This is a modeling study, not a clinical assessment.',
    tools: ['scikit-learn', 'Optuna', 'Random Forest', 'XGBoost'], github: github + 'Heart-Disease-Prediction-Model',
  },
  {
    slug: 'porf', title: 'PORF · Portfolio v1', category: 'Creative development',
    description: 'My previous portfolio used a scroll-controlled portrait to introduce my work, followed by a project collection, skills and experience.',
    approach: 'I mapped scroll progress to 120 WebP frames on a canvas. A particle background and rotating skill icons added depth while standard links kept demos, repositories and my résumé accessible.',
    tools: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Three.js', 'Framer Motion'],
    github: github + 'PORF', deploy: 'https://aryan-vaghasiya.vercel.app',
  },
];

export const skills = [
  { name: 'AI agents & orchestration', focus: 'I design agents that choose tools, route tasks and resume interrupted conversations from saved state.', tools: ['Python', 'LangGraph', 'LangChain', 'LangSmith', 'Redis'], example: 'aetherdraft' },
  { name: 'Retrieval & language models', focus: 'I use semantic search to retrieve relevant passages, then check generated answers against that context.', tools: ['RAG', 'Pinecone', 'ChromaDB', 'Prompt engineering', 'Azure AI Language'], example: 'chatbot' },
  { name: 'Computer vision', focus: 'I combine object detection and tracking with video models to recognize actions that a single frame cannot explain.', tools: ['PyTorch', 'TensorFlow', 'YOLOv8', 'VideoMAE', 'Xception', 'Grad-CAM'], example: 'canine' },
  { name: 'Machine learning', focus: 'I prepare images and tabular data, compare classifiers and inspect the errors behind a model’s score.', tools: ['scikit-learn', 'Keras', 'XGBoost', 'OpenCV', 'Optuna'], example: 'heart' },
  { name: 'Data analysis', focus: 'I turn raw measurements into comparisons that help readers interpret performance in context.', tools: ['Power BI', 'DAX', 'SQL', 'PostgreSQL', 'pandas', 'NumPy', 'Matplotlib', 'Seaborn', 'Jupyter'], example: 'ev' },
  { name: 'Interactive interfaces', focus: 'I build responsive applications, from live operational views to scroll-driven 3D environments.', tools: ['HTML5', 'React', 'Next.js', 'TypeScript', 'Redux', 'Tailwind CSS', 'Three.js', 'Framer Motion'], example: 'dogcare' },
  { name: 'APIs & infrastructure', focus: 'I connect models to web applications through APIs and stream results as they become available.', tools: ['FastAPI', 'SQLAlchemy', 'Azure ML Studio', 'Node.js', 'GraphQL', 'Firebase', 'Git', 'Docker', 'Linux', 'AWS'], example: 'wanderlust' },
];
