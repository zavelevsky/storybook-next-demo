import type { Meta, StoryObj } from '@storybook/react-vite';
import { Spinner } from './Spinner';

const meta: Meta<typeof Spinner> = {
  title: 'UI/Spinner',
  component: Spinner,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    size: {
      control: { type: 'select' },
      options: ['sm', 'md', 'lg'],
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {},
};

export const Small: Story = {
  args: {
    size: 'sm',
  },
};

export const Medium: Story = {
  args: {
    size: 'md',
  },
};

export const Large: Story = {
  args: {
    size: 'lg',
  },
};

export const AllSizes: Story = {
  render: () => (
    <div className="flex items-center space-x-4">
      <div className="text-center">
        <Spinner size="sm" />
        <p className="text-xs text-gray-500 mt-2">Small</p>
      </div>
      <div className="text-center">
        <Spinner size="md" />
        <p className="text-xs text-gray-500 mt-2">Medium</p>
      </div>
      <div className="text-center">
        <Spinner size="lg" />
        <p className="text-xs text-gray-500 mt-2">Large</p>
      </div>
    </div>
  ),
};

export const WithText: Story = {
  render: () => (
    <div className="flex items-center space-x-3">
      <Spinner size="sm" />
      <span className="text-gray-600">Loading...</span>
    </div>
  ),
};

export const ButtonSpinner: Story = {
  render: () => (
    <div className="flex items-center space-x-3">
      <button className="px-4 py-2 bg-blue-600 text-white rounded-md flex items-center space-x-2">
        <Spinner size="sm" className="text-white" />
        <span>Processing</span>
      </button>
      <button className="px-4 py-2 bg-gray-200 text-gray-700 rounded-md flex items-center space-x-2">
        <Spinner size="sm" />
        <span>Loading</span>
      </button>
    </div>
  ),
};

export const LoadingStates: Story = {
  render: () => (
    <div className="space-y-6">
      <div className="text-center p-8 border border-gray-200 rounded-lg">
        <Spinner size="lg" />
        <p className="mt-4 text-gray-600">Loading content...</p>
      </div>

      <div className="flex justify-center items-center h-20 bg-gray-50 rounded-lg">
        <Spinner size="md" />
      </div>

      <div className="flex items-center justify-between p-4 bg-white border border-gray-200 rounded-lg">
        <div className="flex items-center space-x-3">
          <Spinner size="sm" />
          <span className="text-gray-600">Saving changes...</span>
        </div>
        <button className="text-sm text-gray-500">Cancel</button>
      </div>
    </div>
  ),
};
