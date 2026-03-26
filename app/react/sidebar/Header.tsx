import { ChevronsLeft, ChevronsRight } from 'lucide-react';
import clsx from 'clsx';

import { Link } from '@@/Link';

import AiproedgeLogo from './aiproedge_logo.svg?c';
import AiproedgeIcon from './aiproedge_icon.svg?c';
import { useSidebarState } from './useSidebarState';
import styles from './Header.module.css';

interface Props {
  logo?: string;
}

export function Header({ logo: customLogo }: Props) {
  const { toggle, isOpen } = useSidebarState();

  return (
    <div className="flex">
      <div
        className={clsx('pr-5 w-full flex flex-wrap', {
          'justify-center': !isOpen,
        })}
      >
        <Link
          to="portainer.home"
          data-cy="portainerSidebar-homeImage"
          className="text-2xl text-[var(--sidebar-text-color)] no-underline hover:text-[var(--sidebar-text-color)] hover:no-underline focus:text-[var(--sidebar-text-color)] focus:no-underline focus:outline-none"
        >
          <Logo customLogo={customLogo} isOpen={isOpen} />
        </Link>
        {isOpen && customLogo && (
          <div
            className={clsx(
              'space-x-1 pt-3 text-[9.4px] uppercase tracking-[.28em]',
              'text-[var(--sidebar-text-muted-color)]',
              'th-dark:text-gray-warm-6'
            )}
          >
            <span className="font-medium">Powered by</span>
            <span className="font-semibold">ai@proedge</span>
          </div>
        )}
      </div>

      <button
        type="button"
        onClick={() => toggle()}
        className={clsx(
          styles.collapseBtn,
          'flex h-6 w-6 items-center justify-center rounded border-0',
          'transition-all duration-200',
          'text-sm text-[var(--sidebar-toggle-text)]',
          'bg-[var(--sidebar-toggle-bg)] hover:bg-[var(--sidebar-item-hover-bg)]',
          'absolute',
          { '-right-[10px]': !isOpen, 'right-6': isOpen }
        )}
        aria-label="Toggle Sidebar"
        title="Toggle Sidebar"
      >
        {isOpen ? <ChevronsLeft /> : <ChevronsRight />}
      </button>
    </div>
  );
}

function Logo({
  customLogo,
  isOpen,
}: {
  customLogo?: string;
  isOpen: boolean;
}) {
  if (customLogo) {
    return (
      <img
        src={customLogo}
        className={clsx('img-responsive', styles.logo, {
          '!max-h-[27px]': !isOpen,
        })}
        alt="Logo"
      />
    );
  }

  if (!isOpen) {
    return (
      <AiproedgeIcon
        width={32}
        height={32}
        aria-label="ai@proedge"
      />
    );
  }

  return (
    <AiproedgeLogo
      width={164}
      height={36}
      aria-label="ai@proedge"
    />
  );
}
