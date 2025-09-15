import type { Meta, StoryObj } from '@storybook/react-vite';
import { ProductCard } from './ProductCard';
import { products } from '../../data/products';

const meta: Meta<typeof ProductCard> = {
  title: 'Product/ProductCard',
  component: ProductCard,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    onAddToCart: {
      action: 'addToCart',
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    product: products[0],
  },
};

export const WithDiscount: Story = {
  args: {
    product: products[1], // iPhone 15 Pro with originalPrice
  },
};

export const OutOfStock: Story = {
  args: {
    product: products[6], // PlayStation 5 (out of stock)
  },
};

export const HighRated: Story = {
  args: {
    product: products[4], // AirPods Pro (4.9 rating)
  },
};

export const AllProducts: Story = {
  render: () => (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 max-w-7xl">
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          onAddToCart={(product) => console.log('Added to cart:', product.name)}
        />
      ))}
    </div>
  ),
  parameters: {
    layout: 'padded',
  },
};

export const Laptops: Story = {
  render: () => (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl">
      {products
        .filter((product) => product.category === 'laptops')
        .map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            onAddToCart={(product) =>
              console.log('Added to cart:', product.name)
            }
          />
        ))}
    </div>
  ),
  parameters: {
    layout: 'padded',
  },
};

export const Phones: Story = {
  render: () => (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl">
      {products
        .filter((product) => product.category === 'phones')
        .map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            onAddToCart={(product) =>
              console.log('Added to cart:', product.name)
            }
          />
        ))}
    </div>
  ),
  parameters: {
    layout: 'padded',
  },
};

export const Accessories: Story = {
  render: () => (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl">
      {products
        .filter((product) => product.category === 'accessories')
        .map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            onAddToCart={(product) =>
              console.log('Added to cart:', product.name)
            }
          />
        ))}
    </div>
  ),
  parameters: {
    layout: 'padded',
  },
};

export const Gaming: Story = {
  render: () => (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl">
      {products
        .filter((product) => product.category === 'gaming')
        .map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            onAddToCart={(product) =>
              console.log('Added to cart:', product.name)
            }
          />
        ))}
    </div>
  ),
  parameters: {
    layout: 'padded',
  },
};
