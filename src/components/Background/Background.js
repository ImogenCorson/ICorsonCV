import './Background.css'

const Background = () => {
  return (
    <div className='background-art' aria-hidden='true'>
      <svg
        viewBox='0 0 360 900'
        preserveAspectRatio='none'
        xmlns='http://www.w3.org/2000/svg'
      >
        <path
          d='M0 0 H145
          C155 90 55 110 75 210
          C90 290 190 320 95 410
          C30 470 110 530 135 620
          C165 710 75 770 95 900
          H0 Z'
          fill='var(--shape-1)'
        />

        <path
          d='M0 0 H190
          C220 100 105 125 120 220
          C135 310 225 340 140 430
          C80 500 155 560 175 650
          C200 740 125 800 140 900
          H0 Z'
          fill='var(--shape-2)'
          opacity='.85'
        />

        <path
          d='M0 0 H235
          C265 100 155 145 165 235
          C175 330 270 360 185 455
          C125 530 205 590 225 680
          C245 770 175 830 190 900
          H0 Z'
          fill='var(--shape-3)'
          opacity='.75'
        />

        <path
          d='M0 0 H275
          C310 100 205 155 210 245
          C215 340 305 380 230 475
          C175 550 245 620 265 700
          C285 790 225 840 235 900
          H0 Z'
          fill='var(--shape-4)'
          opacity='.65'
        />
      </svg>
    </div>
  )
}

export default Background
export default Background