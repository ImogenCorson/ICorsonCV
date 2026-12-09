
const header = {
  // all the properties are optional - can be left empty or deleted
  homepage: 'https://imogen-corson-cv.netlify.app/',
  title: 'IC.',
}

const about = {
  // all the properties are optional - can be left empty or deleted
  picture: `${process.env.PUBLIC_URL}/images/Imogen-Corson.png`,
  name: 'Imogen Corson',
  role: 'Technology, Business & Marketing Professional',
  openToWork: true,
  description:
    'I am a motivated, curious and adventurous professional with a multidisciplinary background spanning technology, business and marketing. My experience combines technical expertise and analytical thinking with commercial awareness, creativity and strong interpersonal skills. I thrive in diverse, multicultural environments and am equally confident working independently, collaborating with others and taking ownership of complex challenges. I approach new opportunities with an open mind and a genuine enthusiasm for learning. My professional interests extend beyond technology, with a particular interest in marketing, merchandising and licensing. I am keen to explore opportunities that allow me to combine my analytical, commercial and creative capabilities within an organisation that values collaboration, innovation and both professional and personal development.',
  resume: 'https://Imogen-Corson-CV.netlify.app/',
  social: {
    linkedin: 'https://www.linkedin.com/in/imogen-corson-846979106/',
    github: 'https://github.com/ImogenCorson/',
  },
}

