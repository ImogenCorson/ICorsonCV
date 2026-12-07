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
  // projects can be added an removed
  // if there are no projects, Projects section won't show up
  {
    name: 'Project 1',
    description:
      'Amet asperiores et impedit aliquam consectetur? Voluptates sed a nulla ipsa officia et esse aliquam',
    stack: ['SASS', 'TypeScript', 'React'],
    sourceCode: 'https://github.com',
    livePreview: 'https://github.com',
  },
  {
    name: 'Project 2',
    description:
      'Amet asperiores et impedit aliquam consectetur? Voluptates sed a nulla ipsa officia et esse aliquam',
    stack: ['SASS', 'TypeScript', 'React'],
    sourceCode: 'https://github.com',
    livePreview: 'https://github.com',
    image: 'https://github.githubassets.com/assets/GitHub-Logo-ee398b662d42.png',
  },
  {
    name: 'Project 3',
    description:
      'Amet asperiores et impedit aliquam consectetur? Voluptates sed a nulla ipsa officia et esse aliquam',
    stack: ['SASS', 'TypeScript', 'React'],
    sourceCode: 'https://github.com',
    livePreview: 'https://github.com',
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

export { header, about, projects, experience, skills, contact }
