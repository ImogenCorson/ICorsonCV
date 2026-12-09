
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
      'SQL',
      'Unix',
      'Python',
      'Jenkins',
      'Ansible',
      'CI/CD',
      'GitHub',
      'IntelliJ IDEA',
      'PuTTY',
      'Jira',
      'Confluence',
      'AI Literacy',
      'AI Governance',
      'Deployment Automation',
      'Technical Leadership',
      'Project Delivery',
      'Cross-Cultural Communication',
    ],
  },
  {
    id: 'role-2',
    role: 'Data Engineer',
    company: 'FDM Group',
    location: 'London, UK · Hybrid',
    logo: `${process.env.PUBLIC_URL}/Logos/FDM-logo.png`,
    date: 'May 2021 – Present',
    description: 'Following my master\'s degree, I joined FDM Group\'s graduate programme, specialising in Data Engineering. Through structured technical training, I developed a foundation in software development, database management, cloud computing and big data engineering. My training encompassed Python, SQL, Java, Unix, VBA, Microsoft Azure and advanced Excel, alongside data processing, statistical analysis and web application design. Practical exercises and end-to-end projects enabled me to apply these skills to business-oriented challenges. The programme also introduced me to the Software Development Life Cycle (SDLC), Agile methodologies and Scrum, whilst strengthening my professional communication, presentation and problem-solving skills. This experience established the technical and professional foundations for my subsequent consultancy career.',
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
      'Team',
],
  },
  {
    id: 'role-3',
    role: 'Marketing Apprentice',
    company: 'Kalicube',
    location: 'Remote',
    logo: `${process.env.PUBLIC_URL}/Logos/Kalicube-logo.png`,
    date: 'July 2020 – October 2020',
    description: `During my remote marketing apprenticeship, I gained practical experience in digital marketing, content creation, search engine optimisation (SEO) and social media management. I transcribed and produced engaging summaries of podcast interviews with internationally recognised digital marketing experts, including Rand Fishkin, Aleyda Solis, Bill Slawski and Ryan Foland. The technical nature of these discussions required independent research and the ability to communicate complex industry concepts through accessible content. I also created tailored promotional content for Twitter, Facebook and LinkedIn to attract new listeners and encourage audience engagement, alongside using WordLift, an entity-based semantic SEO tool, to optimise web pages and enhance search visibility.`,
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
      'Slack',
    ],
  },
  {
    id: 'role-4',
    role: 'Seasonal Sales Advisor',
    company: 'The White Company',
    location: 'Newcastle upon Tyne, UK',
    logo: `${process.env.PUBLIC_URL}/Logos/TheWhiteCompany-logo.png`,
    date: 'October 2019 – January 2020',
    description:
      'As a Seasonal Sales Advisor at The White Company, I developed experience in premium retail, consultative selling, customer relationship management and stock control. I delivered personalised customer service in line with the company\'s luxury brand identity, using detailed product knowledge across clothing, home fragrances, homeware and seasonal collections to provide informed recommendations. My responsibilities included using Electronic Data Capture (EDC) systems to record customer information and facilitate home delivery orders, maintaining visual presentation standards, replenishing merchandise and monitoring stock availability. This role strengthened my understanding of consumer behaviour, brand representation and commercial awareness, alongside my interpersonal and organisational skills.',
    stack: [
      'Consultative Selling',
      'Customer Relationship Management',
      'Consumer Awareness',
      'Brand Representation',
      'Stock Control',
      'Product Knowledge',
      'Electronic Data Capture',
      'Customer Service',
      'Commercial Awareness',
    ],
  },
  {
    id: 'role-5',
    role: 'Head Bar Supervisor & Staffing Assistant',
    company: 'Newcastle Racecourse',
    location: 'Newcastle upon Tyne, UK',
    logo: `${process.env.PUBLIC_URL}/Logos/NewcastleRacecourse-logo.png`,
    date: 'July 2016 – October 2019',
    description:
      'At Newcastle Racecourse, I undertook responsibilities across hospitality, staff supervision, recruitment and administration. As Head Bar Supervisor on race days, I coordinated staff, oversaw bar operations and maintained high standards of customer service. I also provided hospitality services at weddings and specialist events. Recognised for my reliability, initiative and interpersonal skills, I was personally selected by the Staffing Manager to provide recruitment and administrative support during my university summer breaks. My responsibilities included screening CVs, shortlisting candidates, coordinating staffing allocations for large-scale events, maintaining workforce planning spreadsheets and processing staff documentation. This experience established an early foundation in leadership, organisation and operational management.',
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
      'Graduated with distinction',
      'Relevant module: Global Consumers and Marketplaces',
      'Newcastle Business School Master\'s Consultancy Project',
      'Programme Representative for the Business with Marketing Management society',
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
      'Semester abroad at the University of Alaska Fairbanks',
      'Relevant module: Introduction to Geographic Information Systems (GIS)',
      'Academic field course in Iceland',
      'Treasurer of the Snowsports Society',
    ],
  },
]


const skills = [
  {
    category: 'Technical & Analytical',
    items: [
      'Data Engineering',
      'Data Analytics',
      'SQL',
      'Python',
      'Microsoft Excel',
      'Big Data',
      'Apache Spark',
      'Hadoop',
      'Hive',
      'Unix',
      'Git & GitHub',
      'CI/CD & Deployment Automation',
      'Microsoft Azure',
    ],
  },
  {
    category: 'Marketing & Commercial',
    items: [
      'Digital Marketing',
      'Commercial Awareness',
      'Consumer Behaviour',
      'SEO',
      'WordPress',
      'Content Creation',
      'Social Media Management',
      'Brand Representation',
      'Customer Relationship Management',
    ],
  },
  {
    category: 'Leadership & Professional',
    items: [
      'Project Leadership',
      'Team Leadership',
      'Project Delivery',
      'Cross-Cultural Communication',
      'Analytical Thinking',
      'Problem Solving',
      'Agile Methodologies',
      'Presentation Skills',
    ],
  },
]

const interests = [
  {
    id: 'tennis',
    title: 'Tennis',
    icon: 'tennis',
    description:
      'I enjoy playing tennis both socially and competitively, representing my local club\'s Ladies\' First Team in leagues across the North East. My achievements include winning the Mixed Doubles Plate three times and subsequently winning the Mixed Doubles Cup in 2026.',
  },
  {
    id: 'skiing',
    title: 'Skiing',
    icon: 'skiing',
    description:
      'Having skied for most of my life, I enjoy the sense of adventure and the physical and mental challenges the sport presents. I particularly enjoy exploring unfamiliar ski areas, developing my technique and experiencing new mountain environments.',
  },
  {
    id: 'pottery',
    title: 'Pottery',
    icon: 'pottery',
    description:
      'I am fortunate to share my passion for pottery with my great-aunt, a sculptor and artist who encourages me to develop my own creations from concept to completion. It provides a wonderful creative outlet, allowing me to design and produce everything from functional ceramics to decorative ornaments and wall art.',
  },
  {
    id: 'travel',
    title: 'Travel & Culture',
    icon: 'globe',
    description:
      'Having travelled extensively from a young age, I enjoy discovering new destinations, immersing myself in different cultures and experiencing local customs. Highlights of my travels include exploring China in 2025 and spending two weeks travelling across Italy by train. My semester studying in Alaska also provided a memorable opportunity to experience life in a different part of the world.',
  },
]

const contact = {
  // email is optional - if left empty Contact section won't show up
  email: 'imogencorson@yahoo.co.uk',
}

export { header, about, experience, education, skills, interests, contact }