const experience = [
  {
    id: 'role-1',
    role: 'Full Stack Data Engineer',
    company: 'HSBC',
    location: 'London, UK · Hybrid',
    logo: `${process.env.PUBLIC_URL}/Logos/HSBC-logo.png`,
    date: 'July 2021 – Present',
    description:
      'As a Full Stack Engineer at HSBC, I have developed extensive experience in enterprise-scale data engineering, deployment automation, project delivery and technical leadership within a global financial services environment. My primary responsibilities involve the ingestion and egress of large-scale data assets across UAT and prod environments, predominantly within wholesale banking, alongside exposure to retail banking data. I utilise proprietary technologies such as Juniper to facilitate efficient and reliable data movement between systems, alongside development and version control tools including IntelliJ IDEA, GitHub and PuTTY for code development, repository management and remote server operations. I have implemented CI/CD practices using Jenkins and Ansible to automate script deployments, streamline operational processes and improve deployment consistency. Throughout my employment, I have collaborated across multiple engineering teams, contributing to and leading complex technical projects of varying scope and duration, ranging from shorter-term initiatives to large-scale projects spanning up to a year. Taking on senior engineering responsibilities within these projects, I have provided technical direction, coordinated engineering activities and supported colleagues in the successful delivery of project objectives. Working within a globally distributed and multicultural environment, I have collaborated extensively with colleagues across China, India, Poland, Canada and other international locations. This has strengthened my ability to navigate linguistic and cultural differences, adapt my communication style and establish effective working relationships across geographical and organisational boundaries. This experience has further developed my technical expertise, leadership capabilities, cultural awareness and ability to take ownership of complex engineering initiatives within a highly regulated enterprise environment.',
    stack: [
      'Python',
      'SQL',
      'React',
      'TypeScript',
      'AI Literacy',
      'AI Governance',
    ],
  },
  {
    id: 'role-2',
    role: 'Data Engineer',
    company: 'FDM Group',
    location: 'London, UK · Hybrid',
    logo: `${process.env.PUBLIC_URL}/Logos/FDM-logo.png`,
    date: 'May 2021 – Present',
    description:
      'Following my masters, I joined FDM Group\'s graduate programme, specialising in the Data Engineering pathway. Through an intensive, structured training programme, I developed a strong technical foundation in software development, database management, cloud computing and big data engineering. My training encompassed a range of programming languages and technologies, including Python, SQL, Java, Unix, VBA, Microsoft Azure and advanced Microsoft Excel. I developed an understanding of fundamental data engineering principles, including data processing, querying, in-memory processing and statistical analysis, alongside web application design. Through practical exercises and end-to-end development projects, I gained experience in applying technical concepts to business-oriented challenges, strengthening my analytical and problem-solving capabilities. The programme also introduced me to industry-standard working practices, including the Software Development Life Cycle (SDLC), Agile methodologies and Scrum, fostering an understanding of collaborative and iterative project delivery. In addition to my technical training, I developed essential professional competencies in communication, presentation, teamwork and stakeholder engagement. This experience provided the foundations for my career in technology, equipping me with the technical knowledge, adaptability and professional confidence required to transition into a consultancy environment.',
    stack: [
      'SQL', 
      'Python',
      'Java',
      'Microsoft Azure',
      'Microsoft Excel',
      'VBA',
      'Unix',
      'Big Data',
      'Data Engineering',
      'Data Processing',
      'Data Analytics',
      'Statistical Analysis',
      'Web Application Design',
      'Cloud Computing',
      'Microsoft Office',
      'Analytical Skills',
      'Problem Solving',
      'Presentation Skills',
      'Professional Communication',
      'Project Delivery',
      'Software Development Life Cycle (SDLC)',
      'Agile Methodologies',
      'Scrum',
      'In-Memory Data Processing',
      'Teamwork',
],
  },
  {
    id: 'role-3',
    role: 'Marketing Apprentice',
    company: 'Kalicube',
    location: 'Remote',
    logo: `${process.env.PUBLIC_URL}/Logos/Kalicube-logo.png`,
    date: 'July 2020 – October 2020',
    description: `During my remote, voluntary apprenticeship, I gained practical experience in digital marketing, content creation, search engine optimisation (SEO) and social media management. My primary responsibilities involved transcribing and producing engaging summaries of podcast interviews with internationally recognised digital marketing experts, including Rand Fishkin, Aleyda Solis, Bill Slawski and Ryan Foland.

The technical nature of these discussions required independent research, analytical thinking and the ability to communicate complex industry concepts through accessible content.

I produced tailored promotional content across Twitter, Facebook and LinkedIn to encourage audience engagement, alongside utilising WordLift, an entity-based semantic SEO tool, to optimise web pages and improve search visibility.`,
    stack: [
      'SEO',
      'WordPress',
      'WordLift',
      'Transcription',
      'Social Media Management',
      'Content Creation',
      'Google Analytics',
      'Digital Research',
      'Copywriting',
      'Semantic SEO',
      'Analytical Thinking',
    ],
  },
  {
    id: 'role-4',
    role: 'Sales Advisor',
    company: 'The White Company',
    location: 'Newcastle upon Tyne, UK',
    logo: `${process.env.PUBLIC_URL}/Logos/TheWhiteCompany-logo.png`,
    date: 'October 2019 – January 2020',
    description:
      'During my employment as a Seasonal Sales Advisor at The White Company in Newcastle, I gained valuable experience in premium retail, customer relationship management, sales and stock control. Working within a fast-paced retail environment during the busy seasonal period, I consistently delivered a personalised and attentive customer experience in line with the company\'s high standards and luxury brand identity. My responsibilities included developing comprehensive product knowledge across clothing, home fragrances, homeware and seasonal collections, enabling me to provide informed recommendations and advice tailored to individual customer needs. I utilised Electronic Data Capture (EDC) systems to accurately record customer information and facilitate home delivery orders for products unavailable in-store, ensuring a seamless customer experience. I was also responsible for maintaining high standards of visual presentation, replenishing merchandise, monitoring stock levels and communicating inventory requirements to management to support effective stock control. Throughout my employment, I maintained a professional, enthusiastic and approachable demeanour, adapting my communication style to suit a diverse customer base. This role strengthened my interpersonal, organisational and consultative selling skills, alongside my ability to demonstrate commercial awareness, attention to detail and adaptability within a demanding retail environment.',
    stack: [
      'Sales',
      'Electronic Data Capture',
      'Customer satisfaction',
      'Retail',
      'Product/Service knowledge',
      'Target driven',
    ],
  },
  {
    id: 'role-5',
    role: 'Head bar & Staffing Managers Assistant',
    company: 'Newcastle Racecourse',
    location: 'Newcastle upon Tyne, UK',
    logo: `${process.env.PUBLIC_URL}/Logos/NewcastleRacecourse-logo.png`,
    date: 'July 2016 – October 2019',
    description:
      'During my employment at Newcastle Racecourse, I undertook a diverse range of responsibilities across hospitality, staff management, recruitment and administration. I primarily operated as Head Bar Supervisor on race days, overseeing bar operations, coordinating staff and ensuring a high standard of customer service in a fast-paced environment. I also provided hospitality services at private functions, including weddings and specialist events such as gin festivals. Recognised for my approachable nature, reliability and proactive attitude, I was personally selected by the Staffing Manager to provide additional recruitment and administrative support during my university summer breaks. My responsibilities included reviewing CVs, shortlisting suitable candidates for the next stage of recruitment, coordinating staffing allocations for large-scale race days, and maintaining detailed spreadsheets outlining staff placements, roles and supervisory responsibilities. I also assisted with general administrative duties, including managing correspondence, processing staff documentation and providing ongoing operational support to the Staffing Manager.',
    stack: [
      'Excel',
      'Delegation',
      'Operational Management',
      'Multitasking',
      'Problem Solving',
      'Team Leadership',
    ],
  },
]

