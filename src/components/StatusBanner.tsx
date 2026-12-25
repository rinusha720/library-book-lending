interface StatusBannerProps {
  variant: 'info' | 'error' | 'success';
  message: string;
  onDismiss?: () => void;
}

export function StatusBanner({
  variant,
  message,
  onDismiss,
}: StatusBannerProps) {
  const role = variant === 'error' ? 'alert' : 'status';

  return (
    <div className={`banner banner--${variant}`} role={role}>
      <span>{message}</span>
      {onDismiss && (
        <button
          type="button"
          className="banner__close"
          onClick={onDismiss}
          aria-label="Dismiss message"
        >
          ×
        </button>
      )}
    </div>
  );
}

export default StatusBanner;