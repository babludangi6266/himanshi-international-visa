// A top-down airliner, nose pointing up, drawn in a 100 x 100 box.
export function PlaneShape() {
  return (
    <>
      <path d="M50 2C54 2 56 10 56 20L56 40L96 64L96 70L56 58L56 80L66 90L66 95L50 91L34 95L34 90L44 80L44 58L4 70L4 64L44 40L44 20C44 10 46 2 50 2Z" />
      <ellipse cx="28" cy="52" rx="3" ry="6.5" />
      <ellipse cx="72" cy="52" rx="3" ry="6.5" />
    </>
  );
}

export function Plane({ className, size = 48 }: { className?: string; size?: number }) {
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 100 100" fill="currentColor" aria-hidden="true">
      <PlaneShape />
    </svg>
  );
}
