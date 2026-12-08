import { education } from '../../portfolio'
import './Education.css'

const Education = () => {
  if (!education.length) return null

  return (
    <section id='education' className='section education'>
      <h2 className='section__title'>Education</h2>

      <div className='education__grid'>
        {education.map((item) => (
          <article className='education__card' key={item.id}>

            <div className='education__icon'>
              {item.type === 'University' ? (
                <SchoolIcon />
              ) : (
                <MenuBookIcon />
              )}
            </div>

{item.logo && (
  <div className='education__logo'>
    <img
      src={item.logo}
      alt={`${item.institution} logo`}
    />
  </div>
)}

            <p className='education__type'>
              {item.type}
            </p>

            <h3 className='education__qualification'>
              {item.qualification}
            </h3>

            <p className='education__institution'>
              {item.institution}
            </p>

            <p className='education__date'>
              {item.date}
            </p>

            {item.grade && (
              <p className='education__grade'>
                {item.grade}
              </p>
            )}

          </article>
        ))}
      </div>
    </section>
  )
}

export default Education
