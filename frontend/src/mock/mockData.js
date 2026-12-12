export const initialStudents = [
  {
    id: 'std-1',
    fullName: 'Aarav Sharma',
    email: 'aarav.sharma@dtu.ac.in',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=250',
    collegeName: 'Delhi Technological University (DTU)',
    branch: 'Computer Science & Engineering',
    academicYear: '3rd Year',
    about: 'Full-stack builder passionate about reactive UI, distributed systems, and real-time collaboration tools. Previously built a campus food delivery mini-app.',
    technicalSkills: ['React', 'TypeScript', 'Node.js', 'PostgreSQL', 'Tailwind CSS', 'Docker'],
    interests: ['Web Development', 'EdTech', 'Open Source', 'DevOps'],
    githubUrl: 'https://github.com/aaravsharma',
    linkedinUrl: 'https://linkedin.com/in/aaravsharma',
    matchScore: 95,
    status: 'Available for Projects',
    completedProjects: 4
  },
  {
    id: 'std-2',
    fullName: 'Ananya Verma',
    email: 'ananya.v@iitb.ac.in',
    avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&q=80&w=250',
    collegeName: 'IIT Bombay',
    branch: 'Artificial Intelligence & Data Science',
    academicYear: '4th Year',
    about: 'Machine Learning researcher specializing in LLM fine-tuning, computer vision, and NLP for healthcare. Seeking teammates for final year capstone.',
    technicalSkills: ['Python', 'PyTorch', 'TensorFlow', 'FastAPI', 'HuggingFace', 'OpenCV'],
    interests: ['Healthcare AI', 'GenAI', 'Computer Vision', 'Bioinformatics'],
    githubUrl: 'https://github.com/ananya-verma',
    linkedinUrl: 'https://linkedin.com/in/ananyaverma',
    matchScore: 92,
    status: 'Seeking Capstone Team',
    completedProjects: 6
  },
  {
    id: 'std-3',
    fullName: 'Rohan Deshmukh',
    email: 'rohan.d@bits-pilani.ac.in',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=250',
    collegeName: 'BITS Pilani',
    branch: 'Electronics & Communication',
    academicYear: '3rd Year',
    about: 'Hardware enthusiast and embedded systems tinkerer. Love bridging microcontrollers with cloud IoT platforms and mobile apps.',
    technicalSkills: ['C++', 'Embedded C', 'IoT', 'MQTT', 'ESP32', 'Python', 'Flutter'],
    interests: ['Smart Hardware', 'Clean Energy', 'Robotics', 'Smart Cities'],
    githubUrl: 'https://github.com/rohandesh',
    linkedinUrl: 'https://linkedin.com/in/rohandesh',
    matchScore: 88,
    status: 'Available for Hackathons',
    completedProjects: 3
  },
  {
    id: 'std-4',
    fullName: 'Priya Iyer',
    email: 'priya.iyer@nitt.edu',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=250',
    collegeName: 'NIT Trichy',
    branch: 'Information Technology',
    academicYear: '2nd Year',
    about: 'Product designer and frontend enthusiast. I turn complex logic into intuitive, visually delightful interfaces using Figma and Tailwind.',
    technicalSkills: ['Figma', 'UI/UX Design', 'React', 'Tailwind CSS', 'Next.js', 'Framer Motion'],
    interests: ['Product Design', 'Design Systems', 'FinTech', 'Accessible Web'],
    githubUrl: 'https://github.com/priyaiyer-design',
    linkedinUrl: 'https://linkedin.com/in/priyaiyer',
    matchScore: 84,
    status: 'Looking for Frontend Role',
    completedProjects: 5
  },
  {
    id: 'std-5',
    fullName: 'Vikram Malhotra',
    email: 'vikram.m@nsut.ac.in',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=250',
    collegeName: 'Netaji Subhas University of Technology (NSUT)',
    branch: 'Computer Engineering',
    academicYear: '4th Year',
    about: 'Web3 & blockchain architect. Smart contract development, DeFi protocols, and zero-knowledge cryptography.',
    technicalSkills: ['Solidity', 'Ethereum', 'Hardhat', 'Rust', 'Ethers.js', 'React'],
    interests: ['Web3', 'Decentralized Finance', 'Cryptography', 'Smart Contracts'],
    githubUrl: 'https://github.com/vikram-web3',
    linkedinUrl: 'https://linkedin.com/in/vikram-malhotra',
    matchScore: 81,
    status: 'Seeking Web3 Hackers',
    completedProjects: 4
  },
  {
    id: 'std-6',
    fullName: 'Neha Kulkarni',
    email: 'neha.kulkarni@coep.ac.in',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=250',
    collegeName: 'COEP Technological University, Pune',
    branch: 'Computer Engineering',
    academicYear: '3rd Year',
    about: 'Backend and cloud microservices aficionado. Proficient in Spring Boot, Kafka, and Redis caching. Always up for high-scale challenges.',
    technicalSkills: ['Java', 'Spring Boot', 'Microservices', 'PostgreSQL', 'Redis', 'Docker', 'AWS'],
    interests: ['Cloud Architecture', 'FinTech', 'High-Throughput Systems', 'Databases'],
    githubUrl: 'https://github.com/nehakulkarni',
    linkedinUrl: 'https://linkedin.com/in/neha-kulkarni',
    matchScore: 90,
    status: 'Open to Collaborate',
    completedProjects: 5
  }
];

