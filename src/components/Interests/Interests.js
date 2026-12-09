import SkiingIcon from '@material-ui/icons/AcUnit
import MenuBookIcon from '@material-ui/icons/MenuBook'
import TerrainIcon from '@material-ui/icons/Terrain'
import CameraAltIcon from '@material-ui/icons/CameraAlt'
import PublicIcon from '@material-ui/icons/Public'
import RestaurantIcon from '@material-ui/icons/Restaurant'
import PaletteIcon from '@material-ui/icons/Palette'
import FavoriteBorderIcon from '@material-ui/icons/FavoriteBorder'
import { interests } from '../../portfolio'
import './Interests.css'

const icons = {
  book: MenuBookIcon,
  mountain: TerrainIcon,
  camera: CameraAltIcon,
  globe: PublicIcon,
  food: RestaurantIcon,
  palette: PaletteIcon,
}

const Interests = () => {
  if (!interests.length) return null

  return (
    <section className='section interests' id='interests'>
      <h2 className='section__title'>
        Interests &amp; Hobbies
      </h2>

      <p className='interests__intro'>
        A little more about me beyond my professional life.
      </p>

      <ul className='interests__grid'>
        {interests.map((interest) => {
          const Icon = icons[interest.icon] || FavoriteBorderIcon

          return (
            <li key={interest.id} className='interests__item'>
              <div className='interests__icon' aria-hidden='true'>
                <Icon />
              </div>

              <div className='interests__content'>
                <h3 className='interests__title'>
                  {interest.title}
                </h3>

                <p className='interests__description'>
                  {interest.description}
                </p>
              </div>
            </li>
          )
        })}
      </ul>
    </section>
  )
}

export default Interests
