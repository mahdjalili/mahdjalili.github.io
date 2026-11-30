'use client';

import BlurFade from '@/components/magicui/blur-fade';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import type {
  WorkExperienceItem,
  WorkRole,
  WorkSubsidiary
} from '@/data/resume';
import { cn } from '@/lib/utils';
import { ArrowUpRight, ChevronRight } from 'lucide-react';
import Link from 'next/link';
import {
  startTransition,
  unstable_ViewTransition as ViewTransition,
  useCallback,
  useId,
  useState
} from 'react';

function getCompanyInitials(name: string): string {
  const words = name
    .replace(/\|.*$/, '')
    .trim()
    .split(/\s+/)
    .filter(Boolean);

  if (words.length === 0) {
    return '?';
  }

  if (words.length === 1) {
    return words[0].slice(0, 2).toUpperCase();
  }

  return `${words[0][0]}${words[1][0]}`.toUpperCase();
}

function formatPeriod(start: string, end?: string): string {
  return `${start} - ${end ?? 'Present'}`;
}

function normalizeDirectRoles(item: WorkExperienceItem): readonly WorkRole[] {
  if (item.roles && item.roles.length > 0) {
    return item.roles;
  }

  if (item.subsidiaries && item.subsidiaries.length > 0 && item.title) {
    return [
      {
        title: item.title,
        start: item.start,
        end: item.end,
        description: item.description
      }
    ];
  }

  return [];
}

function isGroupedWorkItem(item: WorkExperienceItem): boolean {
  return (
    (item.subsidiaries !== undefined && item.subsidiaries.length > 0) ||
    (item.roles !== undefined && item.roles.length > 0)
  );
}

interface CompanyAvatarProps {
  logoUrl?: string;
  name: string;
  size: 'parent' | 'subsidiary';
}

function CompanyAvatar({ logoUrl, name, size }: CompanyAvatarProps) {
  const hasLogo = Boolean(logoUrl);

  return (
    <Avatar
      className={cn(
        'border shrink-0',
        size === 'parent' ? 'size-12' : 'size-8',
        hasLogo
          ? 'bg-background dark:bg-foreground'
          : 'bg-muted text-foreground/80'
      )}
    >
      {hasLogo ? (
        <AvatarImage src={logoUrl} alt={name} className="object-contain" />
      ) : null}
      <AvatarFallback
        className={cn(
          'font-semibold tracking-tight bg-muted text-foreground/80',
          size === 'parent' ? 'text-xs' : 'text-[10px]'
        )}
      >
        {getCompanyInitials(name)}
      </AvatarFallback>
    </Avatar>
  );
}

interface ExternalCompanyLinkProps {
  href?: string;
  name: string;
}

function ExternalCompanyLink({ href, name }: ExternalCompanyLinkProps) {
  if (!href) {
    return null;
  }

  const isExternal = href.startsWith('http');

  return (
    <Link
      href={href}
      target={isExternal ? '_blank' : undefined}
      rel={isExternal ? 'noopener noreferrer' : undefined}
      aria-label={`Visit ${name} website`}
      className="relative z-10 inline-flex size-5 items-center justify-center rounded-sm text-muted-foreground/70 transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1"
    >
      <ArrowUpRight className="size-3.5" aria-hidden="true" />
    </Link>
  );
}

interface BadgeRowProps {
  badges?: readonly string[];
}

function BadgeRow({ badges }: BadgeRowProps) {
  if (!badges || badges.length === 0) {
    return null;
  }

  return (
    <span className="inline-flex flex-wrap items-center gap-1">
      {badges.map((badge) => (
        <Badge
          variant="secondary"
          className="align-middle text-[10px] font-medium px-1.5 py-0.5 leading-none"
          key={badge}
        >
          {badge}
        </Badge>
      ))}
    </span>
  );
}

interface ExpandableDescriptionProps {
  id: string;
  isExpanded: boolean;
  description?: string;
}

