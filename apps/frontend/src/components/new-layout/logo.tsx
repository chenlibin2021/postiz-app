'use client';

export const Logo = () => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="60"
      height="60"
      viewBox="0 0 60 60"
      fill="none"
      className="mt-[8px] min-w-[60px] min-h-[60px]"
    >
      <rect x="2" y="2" width="56" height="56" rx="14" fill="#612BD3" />
      <path
        d="M44.5 21.5A17 17 0 1 0 47 30"
        stroke="white"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <path
        d="M40 19.5L46 20.5L45 14.5"
        stroke="white"
        strokeWidth="4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M23.5 22V38M36.5 22V38M23.5 30H36.5"
        stroke="white"
        strokeWidth="4"
        strokeLinecap="round"
      />
    </svg>
  );
};
