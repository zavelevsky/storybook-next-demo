import type { Meta, StoryObj } from '@storybook/react-vite';
import { Card, CardHeader, CardContent, CardFooter } from './Card';
import { Button } from './Button';

const meta: Meta<typeof Card> = {
  title: 'UI/Card',
  component: Card,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    hover: {
      control: { type: 'boolean' },
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    children: 'Card content',
  },
};

export const WithHover: Story = {
  args: {
    children: 'Card with hover effect',
    hover: true,
  },
};

export const CompleteCard: Story = {
  render: () => (
    <Card className="w-80">
      <CardHeader>
        <h3 className="text-lg font-semibold">Card Title</h3>
        <p className="text-sm text-gray-600">Card description</p>
      </CardHeader>
      <CardContent>
        <p className="text-gray-700">
          This is the main content of the card. It can contain any type of
          content including text, images, forms, or other components.
        </p>
      </CardContent>
      <CardFooter>
        <Button size="sm" className="w-full">
          Action
        </Button>
      </CardFooter>
    </Card>
  ),
};

export const ProductCard: Story = {
  render: () => (
    <Card hover className="w-80">
      <div className="aspect-square bg-gray-200 rounded-t-lg flex items-center justify-center">
        <span className="text-gray-500">Product Image</span>
      </div>
      <CardContent className="p-4">
        <h3 className="font-semibold text-lg mb-2">Product Name</h3>
        <p className="text-gray-600 text-sm mb-3">
          Product description goes here
        </p>
        <div className="flex items-center justify-between">
          <span className="text-xl font-bold">$99.99</span>
          <div className="flex items-center">
            <span className="text-yellow-400">★★★★★</span>
            <span className="text-sm text-gray-500 ml-1">(123)</span>
          </div>
        </div>
      </CardContent>
      <CardFooter className="p-4 pt-0">
        <Button className="w-full">Add to Cart</Button>
      </CardFooter>
    </Card>
  ),
};

export const InfoCard: Story = {
  render: () => (
    <Card className="w-80">
      <CardContent className="p-6 text-center">
        <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
          <svg
            className="w-8 h-8 text-blue-600"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
            />
          </svg>
        </div>
        <h3 className="text-xl font-semibold mb-2">Information</h3>
        <p className="text-gray-600">
          This is an informational card with an icon and centered content.
        </p>
      </CardContent>
    </Card>
  ),
};

export const CardVariations: Story = {
  render: () => (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      <Card>
        <CardContent className="p-4">
          <h4 className="font-semibold mb-2">Simple Card</h4>
          <p className="text-sm text-gray-600">
            Just content, no header or footer
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <h4 className="font-semibold">Header Only</h4>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-gray-600">Content with header</p>
        </CardContent>
      </Card>

      <Card>
        <CardContent>
          <p className="text-sm text-gray-600">Content with footer</p>
        </CardContent>
        <CardFooter>
          <Button size="sm">Action</Button>
        </CardFooter>
      </Card>
    </div>
  ),
};