function ExpandableDescription({
  id,
  isExpanded,
  description
}: ExpandableDescriptionProps) {
  if (!description || !isExpanded) {
    return null;
  }

  return (
    <ViewTransition enter="work-reveal" exit="work-collapse" default="none">
      <div
        id={id}
        className="pt-2 text-xs sm:text-sm leading-relaxed text-muted-foreground text-pretty"
      >
        {description}
      </div>
    </ViewTransition>
  );
}

interface DirectRoleRowProps {
  role: WorkRole;
  isLast: boolean;
  isExpanded: boolean;
  onToggle: () => void;
}

function DirectRoleRow({
  role,
  isLast,
  isExpanded,
  onToggle
}: DirectRoleRowProps) {
  const panelId = useId();
  const hasDescription = Boolean(role.description);

  return (
    <ViewTransition>
      <li
        className={cn(
          'relative pl-16 pt-1.5',
          isLast ? 'pb-0' : 'pb-2.5'
        )}
      >
        <span
          aria-hidden="true"
          className="pointer-events-none absolute left-6 top-0 h-[20px] w-px bg-border"
        />
        {!isLast ? (
          <span
            aria-hidden="true"
            className="pointer-events-none absolute left-6 top-[20px] bottom-0 w-px bg-border"
          />
        ) : null}
        <span
          aria-hidden="true"
          className={cn(
            'pointer-events-none absolute left-[20px] top-[15.5px] z-10 size-[9px] rounded-full border-[1.5px] transition-colors duration-200',
            isExpanded
              ? 'border-foreground bg-foreground'
              : 'border-muted-foreground/55 bg-background'
          )}
        />

        <div className="group/row relative -mx-2 rounded-md px-2 py-1 transition-colors hover:bg-muted/40">
          <div className="flex flex-col gap-y-0.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-x-3">
            <div className="flex min-w-0 items-center gap-x-1.5">
              {hasDescription ? (
                <button
                  type="button"
                  onClick={onToggle}
                  aria-expanded={isExpanded}
                  aria-controls={panelId}
                  className="inline-flex min-w-0 items-center gap-x-1 text-left font-medium leading-snug text-xs sm:text-sm text-foreground focus-visible:outline-none after:absolute after:inset-0 after:rounded-md focus-visible:after:ring-2 focus-visible:after:ring-ring"
                >
                  <span className="break-words">{role.title}</span>
                  <ChevronRight
                    aria-hidden="true"
                    className={cn(
                      'size-3.5 shrink-0 text-muted-foreground/70 transition-all duration-200 ease-out group-hover/row:translate-x-0.5 group-hover/row:text-foreground',
                      isExpanded ? 'rotate-90 text-foreground' : 'rotate-0'
                    )}
                  />
                </button>
              ) : (
                <span className="font-medium leading-snug text-xs sm:text-sm text-foreground break-words">
                  {role.title}
                </span>
              )}
              <BadgeRow badges={role.badges} />
            </div>
            <div className="shrink-0 text-xs tabular-nums text-muted-foreground sm:text-right">
              {formatPeriod(role.start, role.end)}
            </div>
          </div>
          {role.location ? (
            <div className="mt-0.5 text-[11px] text-muted-foreground">
              {role.location}
            </div>
          ) : null}
        </div>

        <ExpandableDescription
          id={panelId}
          isExpanded={isExpanded}
          description={role.description}
        />
      </li>
    </ViewTransition>
  );
}

interface SubsidiaryRowProps {
  subsidiary: WorkSubsidiary;
  isLast: boolean;
  isExpanded: boolean;
  onToggle: () => void;
  expandedIds: ReadonlySet<string>;
  onToggleKey: (key: string) => void;
  keyPrefix: string;
}