export const initialProjects = [
  {
    id: 'proj-1',
    title: 'HealthPulse: AI-Assisted Remote Patient Diagnostics',
    description: 'An intelligent telehealth assistance platform that analyzes patient symptoms, monitors vital signals, and assists rural clinics with preliminary triage reports.',
    problemStatement: 'Primary healthcare centers in semi-urban and rural areas face a critical doctor-to-patient ratio shortage, leading to delayed diagnoses and overburdened regional hospitals.',
    domain: 'Healthcare AI',
    technologies: ['React', 'Python', 'FastAPI', 'PyTorch', 'Tailwind CSS', 'WebRTC'],
    difficultyLevel: 'Advanced',
    requiredTeamSize: 4,
    currentTeamSize: 2,
    requiredSkills: ['FastAPI', 'PyTorch', 'React', 'UI/UX Design'],
    rolesAvailable: ['Lead Frontend Engineer', 'ML Pipeline Specialist'],
    deadline: '2026-12-15',
    creator: {
      id: 'std-2',
      name: 'Ananya Verma',
      college: 'IIT Bombay',
      avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&q=80&w=250'
    },
    status: 'Recruiting',
    createdAt: '2026-10-18'
  },
  {
    id: 'proj-2',
    title: 'EcoTrack: Campus IoT Carbon Footprint Monitor',
    description: 'Real-time telemetry and energy consumption analytics system using low-cost sensor nodes across university labs, hostels, and academic blocks.',
    problemStatement: 'Colleges expend enormous electrical energy without granular visibility into departmental idle consumption, HVAC leakage, and peak load wastage.',
    domain: 'CleanTech & IoT',
    technologies: ['ESP32', 'C++', 'MQTT', 'React', 'Node.js', 'InfluxDB', 'Tailwind CSS'],
    difficultyLevel: 'Intermediate',
    requiredTeamSize: 4,
    currentTeamSize: 3,
    requiredSkills: ['Embedded C', 'React', 'Node.js', 'IoT'],
    rolesAvailable: ['Cloud Backend Engineer'],
    deadline: '2026-11-30',
    creator: {
      id: 'std-3',
      name: 'Rohan Deshmukh',
      college: 'BITS Pilani',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=250'
    },
    status: 'Recruiting',
    createdAt: '2026-10-22'
  },
  {
    id: 'proj-3',
    title: 'EduMitra: Peer-to-Peer Collaborative Study Pods',
    description: 'Live interactive study rooms featuring collaborative whiteboard, peer code review sandboxes, AI-driven flashcard generation, and study streak challenges.',
    problemStatement: 'Remote and hybrid engineering students struggle to maintain focused study routines and lack frictionless peer collaboration tools tailored to technical courses.',
    domain: 'EdTech',
    technologies: ['React', 'TypeScript', 'WebSockets', 'Tailwind CSS', 'Node.js', 'Framer Motion'],
    difficultyLevel: 'Intermediate',
    requiredTeamSize: 3,
    currentTeamSize: 1,
    requiredSkills: ['React', 'WebSockets', 'UI/UX', 'Tailwind CSS'],
    rolesAvailable: ['Frontend Developer', 'DevOps & WebRTC Engineer'],
    deadline: '2027-01-20',
    creator: {
      id: 'std-1',
      name: 'Aarav Sharma',
      college: 'Delhi Technological University',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=250'
    },
    status: 'Recruiting',
    createdAt: '2026-10-25'
  },
  {
    id: 'proj-4',
    title: 'DecentralCert: Verifiable Academic Credential Ledger',
    description: 'Tamper-proof academic diploma and hackathon certificate issuance on Ethereum with instant zero-knowledge employer verification and Soulbound tokens.',
    problemStatement: 'Resume fraud and counterfeit degrees burden recruiters and legitimate educational institutions with costly manual verification delays.',
    domain: 'Web3 & Blockchain',
    technologies: ['Solidity', 'Ethereum', 'React', 'Ethers.js', 'IPFS', 'Tailwind CSS'],
    difficultyLevel: 'Advanced',
    requiredTeamSize: 3,
    currentTeamSize: 2,
    requiredSkills: ['Solidity', 'Smart Contracts', 'React'],
    rolesAvailable: ['Frontend Web3 Integrator'],
    deadline: '2026-12-01',
    creator: {
      id: 'std-5',
      name: 'Vikram Malhotra',
      college: 'NSUT',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=250'
    },
    status: 'Recruiting',
    createdAt: '2026-10-28'
  },
  {
    id: 'proj-5',
    title: 'FinBuddy: Micro-Savings & Budgeting AI for Undergrads',
    description: 'Student-first financial management app that gamifies hostel budgeting, splits shared group mess bills via UPI deep links, and suggests smart savings habits.',
    problemStatement: 'College students often run out of monthly allowances early due to untracked micro-spending, lack of financial literacy, and awkward peer debt reconciliation.',
    domain: 'FinTech',
    technologies: ['React', 'Tailwind CSS', 'Python', 'FastAPI', 'Chart.js'],
    difficultyLevel: 'Beginner',
    requiredTeamSize: 3,
    currentTeamSize: 2,
    requiredSkills: ['React', 'CSS/Tailwind', 'Python', 'Figma'],
    rolesAvailable: ['UI/UX & Mobile Web Specialist'],
    deadline: '2026-11-20',
    creator: {
      id: 'std-4',
      name: 'Priya Iyer',
      college: 'NIT Trichy',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=250'
    },
    status: 'Recruiting',
    createdAt: '2026-11-01'
  },
  {
    id: 'proj-6',
    title: 'AeroVision: Drone-Based Automated Crop Health Scanner',
    description: 'Multispectral computer vision system mounted on low-altitude quadcopters to calculate NDVI indices, detect early blight, and guide precision irrigation.',
    problemStatement: 'Smallholder farmers lose up to 30% crop yield each season due to undetected pest infestations that spread before macroscopic symptoms appear.',
    domain: 'AgriTech & Robotics',
    technologies: ['Python', 'OpenCV', 'PyTorch', 'ROS2', 'React', 'Mapbox GL'],
    difficultyLevel: 'Advanced',
    requiredTeamSize: 4,
    currentTeamSize: 2,
    requiredSkills: ['Computer Vision', 'PyTorch', 'GIS / Mapbox', 'Fullstack React'],
    rolesAvailable: ['Dashboard & GIS Developer', 'Embedded Vision Engineer'],
    deadline: '2027-02-15',
    creator: {
      id: 'std-6',
      name: 'Neha Kulkarni',
      college: 'COEP Pune',
      avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=250'
    },
    status: 'Recruiting',
    createdAt: '2026-11-03'
  }
];

