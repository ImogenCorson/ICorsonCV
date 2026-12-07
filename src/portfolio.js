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
    'Motivated, adventurous and articulate professional',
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
    company: 'Company Name',
    logo: `${process.env.PUBLIC_URL}/Logos/HSBC-logo.png`,
    date: 'Start Date – Present',
    description:
      'Add a description of your current role here.',
    stack: ['Python', 'SQL', 'React', 'TypeScript'],
  },
  {
    id: 'role-2',
    role: 'Previous Job Title',
    company: 'Company Name',
    logo: `${process.env.PUBLIC_URL}/Logos/FDM-logo.png`,
    date: 'Start Date – End Date',
    description:
      'Add a description of your previous role here.',
    stack: ['Python', 'SQL'],
  },
  {
    id: 'role-3',
    role: 'Previous Job Title',
    company: 'Company Name',
    logo: `${process.env.PUBLIC_URL}/Logos/Kalicube-logo.png`,
    date: 'Start Date – End Date',
    description:
      'Add a description of your previous role here.',
    stack: ['Python', 'SQL'],
  },
]

const skills = [
  // skills can be added or removed
  // if there are no skills, Skills section won't show up
  'SQL',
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
]

const contact = {
  // email is optional - if left empty Contact section won't show up
  email: 'imogencorson@yahoo.co.uk',
}

export { header, about, experience, skills, contact }
