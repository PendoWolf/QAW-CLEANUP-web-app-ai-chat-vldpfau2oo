// The Pendo agent is loaded by the install snippet, so it may be missing (for
// example when the snippet isn't installed or is blocked). Call it through
// `window.pendo?.`.
interface PendoTrackAgentMetadata {
  agentId: string;
  conversationId: string;
  messageId: string;
  content: string;
  modelUsed?: string;
  suggestedPrompt?: boolean;
  toolsUsed?: string[];
  fileUploaded?: boolean;
}

interface Window {
  pendo?: {
    trackAgent: (
      eventType: "prompt" | "agent_response" | "user_reaction",
      metadata: PendoTrackAgentMetadata,
    ) => void;
  };
}
