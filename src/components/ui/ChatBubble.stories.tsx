import type { Meta, StoryObj } from '@storybook/react';
import { ChatBubble } from './ChatBubble';
import { ChatMessage } from '../../types';

const meta = {
  title: 'UI/ChatBubble',
  component: ChatBubble,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
} satisfies Meta<typeof ChatBubble>;

export default meta;
type Story = StoryObj<typeof meta>;

const userMessage: ChatMessage = {
  id: '1',
  role: 'user',
  content: 'Hello, can you help me with a coding problem?',
  timestamp: new Date().toISOString(),
};

const assistantMessage: ChatMessage = {
  id: '2',
  role: 'assistant',
  content: 'Of course! I\'d be happy to help you with your coding problem. Please share the details of what you\'re working on, including:\n\n1. The programming language you\'re using\n2. A description of the problem\n3. Any code you\'ve already written\n4. Any error messages you\'re encountering\n\nThis will help me provide you with the most accurate and helpful assistance.',
  timestamp: new Date().toISOString(),
  model: 'GPT-4 Turbo',
};

export const UserMessage: Story = {
  render: (args) => (
    <div className="w-96 bg-gray-50 dark:bg-gray-900 p-4">
      <ChatBubble {...args} />
    </div>
  ),
  args: {
    message: userMessage,
    onCopy: (content: string) => console.log('Copied:', content),
    onDownload: (message: ChatMessage) => console.log('Downloaded:', message),
  },
};

export const AssistantMessage: Story = {
  render: (args) => (
    <div className="w-96 bg-gray-50 dark:bg-gray-900 p-4">
      <ChatBubble {...args} />
    </div>
  ),
  args: {
    message: assistantMessage,
    onCopy: (content: string) => console.log('Copied:', content),
    onDownload: (message: ChatMessage) => console.log('Downloaded:', message),
  },
};

export const Conversation: Story = {
  render: (args) => (
    <div className="w-96 bg-gray-50 dark:bg-gray-900 p-4 space-y-0">
      <ChatBubble 
        message={userMessage} 
        onCopy={(content: string) => console.log('Copied:', content)}
        onDownload={(message: ChatMessage) => console.log('Downloaded:', message)}
      />
      <ChatBubble 
        message={assistantMessage} 
        onCopy={(content: string) => console.log('Copied:', content)}
        onDownload={(message: ChatMessage) => console.log('Downloaded:', message)}
      />
    </div>
  ),
};