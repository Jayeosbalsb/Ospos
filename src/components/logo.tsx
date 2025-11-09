export function Logo() {
  return (
    <svg
      width="40"
      height="40"
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="text-primary"
    >
      <rect width="40" height="40" rx="8" fill="currentColor" />
      <path
        d="M12 12H28V18H12V12Z"
        fill="hsl(var(--primary-foreground))"
      />
      <path
        d="M12 22H20V28H12V22Z"
        fill="hsl(var(--primary-foreground))"
        fillOpacity="0.7"
      />
      <path
        d="M22 22H28V28H22V22Z"
        fill="hsl(var(--primary-foreground))"
        fillOpacity="0.5"
      />
    </svg>
  );
}
