
import GitHubIcon from '@material-ui/icons/GitHub'
import LinkedInIcon from '@material-ui/icons/LinkedIn'
import { about } from '../../portfolio'
import './About.css'

const About = () => {
  const { name, role, description, resume, social, picture, openToWork } = about

  return (
    <div className='about center'>
      <div className='about__header'>
        {picture && (
          <img
            src={picture}
            alt={name}
            className='about__picture'
          />
        )}

        <div className='about__intro'>

          {/* Open to new opportunities indicator */}
          {openToWork && (
            <div className='availability-status'>
              <span className='availability-dot' />
              <span>Open to new opportunities</span>
            </div>
          )}

          {name && (
            <h1>
              Hello, I&apos;m <span className='about__name'>{name}.</span>
            </h1>
          )}

          {role && <h2 className='about__role'>{role}</h2>}

          <p className='about__desc'>{description && description}</p>
        </div>
      </div>

      <div className='about__contact center'>
        {resume && (
          <a href={resume} target='_blank' rel='noopener noreferrer'>
            <span type='button' className='btn btn--outline'>
              View CV
            </span>
          </a>
        )}

        {social && (
          <>
            {social.github && (
              <a
                href={social.github}
                aria-label='github'
                className='link link--icon'
              >
                <GitHubIcon />
              </a>
            )}

            {social.linkedin && (
              <a
                href={social.linkedin}
                aria-label='linkedin'
                className='link link--icon'
              >
                <LinkedInIcon />
              </a>
            )}
          </>
        )}
      </div>
    </div>
  )
}

export default About