function SubsidiaryRow({
  subsidiary,
  isLast,
  isExpanded,
  onToggle,
  expandedIds,
  onToggleKey,
  keyPrefix
}: SubsidiaryRowProps) {
  const panelId = useId();
  const hasDescription = Boolean(subsidiary.description);
  const hasNestedRoles = Boolean(subsidiary.roles && subsidiary.roles.length > 0);

  return (
    <ViewTransition>
      <li
        className={cn(
          'relative pl-10 sm:pl-11 pt-1.5',
          isLast ? 'pb-0' : 'pb-3'
        )}
      >
        <span
          aria-hidden="true"
          className="pointer-events-none absolute left-6 top-0 h-6 w-4 sm:w-5 rounded-bl-[10px] border-b border-l border-border"
        />
        {!isLast ? (
          <span
            aria-hidden="true"
            className="pointer-events-none absolute left-6 top-0 bottom-0 w-px bg-border"
          />
        ) : null}

        <div className="flex items-start gap-3">
          <div className="relative z-10 mt-0.5 shrink-0">
            <CompanyAvatar
              logoUrl={subsidiary.logoUrl}
              name={subsidiary.company}
              size="subsidiary"
            />
          </div>

          <div className="min-w-0 flex-1">
            <div className="group/row relative -mx-2 rounded-md px-2 py-1 transition-colors hover:bg-muted/40">
              <div className="flex flex-col gap-y-0.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-x-3">
                <div className="flex min-w-0 flex-wrap items-center gap-x-1.5 gap-y-1">
                  <h4 className="min-w-0 font-semibold leading-snug text-xs sm:text-sm text-foreground">
                    {hasDescription ? (
                      <button
                        type="button"
                        onClick={onToggle}
                        aria-expanded={isExpanded}
                        aria-controls={panelId}
                        className="inline-flex min-w-0 items-center gap-x-1 text-left focus-visible:outline-none after:absolute after:inset-0 after:rounded-md focus-visible:after:ring-2 focus-visible:after:ring-ring"
                      >
                        <span className="break-words">{subsidiary.company}</span>
                        <ChevronRight
                          aria-hidden="true"
                          className={cn(
                            'size-3.5 shrink-0 text-muted-foreground/70 transition-all duration-200 ease-out group-hover/row:translate-x-0.5 group-hover/row:text-foreground',
                            isExpanded ? 'rotate-90 text-foreground' : 'rotate-0'
                          )}
                        />
                      </button>
                    ) : (
                      <span className="break-words">{subsidiary.company}</span>
                    )}
                  </h4>
                  <Badge
                    variant="secondary"
                    className="px-1.5 py-0.5 text-[10px] font-medium leading-none text-muted-foreground"
                  >
                    Subsidiary
                  </Badge>
                  <BadgeRow badges={subsidiary.badges} />
                  <ExternalCompanyLink
                    href={subsidiary.href}
                    name={subsidiary.company}
                  />
                </div>
                <div className="shrink-0 text-xs tabular-nums text-muted-foreground sm:text-right">
                  {formatPeriod(subsidiary.start, subsidiary.end)}
                </div>
              </div>
              <div className="mt-0.5 font-sans text-xs text-muted-foreground">
                {subsidiary.title}
              </div>
            </div>

            <ExpandableDescription
              id={panelId}
              isExpanded={isExpanded}
              description={subsidiary.description}
            />

            {hasNestedRoles && subsidiary.roles ? (
              <ul className="mt-2 space-y-2 border-l border-border pl-3">
                {subsidiary.roles.map((role) => {
                  const roleKey = `${keyPrefix}::role::${role.title}::${role.start}`;
                  const roleExpanded = expandedIds.has(roleKey);
                  return (
                    <li key={roleKey} className="text-xs">
                      <div className="flex flex-col gap-y-0.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-x-2">
                        {role.description ? (
                          <button
                            type="button"
                            onClick={() => onToggleKey(roleKey)}
                            aria-expanded={roleExpanded}
                            className="inline-flex items-center gap-1 text-left font-medium text-foreground hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-sm"
                          >
                            <span>{role.title}</span>
                            <ChevronRight
                              aria-hidden="true"
                              className={cn(
                                'size-3 text-muted-foreground transition-transform duration-200',
                                roleExpanded ? 'rotate-90' : 'rotate-0'
                              )}
                            />
                          </button>
                        ) : (
                          <span className="font-medium text-foreground">
                            {role.title}
                          </span>
                        )}
                        <span className="shrink-0 text-[11px] tabular-nums text-muted-foreground">
                          {formatPeriod(role.start, role.end)}
                        </span>
                      </div>
                      <ExpandableDescription
                        id={`${roleKey}-panel`}
                        isExpanded={roleExpanded}
                        description={role.description}
                      />
                    </li>
                  );
                })}
              </ul>
            ) : null}
          </div>
        </div>
      </li>
    </ViewTransition>
  );
}

