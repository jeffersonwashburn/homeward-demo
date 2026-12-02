import type { ReactNode } from "react";

type IconProps = { className?: string };

function base(path: ReactNode, props: IconProps) {
  return (
    <svg
      className={props.className}
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {path}
    </svg>
  );
}

export function IconHome(props: IconProps) {
  return base(
    <>
      <path d="M3 11.5 12 4l9 7.5" />
      <path d="M5 10v9a1 1 0 0 0 1 1h4v-6h4v6h4a1 1 0 0 0 1-1v-9" />
    </>,
    props
  );
}

export function IconSend(props: IconProps) {
  return base(
    <>
      <path d="M22 2 11 13" />
      <path d="M22 2 15 22l-4-9-9-4 20-7Z" />
    </>,
    props
  );
}

export function IconPayroll(props: IconProps) {
  return base(
    <>
      <rect x="2" y="6" width="20" height="14" rx="2" />
      <path d="M2 10h20" />
      <path d="M6 15h4" />
    </>,
    props
  );
}

export function IconLending(props: IconProps) {
  return base(
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M9 9h.01M15 15h.01M15 9 9 15" />
    </>,
    props
  );
}

export function IconProfile(props: IconProps) {
  return base(
    <>
      <circle cx="12" cy="8" r="4" />
      <path d="M4 20c1.5-4 5-6 8-6s6.5 2 8 6" />
    </>,
    props
  );
}

export function IconChevronRight(props: IconProps) {
  return base(<path d="m9 18 6-6-6-6" />, props);
}

export function IconChevronLeft(props: IconProps) {
  return base(<path d="m15 18-6-6 6-6" />, props);
}

export function IconCheck(props: IconProps) {
  return base(<path d="M20 6 9 17l-5-5" />, props);
}

export function IconCopy(props: IconProps) {
  return base(
    <>
      <rect x="9" y="9" width="12" height="12" rx="2" />
      <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
    </>,
    props
  );
}

export function IconBank(props: IconProps) {
  return base(
    <>
      <path d="M3 10h18" />
      <path d="M12 3 3 10h18Z" />
      <path d="M5 10v9M19 10v9M9 10v9M15 10v9" />
    </>,
    props
  );
}

export function IconWallet(props: IconProps) {
  return base(
    <>
      <path d="M3 7h15a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h13" />
      <circle cx="16" cy="13" r="1.5" />
    </>,
    props
  );
}

export function IconSplit(props: IconProps) {
  return base(
    <>
      <path d="M12 3v5" />
      <path d="M12 8c0 4-5 3-5 7v6" />
      <path d="M12 8c0 4 5 3 5 7v6" />
    </>,
    props
  );
}

export function IconCash(props: IconProps) {
  return base(
    <>
      <rect x="2" y="6" width="20" height="12" rx="2" />
      <circle cx="12" cy="12" r="3" />
    </>,
    props
  );
}
