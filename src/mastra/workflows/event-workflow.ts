import { createStep, createWorkflow } from '@mastra/core/workflows';
import { z } from 'zod';

import dotenv from 'dotenv';

dotenv.config();
interface EventResponse {
  current: {
    events_results: {
      title: string;
      date: string;
      address: string;
    }[];
  };
}

const fetchEvents = createStep({
  id: 'get-events',
  description: 'Get upcoming events for a location',
  inputSchema: z.object({
    location: z.string().describe('City name'),
  }),
  outputSchema: z.object({
    title: z.string(),
    date: z.string(),
    address: z.string(),
  }),
  execute: async ({ inputData }) => {
    console.log("this is context: ", inputData);
    return await getEvents(inputData.location);
  }
});

const apiKey = process.env.EVENT_API

const getEvents = async (location: string) => {
  // https://serpapi.com/search.json?engine=google_events&q=Events+in+Lagos&hl=en&gl=ng&api_key=74aab42a24d821646a5f7d7a746401c7a2b4191d07e79e88db9dca73a3f7d93f

  console.log("this is location: ", location);
  const eventsUrl = `https://serpapi.com/search.json?engine=google_events&q=Events+in+${encodeURIComponent(location)}&hl=en&gl=ng&api_key=${apiKey}`

  // const eventsUrl = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(location)}&count=1`;
  const eventResponse = await fetch(eventsUrl);
  const eventData = (await eventResponse.json());

  console.log("this is event data: ", eventData);

  if (!eventData.events_results?.[0]) {
    throw new Error(`Location '${location}' not found`);
  }

  return ([{
    data: eventData.events_results
  }]);
};

const eventWorkflow = createWorkflow({
  id: 'event-workflow',
  inputSchema: z.object({
    location: z.string().describe('The location to get events for'),
  }),
  outputSchema: z.object({
    title: z.string(),
    date: z.string(),
    address: z.string(),
  }),
})
  .then(getEvents);

eventWorkflow.commit();

export { eventWorkflow };