interface WorkGroupCardProps {
  item: WorkExperienceItem;
  expandedIds: ReadonlySet<string>;
  onToggleKey: (key: string) => void;
}

function WorkGroupCard({ item, expandedIds, onToggleKey }: WorkGroupCardProps) {
  const directRoles = normalizeDirectRoles(item);
  const subsidiaries = item.subsidiaries ?? [];
  const totalChildren = directRoles.length + subsidiaries.length;
  const hasSubsidiaries = subsidiaries.length > 0;

  return (
    <article className="flex flex-col">
      <div className="relative flex items-start gap-4 pb-3">
        {totalChildren > 0 ? (
          <span
            aria-hidden="true"
            className="pointer-events-none absolute left-6 top-12 bottom-0 w-px bg-border"
          />
        ) : null}
        <div className="relative z-10 shrink-0">
          <CompanyAvatar
            logoUrl={item.logoUrl}
            name={item.company}
            size="parent"
          />
        </div>
        <div className="min-w-0 flex-1 pt-0.5">
          <div className="flex flex-col gap-y-0.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-x-3">
            <div className="flex min-w-0 flex-wrap items-center gap-x-1.5 gap-y-1">
              <h3 className="font-semibold leading-snug text-xs sm:text-sm text-foreground break-words">
                {item.company}
              </h3>
              <BadgeRow badges={item.badges} />
              <ExternalCompanyLink href={item.href} name={item.company} />
            </div>
            <div className="shrink-0 text-xs sm:text-sm tabular-nums text-muted-foreground sm:text-right">
              {formatPeriod(item.start, item.end)}
            </div>
          </div>
          <p className="mt-0.5 text-xs text-muted-foreground">
            {hasSubsidiaries
              ? `Parent Company · ${item.location}`
              : item.location}
          </p>
        </div>
      </div>

      {totalChildren > 0 ? (
        <ol className="relative flex flex-col">
          {directRoles.map((role, index) => {
            const roleKey = `${item.company}::direct::${role.title}::${role.start}`;
            const isLast = index === totalChildren - 1;
            return (
              <DirectRoleRow
                key={roleKey}
                role={role}
                isLast={isLast}
                isExpanded={expandedIds.has(roleKey)}
                onToggle={() => onToggleKey(roleKey)}
              />
            );
          })}
          {subsidiaries.map((subsidiary, index) => {
            const subKey = `${item.company}::sub::${subsidiary.company}::${subsidiary.start}`;
            const isLast = directRoles.length + index === totalChildren - 1;
            return (
              <SubsidiaryRow
                key={subKey}
                subsidiary={subsidiary}
                isLast={isLast}
                isExpanded={expandedIds.has(subKey)}
                onToggle={() => onToggleKey(subKey)}
                expandedIds={expandedIds}
                onToggleKey={onToggleKey}
                keyPrefix={subKey}
              />
            );
          })}
        </ol>
      ) : null}
    </article>
  );
}

