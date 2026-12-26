export const LOGO_TIP_PATH =
  "M32 5.58 L41.61 23.72 L32.53 26.76 L32 25.23 L31.33 27.16 L18.24 31.55 Z";

export const LOGO_BODY_PATH =
  "M16.85 34.17 L30.5 29.59 L27.81 37.38 L12.41 42.54 Z M33.19 28.69 L42.58 25.55 L45.68 31.4 L35.32 34.87 Z M11.05 45.11 L29.82 38.83 L36.68 38.83 L35.97 36.76 L46.63 33.19 L49.73 39.05 L6.61 53.49 Z M5.23 56.11 L23.85 49.87 L19.86 58.42 L4 58.42 Z M29.82 47.87 L50.7 40.87 L60 58.42 L44.14 58.42 L39.22 47.87 Z";

const HOME_BLADE_ROOF_PATH =
  "M68.0 201.0L304.7 122.2L200.0 28.0L20.0 190.0L68.0 190.0Z";

const HOME_BLADE_BODY_PATH =
  "M332.1 190.0L380.0 190.0L367.1 178.4ZM68.0 261.0L353.4 166.1L318.4 134.6L68.0 217.8ZM164.0 305.9L68.0 337.8L68.0 364.0L164.0 364.0ZM227.3 268.0L332.0 233.2L332.0 190.0L68.0 277.8L68.0 321.0L164.0 289.0L164.0 268.0ZM332.0 364.0L332.0 250.0L236.0 282.0L236.0 364.0Z";

export function BrandLogo({
  onLight = false,
  className = "h-6 w-6",
}: {
  onLight?: boolean;
  className?: string;
}) {
  return (
    <svg viewBox="0 0 64 64" fill="none" aria-hidden="true" className={className}>
      <path d={LOGO_TIP_PATH} fill={onLight ? "#0e7490" : "#00e5ff"} />
      <path d={LOGO_BODY_PATH} fill={onLight ? "#101418" : "#f4f8fa"} />
    </svg>
  );
}

export function HomeBladeIcon({
  onLight = false,
  className = "h-[18px] w-[18px]",
}: {
  onLight?: boolean;
  className?: string;
}) {
  return (
    <svg viewBox="0 0 400 400" fill="none" aria-hidden="true" className={className}>
      <path d={HOME_BLADE_ROOF_PATH} fill={onLight ? "#0e7490" : "#00e5ff"} />
      <path d={HOME_BLADE_BODY_PATH} fill={onLight ? "#101418" : "#f4f8fa"} />
    </svg>
  );
}
