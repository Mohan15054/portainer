import { ReactNode } from 'react';

import { FeatureId } from '@/react/portainer/feature-flags/enums';

export interface Props {
  featureId: FeatureId;
  showIcon?: boolean;
  className?: string;
  children?: (isLimited: boolean) => ReactNode;
}

export function BEFeatureIndicator({
  featureId,
  children = () => null,
  showIcon = true,
  className = '',
}: Props) {
  // Business Edition indicators are hidden in ai@proedge
  return <>{children(false)}</>;
}
