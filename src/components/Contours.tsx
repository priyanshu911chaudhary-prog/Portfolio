export function Contours({ className }: { className: string }) {
  return (
    <svg className={className} viewBox="0 0 800 520" fill="none" stroke="currentColor" aria-hidden="true">
      {Array.from({ length: 20 }, (_, i) => (
        <path key={i} transform={'translate(400 260) rotate(' + (i * 1.6) + ') scale(' + (1 - i * .023) + ')'}
          d="M-470 15C-475-140-320-124-237-223S-30-283 103-206 379-290 458-86 268 100 183 210-30 264-188 194-466 200-470 15Z" />
      ))}
    </svg>
  )
}
