import React, { useEffect, useRef, useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  Headphones,
  Loader2,
  MessageCircleHeart,
  RefreshCw,
  Send,
  Sparkles,
  Volume2,
  X,
} from 'lucide-react';
import { PagePath } from '../types';
import { SuggestedPortalRoute } from '../utils/aiHelpers';

interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  suggestedRoutes?: SuggestedPortalRoute[];
  audioUrl?: string;
}

interface AiHelpChatboxProps {
  currentPath: PagePath;
  onNavigate: (path: PagePath) => void;
}


const INITIAL_GREETING: ChatMessage = {
  id: 'welcome-msg',
  role: 'model',
  text: 'Namaste! I am the AtmaSaadhaan Guide. Ask me anything. I can help you explore your questions, personal goals, and suitable learning or wellness pathways.',
  suggestedRoutes: [
    { path: 'ttc-courses', label: 'View All TTC Courses' },
    { path: 'personal-sessions', label: 'Explore 1-on-1 Sessions' },
    { path: 'programs-and-sunday-seva', label: 'Sunday Community Meditation' },
  ],
};

export const AiHelpChatbox: React.FC<AiHelpChatboxProps> = ({
  currentPath,
  onNavigate,
}) => {
  const [open, setOpen] = useState(false);
  const [profile, setProfile] = useState({name:'',country:'',phone:'',email:''});
  const [consent, setConsent] = useState(false);
  const [started, setStarted] = useState(false);
  const [ending, setEnding] = useState(false);
  const [idleWarning, setIdleWarning] = useState(false);
  const [activity, setActivity] = useState(0);
  const [deliveryFailed, setDeliveryFailed] = useState(false);
  const endingRef = useRef(false);
  const [recordStatus, setRecordStatus] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([INITIAL_GREETING]);
  const [input, setInput] = useState('');
  const [lastFailedPrompt, setLastFailedPrompt] = useState('');
  const [loading, setLoading] = useState(false);
  const [ttsLoadingId, setTtsLoadingId] = useState<string | null>(null);
  const [error, setError] = useState('');
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (open && scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, loading, open]);

  const sendMessage = async (textToSend: string, appendUserMsg = true) => {
    const clean = textToSend.trim();
    if (!clean || loading || !started || ending) return;

    const priorConversation = messages.filter((m) => m.id !== 'welcome-msg');
    const historyForApi: Array<{ role: 'user' | 'model'; text: string }> = [];
    for (const m of priorConversation) {
      if (historyForApi.length === 0 && m.role !== 'user') continue;
      historyForApi.push({ role: m.role, text: m.text });
    }
    while (
      historyForApi.length > 0 &&
      historyForApi[historyForApi.length - 1].role === 'user'
    ) {
      historyForApi.pop();
    }

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      role: 'user',
      text: clean,
    };

    const nextHistory = appendUserMsg ? [...messages, userMsg] : messages;
    if (appendUserMsg) {
      setMessages(nextHistory);
      setInput('');
    }
    setError('');
    setLastFailedPrompt('');
    setLoading(true);

    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => controller.abort(), 45000);

    try {
      const resp = await fetch('/api/ai/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        signal: controller.signal,
        body: JSON.stringify({
          message: clean,
          currentPath,
          history: historyForApi,
        }),
      });

      const rawText = await resp.text();
      let data: { error?: unknown; reply?: unknown; suggestedRoutes?: unknown } =
        {};
      try {
        data = rawText ? (JSON.parse(rawText) as typeof data) : {};
      } catch {
        data = {};
      }

      if (!resp.ok) {
        const plainFallback =
          rawText && !rawText.trim().startsWith('<') && rawText.trim().length <= 220
            ? rawText.trim()
            : '';
        const errMsg =
          typeof data?.error === 'string' && data.error.trim()
            ? data.error.trim()
            : plainFallback
            ? plainFallback
            : resp.status === 504
            ? 'AI response timed out on the server. Please tap Retry.'
            : `Unable to reach AtmaSaadhaan AI right now (HTTP ${resp.status}).`;
        throw new Error(errMsg);
      }

      const modelMsg: ChatMessage = {
        id: `model-${Date.now()}`,
        role: 'model',
        text: String(data.reply || ''),
        suggestedRoutes: Array.isArray(data.suggestedRoutes)
          ? (data.suggestedRoutes as SuggestedPortalRoute[])
          : [],
      };
      setMessages((prev) => [...prev, modelMsg]);
    } catch (err) {
      setLastFailedPrompt(clean);
      const isAbort =
        err instanceof DOMException && err.name === 'AbortError';
      setError(
        isAbort
          ? 'The AI response took too long. Please tap Retry.'
          : err instanceof Error
          ? err.message
          : 'Unable to reach AtmaSaadhaan AI right now.'
      );
    } finally {
      window.clearTimeout(timeoutId);
      setLoading(false);
    }
  };

  const handleListenToReply = async (msg: ChatMessage) => {
    if (ttsLoadingId || msg.audioUrl) return;
    setTtsLoadingId(msg.id);
    setError('');
    try {
      const resp = await fetch('/api/ai/tts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: msg.text, voiceName: 'Kore' }),
      });
      const data = await resp.json().catch(() => ({}));
      if (!resp.ok) {
        throw new Error(
          typeof data?.error === 'string'
            ? data.error
            : `Unable to play AI voice audio right now (HTTP ${resp.status}).`
        );
      }
      const raw = atob(String(data.audioBase64 || ''));
      const bytes = new Uint8Array(raw.length);
      for (let i = 0; i < raw.length; i++) {
        bytes[i] = raw.charCodeAt(i);
      }
      const blob = new Blob([bytes], { type: data.mimeType || 'audio/wav' });
      const url = URL.createObjectURL(blob);
      setMessages((prev) =>
        prev.map((m) => (m.id === msg.id ? { ...m, audioUrl: url } : m))
      );
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Unable to synthesize guided voice right now.'
      );
    } finally {
      setTtsLoadingId(null);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    void sendMessage(input);
  };

  const handleReset = async () => {
    if (!started || endingRef.current || loading) return;
    endingRef.current = true; setEnding(true); setIdleWarning(false); setError('');
    try {
      const resp = await fetch('/api/ai/guide-record', {method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({profile,consent,messages:messages.map(({role,text})=>({role,text}))})});
      const data = await resp.json();
      if (!resp.ok) throw new Error(data.error || 'Unable to deliver conversation.');
      setRecordStatus('Thank you. Your conversation has been sent to the AtmaSaadhaan team.');
      setStarted(false); setDeliveryFailed(false); setConsent(false); setProfile({name:'',country:'',phone:'',email:''});
      setMessages([INITIAL_GREETING]); setLastFailedPrompt(''); setInput('');
    } catch (err) { setDeliveryFailed(true); setOpen(true); setError(err instanceof Error ? err.message : 'Please retry sending your conversation.'); }
    finally { endingRef.current = false; setEnding(false); }
  };

  const endRef = useRef(handleReset);
  useEffect(() => { endRef.current = handleReset; });
  useEffect(() => {
    setIdleWarning(false);
    if (!started || loading || ending || deliveryFailed) return;
    const warning = window.setTimeout(() => setIdleWarning(true), 45000);
    const finish = window.setTimeout(() => { void endRef.current(); }, 60000);
    return () => { window.clearTimeout(warning); window.clearTimeout(finish); };
  }, [started, loading, ending, activity, deliveryFailed, messages.length]);
  useEffect(() => {
    if (!started || !consent || ending || deliveryFailed) return;
    const onLeave = (event: PageTransitionEvent) => {
      if (event.persisted || endingRef.current) return;
      const payload = JSON.stringify({profile, consent, messages: messages.map(({role,text})=>({role,text}))});
      const blob = new Blob([payload], {type:'application/json'});
      if (blob.size > 60000) return;
      if (!navigator.sendBeacon('/api/ai/guide-record', blob)) {
        void fetch('/api/ai/guide-record', {method:'POST',headers:{'Content-Type':'application/json'},body:payload,keepalive:true}).catch(()=>{});
      }
    };
    window.addEventListener('pagehide', onLeave);
    return () => window.removeEventListener('pagehide', onLeave);
  }, [started, consent, ending, deliveryFailed, profile, messages]);
  const handleOpenAudioStudio = () => {
    setOpen(false);
    if (currentPath !== 'home') {
      onNavigate('home');
      window.setTimeout(() => {
        document
          .getElementById('ai-sadhana-studio')
          ?.scrollIntoView({ behavior: 'smooth' });
      }, 250);
    } else {
      document
        .getElementById('ai-sadhana-studio')
        ?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="fixed bottom-[4.75rem] right-5 z-40 flex flex-col items-end gap-3">
      {open && (
        <div
          role="dialog"
          aria-modal="false"
          aria-label="AtmaSaadhaan AI Help Chatbox"
          className="w-[calc(100vw-2rem)] sm:w-[400px] h-[500px] max-h-[calc(100vh-8.75rem)] rounded-3xl bg-surface-container border border-primary/35 shadow-2xl flex flex-col overflow-hidden"
          data-testid="ai-help-chatbox"
        >
          {/* Header */}
          <div className="px-5 py-4 bg-surface-container-high border-b border-outline-variant/20 flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <span className="w-9 h-9 rounded-full bg-primary/15 text-primary flex items-center justify-center shrink-0">
                <Sparkles className="w-4 h-4" />
              </span>
              <div>
                <h2 className="font-serif text-base font-semibold text-on-surface leading-tight">
                  AtmaSaadhaan Guide
                </h2>
                <p className="text-[11px] text-on-surface-variant">
                  Courses, Healing Sessions &amp; Voice Help
                </p>
              </div>
            </div>
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={handleOpenAudioStudio}
                aria-label="Open Personalized Sadhana & Guided Audio Studio"
                title="Open Guided Audio Studio"
                className="px-2.5 py-1 rounded-full bg-surface-container hover:bg-primary/15 text-[10px] font-semibold text-primary inline-flex items-center gap-1 transition-colors"
              >
                <Headphones className="w-3 h-3" />
                <span>Audio Studio</span>
              </button>
              <button
                type="button"
                onClick={handleReset}
                aria-label="End conversation and send record"
                title="End conversation and send record"
                disabled={!started || ending || loading}
                className="w-8 h-8 rounded-full hover:bg-surface-container flex items-center justify-center text-on-surface-variant hover:text-on-surface transition-colors"
              >
                <span className="text-xs">End</span>
              </button>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close AI Help Chatbox"
                className="w-8 h-8 rounded-full hover:bg-surface-container flex items-center justify-center text-on-surface-variant hover:text-on-surface transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {!started ? <form className="flex-1 overflow-y-auto p-4 flex flex-col gap-3" onSubmit={e=>{e.preventDefault();if(consent){setStarted(true);setRecordStatus('');}}}>
            {recordStatus && <p role="status" className="text-sm">{recordStatus}</p>}
            <p className="text-sm">Namaste! Introduce yourself to begin. This is an AI-powered guide.</p>
            {(['name','country','phone','email'] as const).map(field=><label key={field} className="text-xs flex flex-col gap-1">{{name:'Full name',country:'Country',phone:'Contact number (with country code)',email:'Email address'}[field]}<input required maxLength={field==='email'?160:120} type={field==='email'?'email':field==='phone'?'tel':'text'} pattern={field==='phone'?'[+0-9 ()-]{7,40}':undefined} value={profile[field]} onChange={e=>setProfile(prev=>({...prev,[field]:e.target.value}))} className="p-2 rounded-lg border border-outline-variant/25 bg-surface-container-low"/></label>)}
            <label className="flex gap-2 text-xs"><input required type="checkbox" checked={consent} onChange={e=>setConsent(e.target.checked)}/>I agree that my contact details and conversation will be emailed to the AtmaSaadhaan team for guidance and follow-up when I end the chat or after 60 seconds of inactivity. Please avoid sharing confidential medical or financial details.</label>
            <button className="rounded-full p-3 bg-primary-container text-on-primary text-sm" type="submit">Start Conversation</button>
          </form> : <>
          {/* Messages */}
          <div
            ref={scrollRef}
            className="flex-1 overflow-y-auto px-4 py-4 flex flex-col gap-3.5"
          >
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex flex-col gap-2 ${
                  msg.role === 'user' ? 'items-end' : 'items-start'
                }`}
              >
                <div
                  className={`max-w-[88%] rounded-2xl px-4 py-3 text-xs sm:text-sm leading-relaxed whitespace-pre-line ${
                    msg.role === 'user'
                      ? 'bg-primary-container text-on-primary rounded-br-sm'
                      : 'bg-surface-container-low text-on-surface border border-outline-variant/20 rounded-bl-sm'
                  }`}
                >
                  {msg.text}
                </div>

                {msg.role === 'model' && (
                  <div className="flex flex-wrap items-center gap-1.5 max-w-[92%]">
                    {msg.audioUrl ? (
                      <audio
                        controls
                        autoPlay
                        src={msg.audioUrl}
                        className="h-8 max-w-[260px]"
                        aria-label="AI voice reply playback"
                      />
                    ) : (
                      <button
                        type="button"
                        onClick={() => void handleListenToReply(msg)}
                        disabled={ttsLoadingId === msg.id}
                        className="px-2.5 py-1 rounded-full bg-surface-container-low hover:bg-surface-container-high border border-outline-variant/25 text-[11px] font-semibold text-secondary inline-flex items-center gap-1 transition-colors"
                      >
                        {ttsLoadingId === msg.id ? (
                          <Loader2 className="w-3 h-3 animate-spin" />
                        ) : (
                          <Volume2 className="w-3 h-3" />
                        )}
                        <span>
                          {ttsLoadingId === msg.id ? 'Synthesizing...' : 'Listen (AI Audio)'}
                        </span>
                      </button>
                    )}

                    {msg.suggestedRoutes?.map((route) => (
                      <button
                        key={route.path}
                        type="button"
                        onClick={() => {
                          onNavigate(route.path);
                          setOpen(false);
                        }}
                        className="px-3 py-1 rounded-full bg-surface-container-high hover:bg-primary/20 border border-primary/30 text-[11px] font-semibold text-primary inline-flex items-center gap-1 transition-colors"
                      >
                        <span>{route.label}</span>
                        <ArrowRight className="w-3 h-3" />
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ))}



            {loading && (
              <div className="self-start inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-surface-container-low border border-outline-variant/20 text-xs text-on-surface-variant">
                <Loader2 className="w-3.5 h-3.5 animate-spin text-primary" />
                <span>Consulting AtmaSaadhaan wisdom...</span>
              </div>
            )}

            {error && (
              <div
                role="alert"
                className="rounded-xl bg-error-container/25 border border-error/40 px-3.5 py-2.5 text-xs text-error flex items-start justify-between gap-2"
              >
                <div className="flex items-start gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>{error}</span>
                </div>
                {lastFailedPrompt && (
                  <button
                    type="button"
                    onClick={() => void sendMessage(lastFailedPrompt, false)}
                    className="text-[11px] font-semibold underline shrink-0 inline-flex items-center gap-1 hover:opacity-80"
                  >
                    <RefreshCw className="w-3 h-3" />
                    <span>Retry</span>
                  </button>
                )}
              </div>
            )}
          </div>

          {idleWarning && <div role="status" className="p-2 text-xs text-on-surface bg-surface-container-high">This conversation will end in 15 seconds and your record will be emailed. <button type="button" className="underline font-semibold" onClick={()=>setActivity(v=>v+1)}>Keep chatting</button></div>}
          {/* Input */}
          <form
            onSubmit={handleSubmit}
            className="p-3 bg-surface-container-low border-t border-outline-variant/20 flex items-center gap-2"
          >
            <label htmlFor="ai-help-chat-input" className="sr-only">
              Ask AtmaSaadhaan AI a question
            </label>
            <input
              id="ai-help-chat-input"
              type="text"
              value={input}
              onChange={(e) => { setInput(e.target.value); setActivity(v=>v+1); }}
              placeholder="Ask anything..."
              disabled={loading || ending || deliveryFailed}
              className="flex-1 px-3.5 py-2.5 rounded-full bg-surface-container border border-outline-variant/25 text-xs sm:text-sm text-on-surface placeholder:text-on-surface-variant/70 focus:outline-none focus:border-primary"
            />
            <button
              type="submit"
              disabled={loading || ending || deliveryFailed || !input.trim()}
              aria-label="Send message to AI assistant"
              className="w-10 h-10 rounded-full bg-primary-container text-on-primary flex items-center justify-center hover:bg-secondary-container hover:text-on-secondary-container disabled:opacity-50 transition-colors shrink-0"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
          <button type="button" disabled={ending || loading} onClick={()=>void handleReset()} className="p-2 text-xs text-primary underline">{ending ? "Sending record..." : deliveryFailed ? "Retry Sending Record" : "End Conversation & Send Record"}</button>
          </>}
        </div>
      )}

      {/* Floating Launcher Button */}
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-label={open ? 'Close AtmaSaadhaan AI Help' : 'Ask AtmaSaadhaan AI Help'}
        data-testid="ai-help-chat-toggle"
        className="px-4 py-3 rounded-full bg-primary-container text-on-primary shadow-2xl border border-primary/40 hover:bg-secondary-container hover:text-on-secondary-container transition-all inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider"
      >
        <MessageCircleHeart className="w-4 h-4" />
        <span>{open ? 'Hide Guide' : 'AtmaSaadhaan Guide'}</span>
      </button>
    </div>
  );
};