const education = [
  {
    id: 'northumbria',
    type: 'University',
    qualification: 'MSc in Business with Marketing Management',
    institution: 'Northumbria University',
    logo: `${process.env.PUBLIC_URL}/Logos/NorthumbriaUniversity-logo.png`,
    date: '2019 – 2020',
    highlights: [
      'MSc with distinction',
      'Relevant modules: Global Consumers and Marketplaces',
      'NBS Masters Consultancy Project',
      'Programme rep for the Business with Marketing Management society',
    ],
  },
  {
    id: 'stirling',
    type: 'University',
    qualification: 'BSc (Hons) Environmental Geography',
    institution: 'University of Stirling',
    logo: `${process.env.PUBLIC_URL}/Logos/UniOfStirling-logo.png`,
    date: '2015 – 2019',
    highlights: [
      'Semester abroad at University of Alaska Fairbanks',
      'Relevant modules: Intro into Geographical Information Systems (GIS)',
      'Iceland Field Course',
      'Treasurer for the Snowsports society',
    ],
  },
]

const skills = [
  // skills can be added or removed
  // if there are no skills, Skills section won't show up
  'SQL',
  'UNIX',
  'Python',
  'Hive',
  'Hadoop',
  'Apache Spark',
  'Jira',
  'Confluence',
  'Agile Project Leadership',
  'Git',
  'CI/CD',
  'WordPress',
  'SEO',
  'IntelliJ IDEA',
  'Excel',
  'Slack',
  'Teams',
]

const interests = [
  {
    id: 'tennis',
    title: 'Tennis',
    icon: 'tennis',
    description:
      'I enjoy playing tennis both socially and competitively, representing my local club\' Ladies\' First Team in leagues across the North East. My achievements include winning the Mixed Doubles Plate three times and subsequently winning the Mixed Doubles Cup in 2026.',
  },
  {
    id: 'skiing',
    title: 'Skiing',
    icon: 'skiing',
    description:
      'Having skied for most of my life, I enjoy the combination of physical and mental challenges that the sport presents. Navigating unfamiliar ski areas requires spatial awareness, route planning and adaptability to changing conditions.',
  },
  {
    id: 'pottery',
    title: 'Pottery',
    icon: 'pottery',
    description:
      'I am fortunate to share my passion for pottery with my 97-year-old great-aunt, a sculptor and artist who encourages me to develop my own creations from concept to completion. It provides a wonderful creative outlet, allowing me to design and produce everything from functional ceramics to decorative ornaments and wall art.',
  },
  {
    id: 'travel',
    title: 'Travel & Culture',
    icon: 'globe',
    description:
      'I have been fortunate to travel extensively from a young age, both with family and through educational opportunities, and continue to enjoy discovering new destinations, immersing myself in different cultures and embracing local customs. Highlights of my travels include exploring China in 2025 and spending two weeks travelling across Italy by train.',
  },
]

const contact = {
  // email is optional - if left empty Contact section won't show up
  email: 'imogencorson@yahoo.co.uk',
}

export { header, about, experience, education, skills, interests, contact }
