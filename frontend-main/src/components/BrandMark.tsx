import type { CSSProperties } from 'react';

interface Props {
  size?: CSSProperties['width'];
  className?: string;
  style?: CSSProperties;
  title?: string;
}

/** Outlined version of the upright Georgia “w.” wordmark, independent of installed fonts. */
export default function BrandMark({ size = '1em', className, style, title }: Props) {
  return <svg className={className} data-brand-mark="workmate" viewBox="0 0 64 48" width={size} height={size} fill="currentColor" aria-hidden={title ? undefined : true} aria-label={title} role={title ? 'img' : undefined} focusable="false" style={{ display: 'inline-block', flexShrink: 0, verticalAlign: 'middle', ...style }}>
    <g transform="translate(6 35) scale(.024 -.024)">
      <path d="M1782 919Q1736 912 1697 888.5Q1658 865 1631 801Q1561 630 1519 525Q1477 420 1401 222Q1385 181 1362.5 109Q1340 37 1327-9H1132L880 671L644-9H451Q350 264 292 414.5Q234 565 137 812Q119 859 75.5 886Q32 913-14 919V992H600V919Q566 916 519 903Q472 890 472 868Q472 858 474.5 850.5Q477 843 483 823Q510 745 557 621.5Q604 498 667 334L889 992H1087L1340 312Q1398 466 1429.5 554.5Q1461 643 1509 783Q1516 804 1517.5 820.5Q1519 837 1518 842Q1518 860 1500 874.5Q1482 889 1457 898Q1432 907 1408.5 912Q1385 917 1369 919V992H1782Z" />
      <path transform="translate(1620)" d="M534 166Q534 87 475.5 29Q417-29 337-29Q256-29 197.5 28.5Q139 86 139 166Q139 246 197.5 304.5Q256 363 337 363Q417 363 475.5 304Q534 245 534 166Z" />
    </g>
  </svg>;
}
