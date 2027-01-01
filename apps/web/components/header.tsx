import { Slash } from 'lucide-react';
import { OrganizationSwitcher } from './organization-switcher';
import { ProfileButton } from './profile-button';
import { ability } from '@/auth/auth';
import { Separator } from './ui/separator';
import { ThemeSwitcher } from './theme/theme-switcher';

export default async function Header() {
  const permissions = await ability();

  return (
    <header className="mx-auto flex max-w-[1200px] items-center justify-between border-b pb-2">
      <div className="flex items-center gap-3">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-6 w-6"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            d="M12 4v16m8-8H4"
          />
        </svg>

        <Slash className="size-3 -rotate-[24deg] text-border" />

        <OrganizationSwitcher />

        {permissions?.can('get', 'Project') && <p>Projects</p>}
      </div>

      <div className="flex items-center gap-4">
        <ThemeSwitcher />
        <Separator orientation="vertical" className="h-5" />
        <ProfileButton />
      </div>
    </header>
  );
}
