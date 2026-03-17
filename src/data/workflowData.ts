import {
  MessageSquare, Monitor, Server, Brain, Target, Database,
  Search, Boxes, Sparkles, Wrench, Send
} from "lucide-react";

export interface WorkflowStep {
  id: number;
  label: string;
  icon: any;
  description: string;
  details: string;
  latency: string;
  confidence: number;
  category: "input" | "frontend" | "backend" | "ai" | "data" | "output";
}

export const workflowSteps: WorkflowStep[] = [
  {
    id: 0,
    label: "User Input",
    icon: MessageSquare,
    description: "Natural language query from the buyer",
    details: "The user submits a conversational message — a question, comparison request, or purchase intent signal — through the chat interface.",
    latency: "~10ms",
    confidence: 100,
    category: "input",
  },
  {
    id: 1,
    label: "Frontend",
    icon: Monitor,
    description: "React + Tailwind UI rendering",
    details: "React frontend captures user input, manages chat state, renders responses with Tailwind CSS styling and real-time streaming.",
    latency: "~15ms",
    confidence: 100,
    category: "frontend",
  },
  {
    id: 2,
    label: "FastAPI Backend",
    icon: Server,
    description: "API gateway & request routing",
    details: "FastAPI handles incoming requests, validates payloads, manages session tokens, and routes to the AI Agent Controller.",
    latency: "~25ms",
    confidence: 99,
    category: "backend",
  },
  {
    id: 3,
    label: "AI Agent Controller",
    icon: Brain,
    description: "Central orchestration brain",
    details: "The core orchestrator that coordinates all AI modules — intent detection, memory retrieval, RAG search, and tool execution — in an agentic loop.",
    latency: "~50ms",
    confidence: 97,
    category: "ai",
  },
  {
    id: 4,
    label: "Intent Detection",
    icon: Target,
    description: "Classifies buyer intent stage",
    details: "Analyzes the message to classify intent: exploring (browsing), comparing (evaluating options), or decision-ready (ready to buy). Tracks intent shifts over time.",
    latency: "~30ms",
    confidence: 94,
    category: "ai",
  },
  {
    id: 5,
    label: "Memory Store",
    icon: Database,
    description: "Conversation history & context",
    details: "Stores and retrieves conversation history, user preferences, and session context to maintain coherent multi-turn dialogue.",
    latency: "~20ms",
    confidence: 98,
    category: "data",
  },
  {
    id: 6,
    label: "RAG Engine",
    icon: Search,
    description: "FAISS + Embeddings retrieval",
    details: "Retrieval-Augmented Generation engine that searches the product knowledge base using FAISS vector similarity and Sentence Transformer embeddings.",
    latency: "~80ms",
    confidence: 91,
    category: "ai",
  },
  {
    id: 7,
    label: "Vector Search",
    icon: Boxes,
    description: "Semantic similarity matching",
    details: "FAISS performs approximate nearest-neighbor search across embedded product descriptions, specs, reviews, and FAQs to find the most relevant context.",
    latency: "~45ms",
    confidence: 89,
    category: "data",
  },
  {
    id: 8,
    label: "GPT-4o-mini",
    icon: Sparkles,
    description: "LLM reasoning & generation",
    details: "GPT-4o-mini synthesizes retrieved context, conversation history, and buyer intent to generate a helpful, contextual sales response with reasoning.",
    latency: "~400ms",
    confidence: 92,
    category: "ai",
  },
  {
    id: 9,
    label: "Tool Manager",
    icon: Wrench,
    description: "Conditional tool execution",
    details: "Manages external tool calls — price lookups, inventory checks, comparison tables, discount calculations — based on the LLM's action plan.",
    latency: "~60ms",
    confidence: 95,
    category: "backend",
  },
  {
    id: 10,
    label: "Response Output",
    icon: Send,
    description: "Formatted response to user",
    details: "Final response is formatted, streamed back through FastAPI, and rendered in the React chat UI with typing animation.",
    latency: "~15ms",
    confidence: 96,
    category: "output",
  },
];

export const techStack = [
  {
    name: "React",
    description: "Component-based UI library for building interactive chat interfaces with real-time state management.",
    color: "neon-cyan",
  },
  {
    name: "Tailwind CSS",
    description: "Utility-first CSS framework for rapid, responsive UI development with design system consistency.",
    color: "neon-blue",
  },
  {
    name: "FastAPI",
    description: "High-performance Python web framework for async API endpoints with automatic OpenAPI documentation.",
    color: "neon-violet",
  },
  {
    name: "FAISS",
    description: "Facebook's library for efficient similarity search and clustering of dense vectors at scale.",
    color: "neon-blue",
  },
  {
    name: "Sentence Transformers",
    description: "State-of-the-art text embeddings for semantic search, powering the RAG retrieval pipeline.",
    color: "neon-cyan",
  },
  {
    name: "GPT-4o-mini",
    description: "OpenAI's efficient reasoning model for generating contextual, intent-aware sales responses.",
    color: "neon-violet",
  },
  {
    name: "PyTorch",
    description: "Deep learning framework powering custom model inference and embedding generation pipelines.",
    color: "neon-blue",
  },
];

export const simulationMessages = [
  { role: "user" as const, text: "I'm looking for a laptop under $1500 for video editing. What do you recommend?" },
  { role: "assistant" as const, text: "Based on your video editing needs and budget, I'd recommend the MacBook Air M3 ($1,299) or the ASUS ProArt StudioBook ($1,449). Both offer excellent GPU performance for Premiere Pro and DaVinci Resolve. Would you like a detailed comparison?" },
  { role: "user" as const, text: "Yes, compare those two please." },
  { role: "assistant" as const, text: "Here's your comparison:\n\n🖥 MacBook Air M3 — 18hr battery, 16GB unified memory, exceptional color accuracy\n💻 ASUS ProArt — Dedicated RTX 4060, 32GB RAM, more raw GPU power\n\nFor portability + battery: MacBook Air M3\nFor raw editing power: ASUS ProArt\n\nReady to decide, or need more details?" },
];