export const initialTeams = [
  {
    id: 'team-1',
    projectId: 'proj-3',
    projectName: 'EduMitra: Peer-to-Peer Collaborative Study Pods',
    domain: 'EdTech',
    progressPercentage: 68,
    lead: 'Aarav Sharma',
    deadline: '2027-01-20',
    description: 'Building the core real-time whiteboard canvas and collaborative audio channel.',
    members: [
      {
        id: 'std-1',
        name: 'Aarav Sharma',
        role: 'Team Lead & Backend',
        college: 'DTU',
        avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=250',
        joinedDate: 'Oct 2026'
      },
      {
        id: 'std-4',
        name: 'Priya Iyer',
        role: 'Lead UI/UX & Design',
        college: 'NIT Trichy',
        avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=250',
        joinedDate: 'Nov 2026'
      }
    ],
    tasks: [
      { id: 'tsk-1', title: 'Set up WebSocket signaling server', status: 'Completed', assignee: 'Aarav Sharma', priority: 'High' },
      { id: 'tsk-2', title: 'Design interactive whiteboard canvas in Figma', status: 'Completed', assignee: 'Priya Iyer', priority: 'Medium' },
      { id: 'tsk-3', title: 'Implement peer-to-peer audio streams with WebRTC', status: 'In Progress', assignee: 'Aarav Sharma', priority: 'Urgent' },
      { id: 'tsk-4', title: 'Responsive canvas toolbar & drawing controls', status: 'In Progress', assignee: 'Priya Iyer', priority: 'High' },
      { id: 'tsk-5', title: 'Integrate AI flashcard auto-generation endpoint', status: 'To-Do', assignee: 'Unassigned', priority: 'Medium' },
      { id: 'tsk-6', title: 'Stress test room occupancy with 10 concurrent peers', status: 'To-Do', assignee: 'Aarav Sharma', priority: 'Low' }
    ],
    activities: [
      { id: 'act-1', user: 'Priya Iyer', action: 'completed task', target: 'Design interactive whiteboard canvas in Figma', timestamp: '2 hours ago' },
      { id: 'act-2', user: 'Aarav Sharma', action: 'pushed commit to', target: 'feature/webrtc-signaling', timestamp: '5 hours ago' },
      { id: 'act-3', user: 'Aarav Sharma', action: 'created new task', target: 'Stress test room occupancy', timestamp: 'Yesterday' }
    ]
  },
  {
    id: 'team-2',
    projectId: 'proj-1',
    projectName: 'HealthPulse: AI-Assisted Remote Patient Diagnostics',
    domain: 'Healthcare AI',
    progressPercentage: 42,
    lead: 'Ananya Verma',
    deadline: '2026-12-15',
    description: 'Fine-tuning clinical symptom classification models and crafting doctor triage dashboard.',
    members: [
      {
        id: 'std-2',
        name: 'Ananya Verma',
        role: 'AI/ML Lead',
        college: 'IIT Bombay',
        avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&q=80&w=250',
        joinedDate: 'Oct 2026'
      },
      {
        id: 'std-6',
        name: 'Neha Kulkarni',
        role: 'Backend Architect',
        college: 'COEP Pune',
        avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=250',
        joinedDate: 'Oct 2026'
      }
    ],
    tasks: [
      { id: 'tsk-21', title: 'Benchmark clinical LLM on PubMedQA', status: 'Completed', assignee: 'Ananya Verma', priority: 'High' },
      { id: 'tsk-22', title: 'Design REST API contract for triage reports', status: 'Completed', assignee: 'Neha Kulkarni', priority: 'High' },
      { id: 'tsk-23', title: 'Deploy FastAPI model inference container', status: 'In Progress', assignee: 'Neha Kulkarni', priority: 'Urgent' },
      { id: 'tsk-24', title: 'Build React triage review portal', status: 'To-Do', assignee: 'Unassigned', priority: 'High' }
    ],
    activities: [
      { id: 'act-21', user: 'Neha Kulkarni', action: 'updated task status to In Progress for', target: 'Deploy FastAPI model container', timestamp: '3 hours ago' },
      { id: 'act-22', user: 'Ananya Verma', action: 'shared evaluation metrics for model v0.4', target: 'Accuracy: 93.4%', timestamp: '1 day ago' }
    ]
  }
];

