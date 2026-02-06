export type ConfidenceLevel = 'high' | 'medium' | 'low';

export const confidenceConfig = {
  high: { color: 'bg-green-100 text-green-800 border-green-200', label: 'Confiance elevee', variant: 'default' as const },
  medium: { color: 'bg-orange-100 text-orange-800 border-orange-200', label: 'Confiance moyenne', variant: 'secondary' as const },
  low: { color: 'bg-red-100 text-red-800 border-red-200', label: 'Confiance faible', variant: 'destructive' as const },
};
