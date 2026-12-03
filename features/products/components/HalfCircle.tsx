export default function HalfCircle({
  className,
  ...props
}: React.ComponentProps<"svg">) {
  return (
    <svg
      width="100"
      height="50"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      viewBox="0 0 100 50"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      {...props}
    >
      <path
        d="M 10 50 A 40 40 0 0 1 90 50"
        stroke="currentColor"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}
