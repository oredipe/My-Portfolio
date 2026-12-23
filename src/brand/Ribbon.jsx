export default function Ribbon({ className }) {
  return (
    <svg className={className} viewBox="-210 -154 420 308" aria-hidden="true">
      {Array.from({length: 61}, (_,i) =>
        <ellipse key={i} cx={i * 3 - 90} cy="0" rx="60" ry="118"
          transform={`rotate(-23) rotate(${i*3} ${i*3-90} 0)`} />)}
    </svg>
  )
}