export const initialApplications = {
  received: [
    {
      id: 'app-rec-1',
      projectId: 'proj-3',
      projectTitle: 'EduMitra: Peer-to-Peer Collaborative Study Pods',
      applicant: {
        id: 'std-4',
        name: 'Priya Iyer',
        avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=250',
        college: 'NIT Trichy',
        branch: 'Information Technology (2nd Year)',
        skills: ['Figma', 'UI/UX Design', 'React', 'Tailwind CSS']
      },
      appliedRole: 'Frontend Developer',
      message: 'Hey Aarav! I have built several interactive dashboards with React and Tailwind. I would love to design the real-time canvas UI and help ship EduMitra!',
      status: 'ACCEPTED',
      appliedAt: '2026-11-04T10:15:00Z'
    },
    {
      id: 'app-rec-2',
      projectId: 'proj-3',
      projectTitle: 'EduMitra: Peer-to-Peer Collaborative Study Pods',
      applicant: {
        id: 'std-5',
        name: 'Vikram Malhotra',
        avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=250',
        college: 'NSUT',
        branch: 'Computer Engineering (4th Year)',
        skills: ['React', 'WebSockets', 'Solidity', 'Node.js']
      },
      appliedRole: 'DevOps & WebRTC Engineer',
      message: 'I have experience setting up socket clusters and Docker orchestration for high-concurrency rooms. Excited to contribute!',
      status: 'PENDING',
      appliedAt: '2026-11-07T14:30:00Z'
    }
  ],
  sent: [
    {
      id: 'app-sent-1',
      projectId: 'proj-1',
      projectTitle: 'HealthPulse: AI-Assisted Remote Patient Diagnostics',
      creatorName: 'Ananya Verma',
      college: 'IIT Bombay',
      appliedRole: 'Lead Frontend Engineer',
      message: 'Hi Ananya! I have deep experience building responsive data-heavy medical and educational dashboards. I can lead the React frontend and WebRTC video integration.',
      status: 'PENDING',
      appliedAt: '2026-11-05T18:20:00Z'
    },
    {
      id: 'app-sent-2',
      projectId: 'proj-2',
      projectTitle: 'EcoTrack: Campus IoT Carbon Footprint Monitor',
      creatorName: 'Rohan Deshmukh',
      college: 'BITS Pilani',
      appliedRole: 'Cloud Backend Engineer',
      message: 'Hey Rohan, I can build the ingestion pipeline with Node.js and InfluxDB for your ESP32 sensors.',
      status: 'ACCEPTED',
      appliedAt: '2026-10-29T11:00:00Z'
    }
  ]
};

