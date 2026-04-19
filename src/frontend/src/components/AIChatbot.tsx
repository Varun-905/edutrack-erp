import { Button } from "@/components/ui/button";
import { Bot, Minus, Send, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import { useChatHistory, useSendChatMessage } from "../hooks/useApi";

interface Message {
  id: string;
  role: "user" | "ai";
  text: string;
}

const GREETING: Message = {
  id: "greeting",
  role: "ai",
  text: "👋 Hi! I'm your AI Academic Assistant. I can help you with:\n• Checking your attendance & eligibility\n• Getting improvement plans\n• Academic performance analysis\n\nHow can I help you today?",
};

const QUICK_ACTIONS = [
  {
    label: "Check Attendance",
    query: "What is my current attendance percentage for all subjects?",
  },
  {
    label: "Am I Eligible?",
    query: "Am I eligible to sit for semester exams based on my attendance?",
  },
  {
    label: "Improvement Plan",
    query: "Give me an attendance and performance improvement plan.",
  },
];

export function AIChatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<Message[]>([GREETING]);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const { data: history = [] } = useChatHistory(10);
  const sendMessage = useSendChatMessage();

  // Hydrate chat history from backend once
  useEffect(() => {
    if (history.length > 0) {
      const historyMessages: Message[] = history
        .slice()
        .reverse()
        .flatMap((chat) => [
          {
            id: `u-${chat.id.toString()}`,
            role: "user" as const,
            text: chat.userQuery,
          },
          {
            id: `a-${chat.id.toString()}`,
            role: "ai" as const,
            text: chat.response,
          },
        ]);
      setMessages([GREETING, ...historyMessages]);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [history]);

  useEffect(() => {
    if (isOpen && !isMinimized) {
      messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [isOpen, isMinimized]);

  const handleSend = async (text?: string) => {
    const q = text ?? input.trim();
    if (!q) return;
    setInput("");

    const userMsg: Message = { id: `u-${Date.now()}`, role: "user", text: q };
    const typingMsg: Message = { id: "typing", role: "ai", text: "…" };
    setMessages((prev) => [...prev, userMsg, typingMsg]);

    try {
      const result = await sendMessage.mutateAsync(q);
      const aiText =
        typeof result === "string"
          ? result
          : "I've processed your query. Please check your attendance page for details.";
      setMessages((prev) =>
        prev
          .filter((m) => m.id !== "typing")
          .concat({ id: `a-${Date.now()}`, role: "ai", text: aiText }),
      );
    } catch {
      setMessages((prev) => prev.filter((m) => m.id !== "typing"));
      toast.error("Failed to get AI response. Please try again.");
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <>
      {/* Toggle button */}
      {!isOpen && (
        <button
          type="button"
          onClick={() => setIsOpen(true)}
          data-ocid="ai_chatbot.open_modal_button"
          className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full bg-primary text-primary-foreground shadow-lg hover:shadow-xl transition-all hover:scale-105 flex items-center justify-center"
          aria-label="Open AI Assistant"
        >
          <Bot size={24} />
        </button>
      )}

      {/* Chat window */}
      {isOpen && (
        <div
          className="fixed bottom-6 right-6 z-50 w-[340px] rounded-xl shadow-2xl border border-border bg-card flex flex-col overflow-hidden"
          style={{ height: isMinimized ? "auto" : 440 }}
          data-ocid="ai_chatbot.dialog"
        >
          {/* Header */}
          <div className="bg-primary px-4 py-3 flex items-center gap-3 shrink-0">
            <div className="w-8 h-8 rounded-full bg-primary-foreground/20 flex items-center justify-center">
              <Bot size={16} className="text-primary-foreground" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold text-primary-foreground">
                AI Assistant
              </p>
              <p className="text-[10px] text-primary-foreground/70">
                Academic helper
              </p>
            </div>
            <button
              type="button"
              onClick={() => setIsMinimized((v) => !v)}
              className="text-primary-foreground/70 hover:text-primary-foreground p-1 rounded transition-colors"
              aria-label={isMinimized ? "Expand" : "Minimize"}
              data-ocid="ai_chatbot.minimize_button"
            >
              <Minus size={14} />
            </button>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="text-primary-foreground/70 hover:text-primary-foreground p-1 rounded transition-colors"
              aria-label="Close"
              data-ocid="ai_chatbot.close_button"
            >
              <X size={14} />
            </button>
          </div>

          {!isMinimized && (
            <>
              {/* Messages */}
              <div className="flex-1 overflow-y-auto p-3 space-y-3 bg-background">
                {messages.map((msg) => (
                  <div
                    key={msg.id}
                    className={`flex gap-2 ${msg.role === "user" ? "justify-end" : "justify-start"}`}
                  >
                    {msg.role === "ai" && (
                      <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center shrink-0 mt-0.5">
                        <Bot size={12} className="text-primary" />
                      </div>
                    )}
                    <div
                      className={`max-w-[78%] px-3 py-2 rounded-xl text-xs leading-relaxed whitespace-pre-wrap ${
                        msg.role === "user"
                          ? "bg-primary text-primary-foreground rounded-br-sm"
                          : msg.id === "typing"
                            ? "bg-muted text-muted-foreground animate-pulse rounded-bl-sm"
                            : "bg-muted text-foreground rounded-bl-sm"
                      }`}
                    >
                      {msg.text}
                    </div>
                  </div>
                ))}
                <div ref={messagesEndRef} />
              </div>

              {/* Quick actions */}
              <div className="px-3 py-2 border-t border-border bg-card shrink-0">
                <div className="flex flex-wrap gap-1.5">
                  {QUICK_ACTIONS.map((action) => (
                    <button
                      type="button"
                      key={action.label}
                      onClick={() => handleSend(action.query)}
                      disabled={sendMessage.isPending}
                      data-ocid={`ai_chatbot.quick_action.${action.label.toLowerCase().replace(/\s+/g, "_")}`}
                      className="text-[10px] px-2 py-1 rounded-full border border-primary/30 bg-primary/5 text-primary hover:bg-primary/10 transition-colors disabled:opacity-50"
                    >
                      {action.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Input */}
              <div className="px-3 py-2 border-t border-border bg-card flex gap-2 items-end shrink-0">
                <textarea
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder="Ask me anything…"
                  rows={1}
                  className="flex-1 resize-none text-xs rounded-lg border border-input bg-background px-3 py-2 focus:outline-none focus:ring-2 focus:ring-ring max-h-20 leading-relaxed"
                  data-ocid="ai_chatbot.input"
                />
                <Button
                  type="button"
                  size="sm"
                  onClick={() => handleSend()}
                  disabled={!input.trim() || sendMessage.isPending}
                  className="shrink-0 h-8 w-8 p-0"
                  data-ocid="ai_chatbot.submit_button"
                >
                  {sendMessage.isPending ? (
                    <span className="w-3 h-3 border-2 border-current border-t-transparent rounded-full animate-spin" />
                  ) : (
                    <Send size={13} />
                  )}
                </Button>
              </div>
            </>
          )}
        </div>
      )}
    </>
  );
}
