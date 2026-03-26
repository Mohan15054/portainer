import _ from 'lodash';
import { Tag, Activity } from 'lucide-react';
import clsx from 'clsx';

import { stripProtocol } from '@/react/common/string-utils';
import { isoDateFromTimestamp } from '@/portainer/filters/filters';
import {
  type Environment,
  PlatformType,
} from '@/react/portainer/environments/types';
import {
  getDashboardRoute,
  getPlatformType,
  isEdgeEnvironment,
} from '@/react/portainer/environments/utils';
import type { TagId } from '@/portainer/tags/types';
import { useTags } from '@/portainer/tags/queries';

import { EdgeIndicator } from '@@/EdgeIndicator';
import { EnvironmentStatusBadge } from '@@/EnvironmentStatusBadge';
import { Link } from '@@/Link';

import { EnvironmentIcon } from './EnvironmentIcon';
import { EnvironmentStats } from './EnvironmentStats';
import { EngineVersion } from './EngineVersion';
import { EnvironmentTypeTag } from './EnvironmentTypeTag';
import { EnvironmentBrowseButtons } from './EnvironmentBrowseButtons';
import { EditButtons } from './EditButtons';
import { AgentDetails } from './AgentDetails';
import styles from './EnvironmentItem.module.css';

interface Props {
  environment: Environment;
  groupName?: string;
  onClickBrowse(): void;
  onClickDisconnect(): void;
  isActive: boolean;
}

export function EnvironmentItem({
  environment,
  onClickBrowse,
  onClickDisconnect,
  groupName,
  isActive,
}: Props) {
  const isEdge = isEdgeEnvironment(environment.Type);
  const snapshotTime = getSnapshotTime(environment);
  const tags = useEnvironmentTagNames(environment.TagIds);
  const dashboardRoute = getDashboardRoute(environment);

  return (
    <div
      role="listitem"
      className={clsx(styles.card, { [styles.cardActive]: isActive })}
    >
      {/* ── Card Header ─────────────────────────────── */}
      <div className={styles.header}>
        <div className={styles.iconWrapper}>
          <EnvironmentIcon
            type={environment.Type}
            containerEngine={environment.ContainerEngine}
          />
        </div>
        <div className={styles.nameSection}>
          <div className={styles.nameRow}>
            {dashboardRoute.to ? (
              // eslint-disable-next-line jsx-a11y/click-events-have-key-events, jsx-a11y/no-static-element-interactions
              <span onClick={onClickBrowse}>
                <Link
                  to={dashboardRoute.to}
                  params={dashboardRoute.params}
                  className={clsx(styles.name, 'no-link')}
                  data-cy="home-endpointLink"
                >
                  {environment.Name}
                </Link>
              </span>
            ) : (
              <span className={styles.name}>{environment.Name}</span>
            )}
            {/* Edit / settings icons */}
            <EditButtons environment={environment} />
          </div>

          <div className={styles.badgeRow}>
            {isEdge ? (
              <EdgeIndicator environment={environment} showLastCheckInDate />
            ) : (
              <EnvironmentStatusBadge status={environment.Status} />
            )}
            <EnvironmentTypeTag environment={environment} />
          </div>
        </div>
      </div>

      <div className={styles.divider} />

      {/* ── Card Body ───────────────────────────────── */}
      <div className={styles.body}>
        {!isEdge && environment.URL && (
          <div className={styles.metaUrl} title={environment.URL}>
            {stripProtocol(environment.URL)}
          </div>
        )}

        <div className={styles.metaRow}>
          <EngineVersion environment={environment} />
          {!isEdge && snapshotTime && (
            <span className="vertical-center gap-1 small text-muted">
              <Activity className="icon icon-xs" aria-hidden="true" />
              {snapshotTime}
            </span>
          )}
        </div>

        {groupName && (
          <div className="small text-muted">
            <span className="font-semibold">Group:</span> {groupName}
          </div>
        )}

        <div className="small text-muted vertical-center gap-1 flex-wrap">
          <Tag className="icon icon-xs flex-shrink-0" aria-hidden="true" />
          <span>{tags}</span>
        </div>

        <AgentDetails environment={environment} />
      </div>

      {/* ── Stats ───────────────────────────────────── */}
      <div className={styles.statsSection}>
        <EnvironmentStats environment={environment} />
      </div>

      {/* ── Card Footer / Actions ───────────────────── */}
      <div className={styles.footer}>
        <EnvironmentBrowseButtons
          environment={environment}
          onClickBrowse={onClickBrowse}
          onClickDisconnect={onClickDisconnect}
          isActive={isActive}
        />
      </div>
    </div>
  );
}

function useEnvironmentTagNames(tagIds?: TagId[]) {
  const tagsQuery = useTags({
    select: (tags) => {
      if (!tagIds) {
        return [];
      }
      return _.compact(
        tagIds
          .map((id) => tags.find((tag) => tag.ID === id))
          .map((tag) => tag?.Name)
      );
    },
    enabled: !!tagIds && tagIds.length > 0,
  });

  const { data: tags, isLoading } = tagsQuery;

  if (tags && tags.length > 0) {
    return tags.join(', ');
  }

  if (isLoading) {
    return 'Loading tags...';
  }

  return 'No tags';
}

function getSnapshotTime(environment: Environment) {
  const platform = getPlatformType(environment.Type);

  switch (platform) {
    case PlatformType.Docker:
      return environment.Snapshots.length > 0
        ? isoDateFromTimestamp(environment.Snapshots[0].Time)
        : null;
    case PlatformType.Kubernetes:
      return environment.Kubernetes.Snapshots &&
        environment.Kubernetes.Snapshots.length > 0
        ? isoDateFromTimestamp(environment.Kubernetes.Snapshots[0].Time)
        : null;
    default:
      return null;
  }
}
