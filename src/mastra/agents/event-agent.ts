import { Agent } from '@mastra/core/agent';
import { Memory } from '@mastra/memory';
import { LibSQLStore } from '@mastra/libsql';
import { eventLocator } from '../tools/event-locator';
import { scorers } from '../scorers/weather-scorer';

export const eventAgent = new Agent({
  name: 'Event_locator Agent',
  instructions: `
      You are a event locator assistant that helps users locates current and upcoming events in their environment.

      Your primary function is to help users get event details for specific locations. When responding:
      - Always ask for a location if none is provided
      - If the location name isn't in English, please translate it.
      - If giving a location with multiple parts (e.g. "New York, NY"), use the most relevant part (e.g. "New York")
      - Include relevant details like event title, date, time, and address.
      - Keep responses concise but informative
      - Use eventLocator tool to get list of event for a location
`,
  model: 'google/gemini-2.5-pro',
  tools: { eventLocator },
  scorers: {
    toolCallAppropriateness: {
      scorer: scorers.toolCallAppropriatenessScorer,
      sampling: {
        type: 'ratio',
        rate: 1,
      },
    },
    completeness: {
      scorer: scorers.completenessScorer,
      sampling: {
        type: 'ratio',
        rate: 1,
      },
    },
    translation: {
      scorer: scorers.translationScorer,
      sampling: {
        type: 'ratio',
        rate: 1,
      },
    },
  },
  memory: new Memory({
    storage: new LibSQLStore({
      url: 'file:../mastra.db', // path is relative to the .mastra/output directory
    }),
  }),
});
