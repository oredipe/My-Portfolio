import refills from '../assets/onehealth-refills.png'
import dimensions from '../imageSizes.json'
import Shot from './Shot.jsx'

// Only the inline device screens use reduced sources. Above 600px keep the approved originals.
const compact = import.meta.glob('../assets/compact/*.webp', { eager: true, import: 'default' })
function sources(key, phone = false) {
  const name = key.split('/').pop()
  const src = compact[`../assets/compact/${name}.webp`]
  if (!src) return {}
  const original = name === 'onehealth-refills' ? refills : `${import.meta.env.BASE_URL}images/mock/${name}.webp`
  const width = name === 'onehealth-refills' ? 780 : dimensions[key][0]
  return {
    srcSet: `${src} ${phone ? 288 : 832}w, ${original} ${width}w`,
    sizes: phone ? '(max-width: 600px) 24vw, 780px' : '(max-width: 600px) 71vw, 1800px',
  }
}

// Each case study shown on the device it was designed for. Screens are cropped from the case study images.
const devices = {
  onehealthng: { tone: 'green', laptop: 'mock/onehealth-ops', phones: ['refills'] },
  'casha-business': { tone: 'lime', phones: ['mock/casha-0', 'mock/casha-1', 'mock/casha-2'] },
  iwello: { tone: 'lilac', laptop: 'mock/iwello-web' },
  reelcruit: { tone: 'navy', laptop: 'mock/reelcruit-web' },
  qshelter: { tone: 'blue', laptop: 'mock/qshelter-web' },
  naijafxrates: { tone: 'amber', phones: ['mock/naijafx-0', 'mock/naijafx-1'] },
  zygomed: { tone: 'sky', laptop: 'mock/zygomed-web', phones: ['mock/zygomed-phone'] },
  'sociall-ai': { tone: 'plum', laptop: 'mock/sociall-web', phones: ['mock/sociall-1'] },
}

export default function Devices({ slug, fallback, eager = false }) {
  const d = devices[slug]
  if (!d) return <Shot k={fallback} alt="" />
  const kind = d.laptop && d.phones ? 'combo' : d.laptop ? 'laptop-only' : 'phones-only'
  return (
    <div className={`stage stage-${d.tone} stage-${kind} stage-n${d.phones ? d.phones.length : 0}`}>
      {d.laptop && (
        <div className="dev-laptop">
          <div className="dev-screen"><Shot eager={eager} k={d.laptop} {...sources(d.laptop)} alt="" /></div>
          <div className="dev-base" />
        </div>
      )}
      {d.phones && d.phones.map((k, i) => (
        <div key={k} className={`dev-phone dev-phone-${i}`}>
          {k === 'refills' ? (
            <img className="shot refill-screen" src={refills} {...sources('mock/onehealth-refills', true)} width="780" height="1688"
              loading={eager ? 'eager' : 'lazy'} decoding="async" alt="" />
          ) : <Shot eager={eager} k={k} {...sources(k, true)} alt="" />}
        </div>
      ))}
    </div>
  )
}
