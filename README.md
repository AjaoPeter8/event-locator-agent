# Events Locator Agent

An intelligent AI agent built with Mastra framework that helps users discover current and upcoming events in their specified locations. The agent leverages Google Events API through SerpAPI to provide comprehensive event information including titles, dates, and addresses.

## 🚀 Features

- **Location-based Event Discovery**: Find events in any city worldwide
- **Multi-language Support**: Automatically translates non-English location names
- **Intelligent Conversation**: Natural language interaction with context awareness
- **Real-time Data**: Fetches current and upcoming events from Google Events
- **A2A Protocol Support**: Compatible with Agent-to-Agent communication standards
- **Comprehensive Scoring**: Built-in evaluation system for response quality

## 🏗️ Architecture

The project is built using the Mastra framework and follows a modular architecture:

```
src/mastra/
├── agents/          # AI agent definitions
├── tools/           # External API integrations
├── workflows/       # Business logic workflows
├── scorers/         # Response quality evaluation
├── routes/          # API endpoints
└── index.ts         # Main application entry
```

## 📋 Prerequisites

- Node.js >= 20.9.0
- npm or yarn package manager
- SerpAPI key for Google Events access
- Google Gemini API access for AI capabilities

## 🛠️ Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd events_locator_agent
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Environment Setup**
   Create a `.env` file in the root directory:
   ```env
   EVENT_API=your_serpapi_key_here
   GOOGLE_API_KEY=your_google_gemini_api_key
   ```

4. **Build the project**
   ```bash
   npm run build
   ```

## 🚀 Usage

### Development Mode
```bash
npm run dev
```
This starts the development server with hot reloading.

### Production Mode
```bash
npm run start
```

### Available Scripts
- `npm run dev` - Start development server
- `npm run build` - Build the project
- `npm run start` - Start production server
- `npm test` - Run tests (placeholder)

## 🔧 Configuration

### Agent Configuration
The main agent is configured in `src/mastra/agents/event-agent.ts`:

```typescript
export const eventAgent = new Agent({
  name: 'Event_locator Agent',
  model: 'google/gemini-2.5-pro',
  tools: { eventLocator },
  scorers: { /* evaluation scorers */ },
  memory: new Memory({ /* persistent storage */ })
});
```

### API Integration
Events are fetched using SerpAPI's Google Events engine:
- **Endpoint**: `https://serpapi.com/search.json`
- **Engine**: `google_events`
- **Parameters**: Location-based queries with localization

## 📡 API Endpoints

### A2A Agent Route
**POST** `/a2a/agent/:agentId`

JSON-RPC 2.0 compliant endpoint for agent communication:

```json
{
  "jsonrpc": "2.0",
  "id": "unique-request-id",
  "method": "generate",
  "params": {
    "message": {
      "role": "user",
      "parts": [{"kind": "text", "text": "Find events in New York"}]
    }
  }
}
```

**Response Format:**
```json
{
  "jsonrpc": "2.0",
  "id": "unique-request-id",
  "result": {
    "status": {"state": "completed"},
    "artifacts": [/* event data */],
    "history": [/* conversation history */]
  }
}
```

## 🔍 Core Components

### Event Locator Tool
Located in `src/mastra/tools/event-locator.ts`:
- Fetches events from Google Events via SerpAPI
- Handles location encoding and API requests
- Returns structured event data (title, date, address)

### Event Workflow
Located in `src/mastra/workflows/event-workflow.ts`:
- Orchestrates the event fetching process
- Provides workflow-based event discovery
- Supports complex multi-step operations

### Quality Scorers
Located in `src/mastra/scorers/weather-scorer.ts`:
- **Tool Call Appropriateness**: Validates correct tool usage
- **Completeness**: Ensures comprehensive responses
- **Translation Quality**: Evaluates non-English location handling

## 💾 Data Storage

The application uses LibSQL for data persistence:
- **Development**: In-memory storage (`:memory:`)
- **Production**: File-based storage (`../mastra.db`)
- **Features**: Conversation history, scoring data, observability metrics

## 🔒 Security & Best Practices

- Environment variables for sensitive API keys
- Input validation using Zod schemas
- Error handling with structured responses
- Rate limiting considerations for external APIs

## 🧪 Testing & Evaluation

The project includes comprehensive evaluation systems:

1. **Tool Call Accuracy**: Ensures appropriate tool selection
2. **Response Completeness**: Validates information coverage
3. **Translation Quality**: Checks multilingual support
4. **Observability**: Built-in tracing and monitoring

## 🌐 Deployment

### Local Development
```bash
npm run dev
```
Access the playground at `http://localhost:4000`

### Production Deployment
1. Set production environment variables
2. Build the application: `npm run build`
3. Start the server: `npm run start`
4. Configure reverse proxy (nginx/Apache) if needed

## 📊 Monitoring & Observability

The application includes built-in observability features:
- **Default Exporter**: Local tracing and metrics
- **Cloud Exporter**: Integration with cloud monitoring services
- **Pino Logger**: Structured logging with configurable levels
- **Performance Metrics**: Response times and success rates

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature-name`
3. Make your changes and add tests
4. Commit your changes: `git commit -m 'Add feature'`
5. Push to the branch: `git push origin feature-name`
6. Submit a pull request

## 📝 License

This project is licensed under the ISC License.

## 🆘 Troubleshooting

### Common Issues

1. **API Key Errors**
   - Ensure `EVENT_API` is set in `.env`
   - Verify SerpAPI key validity and quota

2. **Location Not Found**
   - Check location spelling and format
   - Try alternative location names or nearby cities

3. **Build Failures**
   - Verify Node.js version >= 20.9.0
   - Clear `node_modules` and reinstall dependencies

4. **Memory Issues**
   - Switch from `:memory:` to file-based storage for production
   - Monitor database size and implement cleanup routines

## 📞 Support

For support and questions:
- Create an issue in the repository
- Check the Mastra framework documentation
- Review SerpAPI documentation for event queries

## 🔗 Related Links

- [Mastra Framework](https://mastra.ai)
- [SerpAPI Documentation](https://serpapi.com/google-events-api)
- [Google Gemini API](https://ai.google.dev)
- [LibSQL Documentation](https://github.com/libsql/libsql)