import type { Meta, StoryObj } from '@storybook/react-vite';
import { Suspense } from 'react';
import ProductsPage from './page';

const meta: Meta<typeof ProductsPage> = {
  title: 'Pages/Products',
  component: ProductsPage,
  parameters: {
    layout: 'fullscreen',
  },
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <Suspense fallback={<div>Loading...</div>}>
      <ProductsPage />
    </Suspense>
  ),
};

export const MobileView: Story = {
  parameters: {
    viewport: {
      defaultViewport: 'mobile1',
    },
  },
  render: () => (
    <Suspense fallback={<div>Loading...</div>}>
      <ProductsPage />
    </Suspense>
  ),
};
