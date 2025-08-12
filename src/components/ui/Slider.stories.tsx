import type { Meta, StoryObj } from '@storybook/react';
import { useState } from 'react';
import { Slider } from './Slider';

const meta = {
  title: 'UI/Slider',
  component: Slider,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
} satisfies Meta<typeof Slider>;

export default meta;
type Story = StoryObj<typeof meta>;

const SliderWrapper = (args: any) => {
  const [value, setValue] = useState(args.value || 0.5);
  
  return (
    <div className="w-64">
      <Slider {...args} value={value} onChange={setValue} />
    </div>
  );
};

export const Default: Story = {
  render: SliderWrapper,
  args: {
    label: 'Temperature',
    min: 0,
    max: 1,
    step: 0.1,
    description: 'Controls the randomness of the output',
  },
};

export const WithoutDescription: Story = {
  render: SliderWrapper,
  args: {
    label: 'Max Tokens',
    min: 1,
    max: 4096,
    step: 1,
    value: 1000,
  },
};

export const Range: Story = {
  render: SliderWrapper,
  args: {
    label: 'Frequency Penalty',
    min: -2,
    max: 2,
    step: 0.1,
    value: 0,
    description: 'Reduces repetition based on token frequency',
  },
};