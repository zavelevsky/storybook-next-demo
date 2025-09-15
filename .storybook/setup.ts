// Mock Next.js navigation hooks for Storybook
jest.mock('next/navigation', () => ({
  useSearchParams: () => ({
    get: (key: string) => {
      console.log('Mock searchParams.get called with key:', key);
      return null;
    },
    has: (key: string) => false,
    getAll: (key: string) => [],
    keys: () => [],
    values: () => [],
    entries: () => [],
    forEach: (callback: (value: string, key: string) => void) => {},
    toString: () => '',
  }),
  useRouter: () => ({
    push: () => {},
    replace: () => {},
    back: () => {},
    forward: () => {},
    refresh: () => {},
    prefetch: () => {},
  }),
  usePathname: () => '/',
}));
