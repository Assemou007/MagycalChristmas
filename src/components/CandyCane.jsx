export default function CandyCane({ className = "" }) {
  return (
    <svg
      viewBox="0 0 60 110"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M22 100 V48 C22 26 38 18 50 28"
        fill="none"
        stroke="#fff8e9"
        strokeWidth="12"
        strokeLinecap="round"
      />
      <path
        d="M22 100 V48 C22 26 38 18 50 28"
        fill="none"
        stroke="#b32032"
        strokeWidth="12"
        strokeLinecap="round"
        strokeDasharray="5 7"
      />
      <path
        d="M22 100 V48 C22 26 38 18 50 28"
        fill="none"
        stroke="rgba(0, 0, 0, 0.16)"
        strokeWidth="1"
        strokeLinecap="round"
      />
    </svg>
  );
}
