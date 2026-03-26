import { withEdition } from '@/react/portainer/feature-flags/withEdition';
import { withHideOnExtension } from '@/react/hooks/withHideOnExtension';

// Upgrade banner is hidden in ai@proedge
export const UpgradeBEBannerWrapper = withHideOnExtension(
  withEdition(() => null, 'CE')
);
