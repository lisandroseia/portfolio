import clsx from 'clsx'

import { Border } from '@/components/Border'
import { FadeIn, FadeInStagger } from '@/components/FadeIn'

export function List({
  children,
  className,
}: {
  children: React.ReactNode
  className?: string
}) {
  return (
    <FadeInStagger>
      <ul role="list" className={clsx('text-base text-neutral-600', className)}>
        {children}
      </ul>
    </FadeInStagger>
  )
}

export function ListItem({
  children,
  title,
  icon,
}: {
  children: React.ReactNode
  title?: string
  icon?: React.ReactNode
}) {
  return (
    <li className="group mt-10 first:mt-0">
      <FadeIn>
        <Border className="pt-10 group-first:pt-0 group-first:before:hidden group-first:after:hidden">
          {title && (
            <div className="flex items-start gap-4">
              {icon && (
                <span className="mt-0.5 flex h-10 w-10 flex-none items-center justify-center rounded-full bg-neutral-950 text-white">
                  {icon}
                </span>
              )}
              <div>
                <strong className="font-semibold text-neutral-950">
                  {title}.
                </strong>{' '}
                {children}
              </div>
            </div>
          )}
          {!title && children}
        </Border>
      </FadeIn>
    </li>
  )
}
