'use client';

import Link from 'next/link';
import { useState } from 'react';
import { Menu, X, ShoppingCart, User } from 'lucide-react';
import * as DropdownMenu from '@radix-ui/react-dropdown-menu';
import { UserDataType } from '@/lib/types';
import { logout } from '@/app/action/auth.action';

export function Header({
  userData,
  token,
}: {
  userData: UserDataType | null;
  token: string | null;
}) {
  const [isOpen, setIsOpen] = useState(false);

  const isLoggedIn = Boolean(token && userData);

  const handleLogout = async () => {
    await logout();
  };

  const avatarContent = isLoggedIn ? (
    userData?.image ? (
      <img
        src={userData.image}
        alt='Profile'
        className='w-full h-full object-cover'
      />
    ) : (
      <span className='text-lg font-semibold text-primary-foreground'>
        {userData?.username?.[0]?.toUpperCase() ?? 'U'}
      </span>
    )
  ) : (
    <User className='w-5 h-5 text-foreground' />
  );

  return (
    <header className='fixed top-0 w-full bg-background/95 backdrop-blur-sm border-b border-border z-50'>
      <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
        <div className='flex justify-between items-center h-16'>
          {/* Logo */}
          <Link href='/' className='flex items-center gap-2'>
            <div className='w-8 h-8 bg-primary rounded-sm flex items-center justify-center'>
              <span className='text-primary-foreground font-serif text-lg font-bold'>
                A
              </span>
            </div>
            <span className='font-serif text-xl font-bold text-foreground hidden sm:inline'>
              Antique & Vintage
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className='hidden md:flex gap-8'>
            <Link
              href='/'
              className='text-foreground hover:text-accent transition-colors'
            >
              Home
            </Link>
            <Link
              href='/shop'
              className='text-foreground hover:text-accent transition-colors'
            >
              Shop
            </Link>
            <a
              href='#about'
              className='text-foreground hover:text-accent transition-colors'
            >
              About
            </a>
            <a
              href='#contact'
              className='text-foreground hover:text-accent transition-colors'
            >
              Contact
            </a>
          </nav>

          {/* Right side icons */}
          <div className='flex items-center gap-4'>
            <Link
              href='/cart'
              className='p-2 hover:bg-muted rounded-lg transition-colors'
            >
              <ShoppingCart className='w-5 h-5 text-foreground' />
            </Link>

            {/* Profile section */}
            <DropdownMenu.Root>
              <DropdownMenu.Trigger asChild>
                <button className='w-8 h-8 rounded-full overflow-hidden border border-border hover:border-accent transition-colors flex items-center justify-center bg-muted'>
                  {avatarContent}
                </button>
              </DropdownMenu.Trigger>

              <DropdownMenu.Content
                side='bottom'
                align='end'
                className='mt-2 w-52 bg-background border border-border rounded-md shadow-lg py-2 z-50'
              >
                {isLoggedIn ? (
                  <>
                    <div className='px-4 py-2 border-b border-border text-sm text-muted-foreground'>
                      Signed in as{' '}
                      <span className='font-medium text-foreground'>
                        {userData?.username ?? 'User'}
                      </span>
                    </div>
                    <DropdownMenu.Item asChild>
                      <Link
                        href='/profile'
                        className='block px-4 py-2 text-foreground hover:bg-muted transition-colors'
                      >
                        Profile
                      </Link>
                    </DropdownMenu.Item>
                    <DropdownMenu.Item asChild>
                      <Link
                        href='/settings'
                        className='block px-4 py-2 text-foreground hover:bg-muted transition-colors'
                      >
                        Settings
                      </Link>
                    </DropdownMenu.Item>
                    <DropdownMenu.Separator className='my-1 border-t border-border' />
                    <DropdownMenu.Item
                      onSelect={handleLogout}
                      className='block px-4 py-2 text-red-500 hover:bg-muted transition-colors cursor-pointer'
                    >
                      Logout
                    </DropdownMenu.Item>
                  </>
                ) : (
                  <>
                    <DropdownMenu.Item asChild>
                      <Link
                        href='/auth/login'
                        className='block px-4 py-2 text-foreground hover:bg-muted transition-colors'
                      >
                        Login
                      </Link>
                    </DropdownMenu.Item>
                    <DropdownMenu.Item asChild>
                      <Link
                        href='/auth/signup'
                        className='block px-4 py-2 text-foreground hover:bg-muted transition-colors'
                      >
                        Signup
                      </Link>
                    </DropdownMenu.Item>
                  </>
                )}
              </DropdownMenu.Content>
            </DropdownMenu.Root>

            {/* Mobile menu button */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className='md:hidden p-2 hover:bg-muted rounded-lg transition-colors'
            >
              {isOpen ? (
                <X className='w-5 h-5 text-foreground' />
              ) : (
                <Menu className='w-5 h-5 text-foreground' />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <nav className='md:hidden pb-4 flex flex-col gap-2'>
            <Link
              href='/'
              className='px-4 py-2 text-foreground hover:bg-muted rounded-lg transition-colors'
            >
              Home
            </Link>
            <Link
              href='/shop'
              className='px-4 py-2 text-foreground hover:bg-muted rounded-lg transition-colors'
            >
              Shop
            </Link>
            <a
              href='#about'
              className='px-4 py-2 text-foreground hover:bg-muted rounded-lg transition-colors'
            >
              About
            </a>
            <a
              href='#contact'
              className='px-4 py-2 text-foreground hover:bg-muted rounded-lg transition-colors'
            >
              Contact
            </a>

            {isLoggedIn ? (
              <>
                <Link
                  href='/profile'
                  className='px-4 py-2 text-foreground hover:bg-muted rounded-lg transition-colors'
                >
                  Profile
                </Link>
                <button
                  onClick={handleLogout}
                  className='px-4 py-2 text-red-500 hover:bg-muted rounded-lg text-left transition-colors'
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link
                  href='/signin'
                  className='px-4 py-2 text-foreground hover:bg-muted rounded-lg transition-colors'
                >
                  Login
                </Link>
                <Link
                  href='/signup'
                  className='px-4 py-2 text-foreground hover:bg-muted rounded-lg transition-colors'
                >
                  Signup
                </Link>
              </>
            )}
          </nav>
        )}
      </div>
    </header>
  );
}
