import AcUnitIcon from '@material-ui/icons/AcUnit'
import SportsTennisIcon from '@material-ui/icons/SportsTennis'
import SvgIcon from '@material-ui/core/SvgIcon'
import MenuBookIcon from '@material-ui/icons/MenuBook'
import TerrainIcon from '@material-ui/icons/Terrain'
import CameraAltIcon from '@material-ui/icons/CameraAlt'
import PublicIcon from '@material-ui/icons/Public'
import RestaurantIcon from '@material-ui/icons/Restaurant'
import PaletteIcon from '@material-ui/icons/Palette'
import FavoriteBorderIcon from '@material-ui/icons/FavoriteBorder'
import { interests } from '../../portfolio'
import './Interests.css'

const PotteryIcon = () => (
  <SvgIcon>
    <path d='M8 2h8v2h-2v3c0 2 6 4 6 9 0 3-2 6-4 6H8c-2 0-4-3-4-6 0-5 6-7 6-9V4H8Z' />
    <path
      d='M5 14h14M5 17h14'
      stroke='var(--shape-1)'
      strokeWidth='1.3'
      fill='none'
    />
  </SvgIcon>
)

const icons = {
  skiing: AcUnitIcon,
  tennis: SportsTennisIcon,
  pottery: PotteryIcon,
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
