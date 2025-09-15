import type { Meta, StoryObj } from '@storybook/react-vite';
import { Header } from './Header';

const meta: Meta<typeof Header> = {
  title: 'Layout/Header',
  component: Header,
  parameters: {
    layout: 'fullscreen',
  },
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => <Header />,
};

export const WithBackground: Story = {
  render: () => (
    <div className="bg-gray-100 min-h-screen">
      <Header />
      <div className="p-8">
        <h1 className="text-2xl font-bold mb-4">Page Content</h1>
        <p className="text-gray-600">
          This shows how the header looks with page content below it.
        </p>
      </div>
    </div>
  ),
};

export const MobileView: Story = {
  parameters: {
    viewport: {
      defaultViewport: 'mobile1',
    },
  },
  render: () => (
    <div>
      <Header />
      <div className="p-4">
        <h1 className="text-xl font-bold mb-4">Mobile View</h1>
        <p className="text-gray-600">
          This shows how the header looks on mobile devices with the hamburger
          menu.
        </p>
      </div>
    </div>
  ),
};
