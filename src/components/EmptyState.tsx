import type { ReactNode } from 'react';

interface EmptyStateProps {
  icon: ReactNode;
  title: string;
  description: string;
  action?: ReactNode;
}

export function EmptyState({ icon, title, description, action }: EmptyStateProps) {
  return (
    <div className="text-center py-16">
      <div className="flex justify-center mb-4">{icon}</div>
      <h2 className="text-2xl font-bold text-amber-900 mb-2">{title}</h2>
      <p className="text-amber-700 mb-4">{description}</p>
      {action && <div>{action}</div>}
    </div>
  );
}
