"use client";

import { FormEvent, KeyboardEvent, useEffect, useRef, useState } from "react";
import { ArrowUp, Bot, MessageSquareText, RotateCcw, Sparkles, X } from "lucide-react";

type Message = {
  id: string;
  role: "user" | "assistant";
  content: string;
};

const STARTER_MESSAGE: Message = {
  id: "welcome",
  role: "assistant",
  content: "Hi—I’m Ruquia’s AI Digital Twin. Ask me about her career journey, Generative AI work, technical strengths, or fit for your team.",
};

const SUGGESTIONS = [
  "What is Ruquia building now?",
  "Why is she a strong AI engineer?",
  "Summarize her career journey.",
];

export function DigitalTwinChat() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([STARTER_MESSAGE]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    if (!open) return;
    const timer = window.setTimeout(() => inputRef.current?.focus(), 250);
    return () => window.clearTimeout(timer);
  }, [open]);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, loading]);

  async function sendMessage(text: string) {
    const cleanText = text.trim();
    if (!cleanText || loading) return;

    const userMessage: Message = { id: crypto.randomUUID(), role: "user", content: cleanText };
    const nextMessages = [...messages, userMessage];
    setMessages(nextMessages);
    setInput("");
    setError("");
    setLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: nextMessages
            .filter((message) => message.id !== "welcome")
            .map(({ role, content }) => ({ role, content })),
        }),
      });
      const data = (await response.json()) as { reply?: string; error?: string };
      if (!response.ok || !data.reply) throw new Error(data.error ?? "Unable to get a response.");

      setMessages((current) => [
        ...current,
        { id: crypto.randomUUID(), role: "assistant", content: data.reply as string },
      ]);
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : "Unable to get a response.");
    } finally {
      setLoading(false);
    }
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    void sendMessage(input);
  }

  function handleKeyDown(event: KeyboardEvent<HTMLTextAreaElement>) {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      void sendMessage(input);
    }
  }

  function resetChat() {
    setMessages([STARTER_MESSAGE]);
    setError("");
    setInput("");
  }

  return (
    <div className="twin-shell">
      <button
        className={`twin-launcher ${open ? "is-hidden" : ""}`}
        onClick={() => setOpen(true)}
        aria-label="Open Ruquia's AI Digital Twin"
        aria-expanded={open}
      >
        <span className="twin-launcher-icon"><Sparkles size={18} /></span>
        <span>Ask my Digital Twin</span>
        <i aria-hidden="true" />
      </button>

      <section className={`twin-panel ${open ? "is-open" : ""}`} aria-label="Ruquia's AI Digital Twin" aria-hidden={!open}>
        <header className="twin-header">
          <div className="twin-identity">
            <span className="twin-avatar"><Bot size={20} /></span>
            <div><strong>RUQUIA // AI</strong><p><i /> DIGITAL TWIN ONLINE</p></div>
          </div>
          <div className="twin-header-actions">
            <button onClick={resetChat} aria-label="Reset conversation" title="Reset conversation"><RotateCcw size={16} /></button>
            <button onClick={() => setOpen(false)} aria-label="Close Digital Twin"><X size={19} /></button>
          </div>
        </header>

        <div className="twin-messages" ref={scrollRef} aria-live="polite">
          {messages.map((message) => (
            <div className={`twin-message twin-${message.role}`} key={message.id}>
              <span>{message.role === "assistant" ? "RA / AI" : "YOU"}</span>
              <p>{message.content}</p>
            </div>
          ))}

          {messages.length === 1 && (
            <div className="twin-suggestions">
              <span>TRY ASKING</span>
              {SUGGESTIONS.map((suggestion) => (
                <button key={suggestion} onClick={() => void sendMessage(suggestion)} disabled={loading}>
                  {suggestion}<MessageSquareText size={14} />
                </button>
              ))}
            </div>
          )}

          {loading && (
            <div className="twin-thinking" aria-label="Digital Twin is thinking">
              <span /><span /><span /><p>Consulting the career graph</p>
            </div>
          )}
          {error && <div className="twin-error" role="alert">{error}</div>}
        </div>

        <form className="twin-form" onSubmit={handleSubmit}>
          <textarea
            ref={inputRef}
            value={input}
            onChange={(event) => setInput(event.target.value.slice(0, 2_000))}
            onKeyDown={handleKeyDown}
            placeholder="Ask about my experience…"
            aria-label="Message Ruquia's Digital Twin"
            rows={1}
            disabled={loading}
          />
          <button type="submit" disabled={!input.trim() || loading} aria-label="Send message"><ArrowUp size={18} /></button>
          <p><span>GPT-OSS-120B VIA OPENROUTER</span><span>{input.length}/2000</span></p>
        </form>
      </section>
    </div>
  );
}
