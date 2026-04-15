'use client';

interface EmptyStateProps {
  message?: string;
  icon?: string;
}

/**
 * EmptyState — Shows a placeholder in the result panel before user calculates.
 * Prevents the jarring empty white space that makes tools look broken.
 */
export default function EmptyState({
  message = 'Enter values to see your results',
  icon = 'fi fi-rr-calculator',
}: EmptyStateProps) {
  return (
    <div className="empty-state">
      <div className="empty-state-icon">
        <i className={icon} />
      </div>
      <p className="empty-state-text">{message}</p>
    </div>
  );
}
