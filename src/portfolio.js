
const header = {
  // all the properties are optional - can be left empty or deleted
  homepage: 'https://imogen-corson-cv.netlify.app/',
  title: 'IC.',
}

const about = {
  // all the properties are optional - can be left empty or deleted
  picture: `${process.env.PUBLIC_URL}/images/Imogen-Corson.png`,
  name: 'Imogen Corson',
  role: 'Full Stack Data Engineer',
  description:
    'Motivated, adventurous and articulate professional who is confident working in a diverse environment. Happy to work individually or collaboratory as part of a larger team',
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
    logo: `${process.env.PUBLIC_URL}/Logos/HSBC-logo.png`,
    date: 'July 2021 – Present',
    description:
      'Add a description of your current role here.',
    stack: [
      'Python',
      'SQL',
      'React',
      'TypeScript',
    ],
  },
  {
    id: 'role-2',
    role: 'Data Engineer',
    company: 'FDM Group',
    logo: `${process.env.PUBLIC_URL}/Logos/FDM-logo.png`,
    date: 'May 2021 – Present',
    description:
      'Add a description of your previous role here.',
    stack: [
      'Python',
      'SQL',
    ],
  },
  {
    id: 'role-3',
    role: 'Marketing Apprentice',
    company: 'Kalicube',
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
    logo: `${process.env.PUBLIC_URL}/Logos/NewcastleRacecourse-logo.png`,
    date: 'July 2016 – October 2019',
    description:
      'During my employment at Newcastle Racecourse, I undertook a diverse range of responsibilities across hospitality, staff management, recruitment and administration. I primarily operated as Head Bar Supervisor on race days, overseeing bar operations, coordinating staff and ensuring a high standard of customer service in a fast-paced environment. I also provided hospitality services at private functions, including weddings and specialist events such as gin festivals. Recognised for my approachable nature, reliability and proactive attitude, I was personally selected by the Staffing Manager to provide additional recruitment and administrative support during my university summer breaks. My responsibilities included reviewing CVs, shortlisting suitable candidates for the next stage of recruitment, coordinating staffing allocations for large-scale race days, and maintaining detailed spreadsheets outlining staff placements, roles and supervisory responsibilities. I also assisted with general administrative duties, including managing correspondence, processing staff documentation and providing ongoing operational support to the Staffing Manager.',
    stack: [
      'Excel',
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
      'I enjoy playing tennis as a way to stay active, improve my technique and unwind.',
  },
  {
    id: 'skiing',
    title: 'Skiing',
    icon: 'skiing',
    description:
      'I enjoy spending time in the mountains, exploring new ski resorts and challenging myself on the slopes.',
  },
  {
    id: 'pottery',
    title: 'Pottery',
    icon: 'pottery',
    description:
      'I enjoy working with clay, exploring my creativity and creating unique handmade pieces.',
  },
  {
    id: 'reading',
    title: 'Reading',
    icon: 'book',
    description:
      'I enjoy discovering new perspectives through fiction and non-fiction.',
  },
  {
    id: 'outdoors',
    title: 'Hiking & Outdoors',
    icon: 'mountain',
    description:
      'I love exploring new trails and spending time surrounded by nature.',
  },
  {
    id: 'photography',
    title: 'Photography',
    icon: 'camera',
    description:
      'I enjoy capturing everyday moments, landscapes and interesting details.',
  },
  {
    id: 'travel',
    title: 'Travel & Culture',
    icon: 'globe',
    description:
      'Exploring new places and experiencing different cultures.',
  },
  {
    id: 'cooking',
    title: 'Cooking',
    icon: 'food',
    description:
      'I enjoy experimenting with new recipes and trying different cuisines.',
  },
  {
    id: 'creative',
    title: 'Creative Projects',
    icon: 'palette',
    description:
      'I enjoy exploring creative ideas and learning new practical skills.',
  },
]

const contact = {
  // email is optional - if left empty Contact section won't show up
  email: 'imogencorson@yahoo.co.uk',
}

export { header, about, experience, education, skills, interests, contact }
