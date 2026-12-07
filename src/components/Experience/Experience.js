import { experience } from '../../portfolio'
import './Experience.css'

const Experience = () => {
  if (!experience.length) return null

  return (
    <section id='experience' className='section experience'>
      <h2 className='section__title'>Experience</h2>

      <div className='experience__timeline'>
        {experience.map((job) => (
          <article className='experience__item' key={job.id}>
            <p className='experience__date'>{job.date}</p>

            <div className='experience__header'>

              {/* Temporary logo test */}
              <img
                src={job.logo}
                alt={`${job.company} logo`}
                className='experience__logo'
                style={{
                  width: '55px',
                  height: '55px',
                  border: '2px solid red',
                }}
              />

              <div className='experience__heading'>
                <h3 className='experience__role'>
                  {job.role}
                </h3>

                <h4 className='experience__company'>
                  {job.company}
                </h4>
              </div>
            </div>

            <p className='experience__description'>
              {job.description}
            </p>

            {job.stack && (
              <ul className='experience__stack'>
                {job.stack.map((technology) => (
                  <li
                    key={technology}
                    className='experience__stack-item'
                  >
                    {technology}
                  </li>
                ))}
              </ul>
            )}
          </article>
        ))}
      </div>
    </section>
  )
}

export default Experience