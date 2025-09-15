// Mock for Next.js navigation hooks in Storybook
export const useSearchParams = () => {
  console.log('Mock useSearchParams called');
  return {
    get: (key: string) => {
      console.log('Mock searchParams.get called with key:', key);
      // You can customize this based on your needs
      return null;
    },
    has: (key: string) => {
      console.log('Mock searchParams.has called with key:', key);
      return false;
    },
    getAll: (key: string) => [],
    keys: () => [],
    values: () => [],
    entries: () => [],
    forEach: (callback: (value: string, key: string) => void) => {},
    toString: () => '',
  };
};

export const useRouter = () => ({
  push: () => {},
  replace: () => {},
  back: () => {},
  forward: () => {},
  refresh: () => {},
  prefetch: () => {},
});

export const usePathname = () => '/';
