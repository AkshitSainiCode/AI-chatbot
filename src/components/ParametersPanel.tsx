import React from 'react';
import { useApp } from '../context/AppContext';
import { Slider } from './ui/Slider';

export function ParametersPanel() {
  const { parameters, updateParameters } = useApp();

  return (
    <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-lg p-4 space-y-6">
      <h3 className="font-medium text-gray-900 dark:text-gray-100 text-lg">
        Parameters
      </h3>

      <div className="space-y-6">
        <Slider
          label="Temperature"
          value={parameters.temperature}
          min={0}
          max={2}
          step={0.1}
          onChange={(value) => updateParameters({ temperature: value })}
          description="Controls randomness in the output. Lower values make the output more focused and deterministic."
        />

        <Slider
          label="Max Tokens"
          value={parameters.maxTokens}
          min={1}
          max={4096}
          step={1}
          onChange={(value) => updateParameters({ maxTokens: value })}
          description="The maximum number of tokens to generate in the response."
        />

        <Slider
          label="Top P"
          value={parameters.topP}
          min={0}
          max={1}
          step={0.01}
          onChange={(value) => updateParameters({ topP: value })}
          description="Controls diversity via nucleus sampling. Lower values focus on the most probable tokens."
        />

        <Slider
          label="Frequency Penalty"
          value={parameters.frequencyPenalty}
          min={-2}
          max={2}
          step={0.1}
          onChange={(value) => updateParameters({ frequencyPenalty: value })}
          description="Reduces repetition based on token frequency. Positive values discourage repetition."
        />

        <Slider
          label="Presence Penalty"
          value={parameters.presencePenalty}
          min={-2}
          max={2}
          step={0.1}
          onChange={(value) => updateParameters({ presencePenalty: value })}
          description="Reduces repetition based on token presence. Positive values encourage diverse topics."
        />
      </div>
    </div>
  );
}