import { AIModel, PromptTemplate } from '../types';

export const mockModels: AIModel[] = [
  {
    id: 'gpt-4-turbo',
    name: 'GPT-4 Turbo',
    description: 'Most capable model with 128K context window and latest training data',
    provider: 'OpenAI',
    maxTokens: 4096,
    pricing: {
      input: 0.01,
      output: 0.03,
    },
    capabilities: ['Text Generation', 'Code', 'Analysis', 'Creative Writing'],
  },
  {
    id: 'gpt-3.5-turbo',
    name: 'GPT-3.5 Turbo',
    description: 'Fast and efficient model optimized for chat applications',
    provider: 'OpenAI',
    maxTokens: 4096,
    pricing: {
      input: 0.001,
      output: 0.002,
    },
    capabilities: ['Text Generation', 'Chat', 'Summarization'],
  },
  {
    id: 'claude-3-opus',
    name: 'Claude 3 Opus',
    description: 'Most intelligent model with superior performance on complex tasks',
    provider: 'Anthropic',
    maxTokens: 4096,
    pricing: {
      input: 0.015,
      output: 0.075,
    },
    capabilities: ['Advanced Reasoning', 'Analysis', 'Code', 'Creative Tasks'],
  },
  {
    id: 'claude-3-sonnet',
    name: 'Claude 3 Sonnet',
    description: 'Balanced model offering strong performance at a competitive price',
    provider: 'Anthropic',
    maxTokens: 4096,
    pricing: {
      input: 0.003,
      output: 0.015,
    },
    capabilities: ['Text Generation', 'Analysis', 'Code', 'Math'],
  },
  {
    id: 'gemini-pro',
    name: 'Gemini Pro',
    description: 'Google\'s most capable model with multimodal capabilities',
    provider: 'Google',
    maxTokens: 2048,
    pricing: {
      input: 0.0005,
      output: 0.0015,
    },
    capabilities: ['Text Generation', 'Multimodal', 'Code', 'Analysis'],
  },
];

export const mockTemplates: PromptTemplate[] = [
  {
    id: '1',
    name: 'Code Review',
    description: 'Comprehensive code analysis and improvement suggestions',
    content: 'Please review the following code and provide detailed feedback on:\n1. Code quality and best practices\n2. Potential bugs or issues\n3. Performance optimizations\n4. Readability improvements\n\nCode:\n```\n[INSERT CODE HERE]\n```',
    category: 'Development',
    createdAt: '2024-01-15T10:00:00Z',
  },
  {
    id: '2',
    name: 'Creative Writing',
    description: 'Generate creative content with specific tone and style',
    content: 'Write a [TYPE OF CONTENT] about [TOPIC] with the following specifications:\n\nTone: [TONE]\nStyle: [STYLE]\nLength: [LENGTH]\nAudience: [TARGET AUDIENCE]\n\nAdditional requirements:\n- [REQUIREMENT 1]\n- [REQUIREMENT 2]',
    category: 'Creative',
    createdAt: '2024-01-14T15:30:00Z',
  },
  {
    id: '3',
    name: 'Data Analysis',
    description: 'Analyze datasets and provide insights',
    content: 'Analyze the following dataset and provide:\n\n1. Key statistics and trends\n2. Notable patterns or anomalies\n3. Actionable insights\n4. Recommendations for next steps\n\nData:\n[INSERT DATA HERE]\n\nContext: [PROVIDE CONTEXT ABOUT THE DATA SOURCE AND PURPOSE]',
    category: 'Analysis',
    createdAt: '2024-01-13T09:15:00Z',
  },
  {
    id: '4',
    name: 'Technical Documentation',
    description: 'Create comprehensive technical documentation',
    content: 'Create technical documentation for [SYSTEM/API/FEATURE] including:\n\n## Overview\n[Brief description]\n\n## Getting Started\n[Installation/setup steps]\n\n## API Reference\n[Endpoints, parameters, responses]\n\n## Examples\n[Code examples with explanations]\n\n## Troubleshooting\n[Common issues and solutions]',
    category: 'Documentation',
    createdAt: '2024-01-12T14:45:00Z',
  },
  {
    id: '5',
    name: 'Business Strategy',
    description: 'Develop strategic business plans and analysis',
    content: 'Develop a business strategy for [COMPANY/PROJECT] focusing on:\n\n**Market Analysis**\n- Target market size and segments\n- Competitive landscape\n- Market trends and opportunities\n\n**Strategic Recommendations**\n- Key objectives and goals\n- Action plan with timelines\n- Success metrics and KPIs\n\n**Risk Assessment**\n- Potential challenges\n- Mitigation strategies',
    category: 'Business',
    createdAt: '2024-01-11T11:20:00Z',
  },
];

export async function fetchModels(): Promise<AIModel[]> {
  // Simulate API call
  await new Promise(resolve => setTimeout(resolve, 1000));
  return mockModels;
}

export async function fetchTemplates(): Promise<PromptTemplate[]> {
  // Simulate API call
  await new Promise(resolve => setTimeout(resolve, 800));
  return mockTemplates;
}