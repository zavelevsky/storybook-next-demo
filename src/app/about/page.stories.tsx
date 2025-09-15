import type { Meta, StoryObj } from '@storybook/react-vite';
import AboutPage from './page';

const meta: Meta<typeof AboutPage> = {
  title: 'Pages/About',
  component: AboutPage,
  parameters: {
    layout: 'fullscreen',
  },
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => <AboutPage />,
};

export const MobileView: Story = {
  parameters: {
    viewport: {
      defaultViewport: 'mobile1',
    },
  },
  render: () => <AboutPage />,
};
