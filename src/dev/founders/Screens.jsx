import { useRef, useState } from 'react'
import task from './images/task-detail.png'
import feed from './images/tasks.png'
import accepted from './images/approved.png'
import earnings from './images/earnings.png'
import review from './images/review.png'
import summary from './images/summary.png'
import home from './images/home.jpg'
import explore from './images/explore.jpg'
import community from './images/community.jpg'
import thread from './images/thread.jpg'
import website from './images/website.jpg'
import merchant from './images/merchant.jpg'
import clinic from './images/clinic.jpg'
import vet from './images/vet.jpg'
import admin from './images/admin.jpg'
import doova from './images/doova.png'
import pendoya from './images/pendoya.png'
import viewer from './images/viewer.png'
import levels from './images/levels.png'
import onboarding from './images/onboarding.jpg'
import store from './images/store.jpg'
import parcels from './images/parcels.jpg'
import tracking from './images/tracking.jpg'
import scan from './images/scan.jpg'
import discovery from './images/discovery.jpg'

const screens = {
  levels: [levels, 'Retired level screen with early access and experience points', 780, 1688],
  viewer: [viewer, 'Persistent image viewer with zoom and a close button', 390, 850],
  onboarding: [onboarding, 'Welcome to Pendoya with a choice to skip the introduction'],
  store: [store, 'Store categories and products for pets'],
  parcels: [parcels, 'Home showing separate deliveries for the same order'],
  tracking: [tracking, 'Parcel progress and delivery code'],
  scan: [scan, 'Scripted pet screening with an urgency check before upload'],
  discovery: [discovery, 'Clinic search with locations and available services'],
  task: [task, 'Task detail explaining who pays for accepted work', 693, 1449],
  feed: [feed, 'Task feed with time and pay per task', 688, 1449],
  accepted: [accepted, 'Simulated approval and earnings update', 693, 1449],
  earnings: [earnings, 'Staged earnings and withdrawal history', 693, 1449],
  review: [review, 'Creator reviewing a response flagged for completion time', 1280, 560],
  summary: [summary, 'Claude Haiku summary of three test responses', 1280, 636],
  home: [home, 'Private Home view with a selected pet and upcoming care'],
  explore: [explore, 'Explore grid in Community'],
  community: [community, 'Sample community questions and photo posts'],
  thread: [thread, 'A question with a nested reply'],
  website: [website, 'Pendoya informational website', 2880, 2000],
  merchant: [merchant, 'Merchant orders by payment and fulfilment status', 2880, 2000],
  clinic: [clinic, 'Clinic calendar across practitioners', 2880, 2000],
  vet: [vet, 'Veterinarian workspace for assigned visits', 2880, 2000],
  admin: [admin, 'Operations queue for delivery exceptions', 2880, 2000],
}

export function Brand({ product }) {
  return <img className={'fp-logo fp-mark-' + product.toLowerCase()}
    src={product === 'Doova' ? doova : pendoya} alt={product} />
}

function Screen({ name, device, eager }) {
  const [src, alt, width = 1000, height = 2040] = screens[name]
  const dialog = useRef(null)
  const [zoom, setZoom] = useState(false)
  return (
    <>
      <button className={'fp-screen ' + device} aria-label={'Enlarge ' + alt} aria-haspopup="dialog"
        onClick={() => {
          setZoom(false)
          dialog.current.showModal()
          dialog.current.querySelector('.fp-scroll').scrollTo(0, 0)
        }}>
        <img src={src} alt={alt} width={width} height={height} loading={eager ? 'eager' : 'lazy'} />
      </button>
      <dialog ref={dialog} aria-label={alt} className="fp-dialog" data-surface="light">
        <div>
          <button onClick={() => setZoom(!zoom)}>{zoom ? 'Fit image' : 'Actual size'}</button>
          <button onClick={() => dialog.current.close()}>Close ×</button>
        </div>
        <div className="fp-scroll" tabIndex={0} role="region" aria-label="Image detail" data-zoom={zoom}>
          <img src={src} alt={alt} loading="lazy" />
        </div>
      </dialog>
    </>
  )
}

export function Showcase({ variant, names, caption, eager = false }) {
  return (
    <figure className="fp-showcase">
      <div className={'fp-stage ' + variant}>
        {names.map(name => <Screen key={name} name={name} eager={eager}
          device={variant === 'board' ? 'flat' : name === 'summary' || variant.startsWith('desktop') ? 'laptop' : 'phone'} />)}
      </div>
      {caption && <figcaption>{caption} <span>Choose a screen to enlarge ↗</span></figcaption>}
    </figure>
  )
}
