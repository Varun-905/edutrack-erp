import { c as createLucideIcon, r as reactExports, j as jsxRuntimeExports, d as Button, u as ue } from "./index-DMYoSv5f.js";
import { g as useChatHistory, h as useSendChatMessage } from "./useApi-oYAPIAx1.js";
import { X } from "./x-HDWJ8ttk.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  ["path", { d: "M12 8V4H8", key: "hb8ula" }],
  ["rect", { width: "16", height: "12", x: "4", y: "8", rx: "2", key: "enze0r" }],
  ["path", { d: "M2 14h2", key: "vft8re" }],
  ["path", { d: "M20 14h2", key: "4cs60a" }],
  ["path", { d: "M15 13v2", key: "1xurst" }],
  ["path", { d: "M9 13v2", key: "rq6x2g" }]
];
const Bot = createLucideIcon("bot", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [["path", { d: "M5 12h14", key: "1ays0h" }]];
const Minus = createLucideIcon("minus", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  [
    "path",
    {
      d: "M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z",
      key: "1ffxy3"
    }
  ],
  ["path", { d: "m21.854 2.147-10.94 10.939", key: "12cjpa" }]
];
const Send = createLucideIcon("send", __iconNode);
const GREETING = {
  id: "greeting",
  role: "ai",
  text: "👋 Hi! I'm your AI Academic Assistant. I can help you with:\n• Checking your attendance & eligibility\n• Getting improvement plans\n• Academic performance analysis\n\nHow can I help you today?"
};
const QUICK_ACTIONS = [
  {
    label: "Check Attendance",
    query: "What is my current attendance percentage for all subjects?"
  },
  {
    label: "Am I Eligible?",
    query: "Am I eligible to sit for semester exams based on my attendance?"
  },
  {
    label: "Improvement Plan",
    query: "Give me an attendance and performance improvement plan."
  }
];
function AIChatbot() {
  const [isOpen, setIsOpen] = reactExports.useState(false);
  const [isMinimized, setIsMinimized] = reactExports.useState(false);
  const [input, setInput] = reactExports.useState("");
  const [messages, setMessages] = reactExports.useState([GREETING]);
  const messagesEndRef = reactExports.useRef(null);
  const { data: history = [] } = useChatHistory(10);
  const sendMessage = useSendChatMessage();
  reactExports.useEffect(() => {
    if (history.length > 0) {
      const historyMessages = history.slice().reverse().flatMap((chat) => [
        {
          id: `u-${chat.id.toString()}`,
          role: "user",
          text: chat.userQuery
        },
        {
          id: `a-${chat.id.toString()}`,
          role: "ai",
          text: chat.response
        }
      ]);
      setMessages([GREETING, ...historyMessages]);
    }
  }, [history]);
  reactExports.useEffect(() => {
    var _a;
    if (isOpen && !isMinimized) {
      (_a = messagesEndRef.current) == null ? void 0 : _a.scrollIntoView({ behavior: "smooth" });
    }
  }, [isOpen, isMinimized]);
  const handleSend = async (text) => {
    const q = text ?? input.trim();
    if (!q) return;
    setInput("");
    const userMsg = { id: `u-${Date.now()}`, role: "user", text: q };
    const typingMsg = { id: "typing", role: "ai", text: "…" };
    setMessages((prev) => [...prev, userMsg, typingMsg]);
    try {
      const result = await sendMessage.mutateAsync(q);
      const aiText = typeof result === "string" ? result : "I've processed your query. Please check your attendance page for details.";
      setMessages(
        (prev) => prev.filter((m) => m.id !== "typing").concat({ id: `a-${Date.now()}`, role: "ai", text: aiText })
      );
    } catch {
      setMessages((prev) => prev.filter((m) => m.id !== "typing"));
      ue.error("Failed to get AI response. Please try again.");
    }
  };
  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    !isOpen && /* @__PURE__ */ jsxRuntimeExports.jsx(
      "button",
      {
        type: "button",
        onClick: () => setIsOpen(true),
        "data-ocid": "ai_chatbot.open_modal_button",
        className: "fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full bg-primary text-primary-foreground shadow-lg hover:shadow-xl transition-all hover:scale-105 flex items-center justify-center",
        "aria-label": "Open AI Assistant",
        children: /* @__PURE__ */ jsxRuntimeExports.jsx(Bot, { size: 24 })
      }
    ),
    isOpen && /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "fixed bottom-6 right-6 z-50 w-[340px] rounded-xl shadow-2xl border border-border bg-card flex flex-col overflow-hidden",
        style: { height: isMinimized ? "auto" : 440 },
        "data-ocid": "ai_chatbot.dialog",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-primary px-4 py-3 flex items-center gap-3 shrink-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-8 h-8 rounded-full bg-primary-foreground/20 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Bot, { size: 16, className: "text-primary-foreground" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold text-primary-foreground", children: "AI Assistant" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] text-primary-foreground/70", children: "Academic helper" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                onClick: () => setIsMinimized((v) => !v),
                className: "text-primary-foreground/70 hover:text-primary-foreground p-1 rounded transition-colors",
                "aria-label": isMinimized ? "Expand" : "Minimize",
                "data-ocid": "ai_chatbot.minimize_button",
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(Minus, { size: 14 })
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                onClick: () => setIsOpen(false),
                className: "text-primary-foreground/70 hover:text-primary-foreground p-1 rounded transition-colors",
                "aria-label": "Close",
                "data-ocid": "ai_chatbot.close_button",
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { size: 14 })
              }
            )
          ] }),
          !isMinimized && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 overflow-y-auto p-3 space-y-3 bg-background", children: [
              messages.map((msg) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "div",
                {
                  className: `flex gap-2 ${msg.role === "user" ? "justify-end" : "justify-start"}`,
                  children: [
                    msg.role === "ai" && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center shrink-0 mt-0.5", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Bot, { size: 12, className: "text-primary" }) }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "div",
                      {
                        className: `max-w-[78%] px-3 py-2 rounded-xl text-xs leading-relaxed whitespace-pre-wrap ${msg.role === "user" ? "bg-primary text-primary-foreground rounded-br-sm" : msg.id === "typing" ? "bg-muted text-muted-foreground animate-pulse rounded-bl-sm" : "bg-muted text-foreground rounded-bl-sm"}`,
                        children: msg.text
                      }
                    )
                  ]
                },
                msg.id
              )),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { ref: messagesEndRef })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-3 py-2 border-t border-border bg-card shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap gap-1.5", children: QUICK_ACTIONS.map((action) => /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                onClick: () => handleSend(action.query),
                disabled: sendMessage.isPending,
                "data-ocid": `ai_chatbot.quick_action.${action.label.toLowerCase().replace(/\s+/g, "_")}`,
                className: "text-[10px] px-2 py-1 rounded-full border border-primary/30 bg-primary/5 text-primary hover:bg-primary/10 transition-colors disabled:opacity-50",
                children: action.label
              },
              action.label
            )) }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-3 py-2 border-t border-border bg-card flex gap-2 items-end shrink-0", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "textarea",
                {
                  value: input,
                  onChange: (e) => setInput(e.target.value),
                  onKeyDown: handleKeyDown,
                  placeholder: "Ask me anything…",
                  rows: 1,
                  className: "flex-1 resize-none text-xs rounded-lg border border-input bg-background px-3 py-2 focus:outline-none focus:ring-2 focus:ring-ring max-h-20 leading-relaxed",
                  "data-ocid": "ai_chatbot.input"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  type: "button",
                  size: "sm",
                  onClick: () => handleSend(),
                  disabled: !input.trim() || sendMessage.isPending,
                  className: "shrink-0 h-8 w-8 p-0",
                  "data-ocid": "ai_chatbot.submit_button",
                  children: sendMessage.isPending ? /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-3 h-3 border-2 border-current border-t-transparent rounded-full animate-spin" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Send, { size: 13 })
                }
              )
            ] })
          ] })
        ]
      }
    )
  ] });
}
export {
  AIChatbot as A
};