export const initialNotifications = [
  {
    id: 'notif-1',
    type: 'APPLICATION_RECEIVED',
    title: 'New Project Application',
    message: 'Vikram Malhotra applied for DevOps & WebRTC Engineer role in EduMitra.',
    timestamp: '25 minutes ago',
    read: false,
    link: '/applications'
  },
  {
    id: 'notif-2',
    type: 'APPLICATION_ACCEPTED',
    title: 'Application Accepted! 🎉',
    message: 'Rohan Deshmukh accepted your application to join EcoTrack as Cloud Backend Engineer.',
    timestamp: '2 hours ago',
    read: false,
    link: '/my-teams'
  },
  {
    id: 'notif-3',
    type: 'TEAM_ACTIVITY',
    title: 'Task Completed in EduMitra',
    message: 'Priya Iyer marked "Design interactive whiteboard canvas in Figma" as Completed.',
    timestamp: '5 hours ago',
    read: true,
    link: '/my-teams'
  },
  {
    id: 'notif-4',
    type: 'RECOMMENDATION',
    title: 'Project Recommendation',
    message: 'A new project "HealthPulse" matches your skills in React and Tailwind CSS.',
    timestamp: '1 day ago',
    read: true,
    link: '/projects'
  }
];

export const aiIdeaTemplates = [
  {
    domain: 'Healthcare AI',
    tech: ['Python', 'FastAPI', 'React', 'PyTorch'],
    difficulty: 'Advanced',
    title: 'NeuroVigil: Edge-AI EEG Seizure Early-Warning Wearable Interface',
    problemStatement: 'Epileptic patients experience unpredictable sudden-onset seizures without actionable advance warning, putting them at severe risk of fall injuries.',
    solution: 'An integrated system streaming 4-channel portable EEG signals to a lightweight temporal convolutional network (TCN) that computes seizure probability 3-5 minutes prior to onset, triggering automated caregiver alerts.',
    suggestedFeatures: [
      'Real-time micro-voltage EEG waveform visualizer using WebGL canvas',
      'Anomaly detection threshold tuner for individual patient baselines',
      'Emergency geo-tagged SMS & WhatsApp broadcast to pre-set emergency contacts',
      'Clinical summary exporter formatted for neurologist appointment reviews'
    ],
    architecture: 'Edge ESP32-EEG -> Bluetooth BLE -> Mobile Gateway / FastAPI Service -> PyTorch TCN Model -> React Telemetry Dashboard'
  },
  {
    domain: 'EdTech & Student Tools',
    tech: ['React', 'Node.js', 'Tailwind CSS', 'WebRTC'],
    difficulty: 'Intermediate',
    title: 'CodeScribe: Interactive Live Algorithmic Pair-Programming Arena',
    problemStatement: 'Campus coding clubs lack an accessible, zero-friction environment to host real-time mock technical interviews with synchronized code editors and runtime execution.',
    solution: 'A web-native collaborative IDE offering operational-transformation multi-cursor code synchronization, sandboxed language runners (Python, C++, Java), audio-video peer connection, and automated AST complexity analysis.',
    suggestedFeatures: [
      'Multi-cursor Monaco Editor with real-time user presence labels',
      'One-click sandbox code execution with memory and execution time profiling',
      'Integrated whiteboard split-view for system design interview questions',
      'Automated session recording and feedback scorecard generator'
    ],
    architecture: 'React (Vite) + Tailwind -> Socket.io State Sync -> Judge0 Code Execution Engine API -> WebRTC Media Relay'
  },
  {
    domain: 'CleanTech & Sustainability',
    tech: ['React', 'Python', 'IoT', 'MQTT'],
    difficulty: 'Intermediate',
    title: 'SolarGrid-Sync: Campus Peer-to-Peer Microgrid Load Optimizer',
    problemStatement: 'Distributed rooftop solar panels across campus hostels often over-generate power during lecture hours while dining halls face peak load tariffs, causing wasted clean energy.',
    solution: 'An algorithmic microgrid broker that forecasts solar yield using local irradiance telemetry and dynamically schedules heavy electrical loads (hostel laundry, EV charging bays, water pumps) to match peak generation.',
    suggestedFeatures: [
      'Hourly solar irradiance & battery state-of-charge interactive predictive chart',
      'Smart load dispatcher with manual override and emergency reserve protection',
      'Departmental carbon credit scoreboard and inter-hostel green energy league',
      'Automated tariff savings calculation compared to utility grid baseline'
    ],
    architecture: 'MQTT Broker (Mosquitto) -> Python TimescaleDB Ingestion -> Prophet Forecasting Model -> React Recharts Executive Dashboard'
  },
  {
    domain: 'FinTech & Commerce',
    tech: ['React', 'Solidity', 'FastAPI', 'Tailwind CSS'],
    difficulty: 'Advanced',
    title: 'TrustFlow: Milestone-Escrow Smart Contracts for Student Freelancers',
    problemStatement: 'Student freelancers and collegiate clubs frequently suffer from payment delays, scope creep, and non-payment after delivering software or design assets.',
    solution: 'A milestone-locked smart contract escrow platform where clients deposit funds prior to kickoff, and funds automatically disperse upon cryptographic GitHub commit or design approval hash matching.',
    suggestedFeatures: [
      'Milestone breakdown wizard with deliverable proof attachment',
      'Zero-knowledge dispute arbitration panel with trusted campus faculty/seniors',
      'Instant crypto (USDC) or automated fiat UPI escrow payouts',
      'Verified freelancer reputation badge mintable directly to LinkedIn/Web3 portfolio'
    ],
    architecture: 'React + Ethers.js Frontend -> Solidity Escrow Contracts on Polygon -> FastAPI Webhook Indexer -> IPFS Document Store'
  }
];