interface StandaloneWorkCardProps {
  item: WorkExperienceItem;
  isExpanded: boolean;
  onToggle: () => void;
}

function StandaloneWorkCard({
  item,
  isExpanded,
  onToggle
}: StandaloneWorkCardProps) {
  const panelId = useId();
  const hasDescription = Boolean(item.description);

  return (
    <article className="flex items-start gap-4">
      <div className="shrink-0">
        <CompanyAvatar
          logoUrl={item.logoUrl}
          name={item.company}
          size="parent"
        />
      </div>
      <div className="min-w-0 flex-1">
        <div className="group/row relative -mx-2 rounded-md px-2 py-0.5 transition-colors hover:bg-muted/40">
          <div className="flex flex-col gap-y-0.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-x-3">
            <div className="flex min-w-0 flex-wrap items-center gap-x-1.5 gap-y-1">
              <h3 className="min-w-0 font-semibold leading-snug text-xs sm:text-sm text-foreground">
                {hasDescription ? (
                  <button
                    type="button"
                    onClick={onToggle}
                    aria-expanded={isExpanded}
                    aria-controls={panelId}
                    className="inline-flex min-w-0 items-center gap-x-1 text-left focus-visible:outline-none after:absolute after:inset-0 after:rounded-md focus-visible:after:ring-2 focus-visible:after:ring-ring"
                  >
                    <span className="break-words">{item.company}</span>
                    <ChevronRight
                      aria-hidden="true"
                      className={cn(
                        'size-3.5 shrink-0 text-muted-foreground/70 transition-all duration-200 ease-out group-hover/row:translate-x-0.5 group-hover/row:text-foreground',
                        isExpanded ? 'rotate-90 text-foreground' : 'rotate-0'
                      )}
                    />
                  </button>
                ) : (
                  <span className="break-words">{item.company}</span>
                )}
              </h3>
              <BadgeRow badges={item.badges} />
              <ExternalCompanyLink href={item.href} name={item.company} />
            </div>
            <div className="shrink-0 text-xs sm:text-sm tabular-nums text-muted-foreground sm:text-right">
              {formatPeriod(item.start, item.end)}
            </div>
          </div>
          {item.title ? (
            <div className="mt-0.5 font-sans text-xs text-muted-foreground">
              {item.title}
            </div>
          ) : null}
        </div>

        <ExpandableDescription
          id={panelId}
          isExpanded={isExpanded}
          description={item.description}
        />
      </div>
    </article>
  );
}

interface WorkExperienceListProps {
  items: readonly WorkExperienceItem[];
  baseDelay?: number;
}

export function WorkExperienceList({
  items,
  baseDelay = 0.32
}: WorkExperienceListProps) {
  const [expandedIds, setExpandedIds] = useState<ReadonlySet<string>>(
    () => new Set()
  );

  const handleToggleKey = useCallback((key: string) => {
    startTransition(() => {
      setExpandedIds((prev) => {
        const next = new Set(prev);
        if (next.has(key)) {
          next.delete(key);
        } else {
          next.add(key);
        }
        return next;
      });
    });
  }, []);

  return (
    <div className="flex flex-col gap-y-5">
      {items.map((work, index) => {
        const grouped = isGroupedWorkItem(work);
        const standaloneKey = `${work.company}::standalone::${work.start}`;

        return (
          <ViewTransition key={work.company}>
            <div>
              <BlurFade delay={baseDelay + index * 0.05}>
                {grouped ? (
                  <WorkGroupCard
                    item={work}
                    expandedIds={expandedIds}
                    onToggleKey={handleToggleKey}
                  />
                ) : (
                  <StandaloneWorkCard
                    item={work}
                    isExpanded={expandedIds.has(standaloneKey)}
                    onToggle={() => handleToggleKey(standaloneKey)}
                  />
                )}
              </BlurFade>
            </div>
          </ViewTransition>
        );
      })}
    </div>
  );
}
