'use client';

type ProcessingOverlayProps = {
  visible?: boolean;
  toolTitle?: string;
  message?: string;
  progress?: number;
};

export function ProcessingOverlay({
  visible = true,
  toolTitle,
  message = 'Getting Ready',
  progress,
}: ProcessingOverlayProps) {
  if (!visible) return null;

  const label = toolTitle ? `Preparing ${toolTitle}…` : message;
  const size = 120;
  const stroke = 6;
  const radius = (size - stroke) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset =
    progress !== undefined ? circumference - (progress / 100) * circumference : circumference * 0.25;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-white/80 backdrop-blur-sm"
      role="status"
      aria-live="polite"
      aria-label={label}
    >
      <div className="flex flex-col items-center gap-5">
        <div className="relative" style={{ width: size, height: size }}>
          <svg width={size} height={size} className="-rotate-90">
            <circle
              cx={size / 2}
              cy={size / 2}
              r={radius}
              fill="none"
              stroke="var(--border)"
              strokeWidth={stroke}
            />
            <circle
              cx={size / 2}
              cy={size / 2}
              r={radius}
              fill="none"
              stroke="var(--primary)"
              strokeWidth={stroke}
              strokeLinecap="round"
              strokeDasharray={circumference}
              strokeDashoffset={offset}
              className={progress === undefined ? 'animate-[dash_1.4s_ease-in-out_infinite]' : 'transition-[stroke-dashoffset] duration-300'}
            />
          </svg>
          {progress !== undefined && (
            <span className="absolute inset-0 flex items-center justify-center text-lg font-bold text-[var(--primary)]">
              {Math.round(progress)}%
            </span>
          )}
        </div>
        <p className="text-base font-semibold tracking-wide text-[var(--text)]">{label}</p>
      </div>
    </div>
  );
}
