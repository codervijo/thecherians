import { useEffect, useState } from "react";
import { Trash2, Plus, ExternalLink } from "lucide-react";

interface Note {
  id: string;
  text: string;
  link?: string;
  createdAt: number;
}

const STORAGE_KEY = "family-hub:notes";

const tryUrl = (s: string): string | undefined => {
  const trimmed = s.trim();
  if (!trimmed) return undefined;
  try {
    const u = new URL(trimmed.startsWith("http") ? trimmed : `https://${trimmed}`);
    return u.toString();
  } catch {
    return undefined;
  }
};

const formatTime = (ts: number) => {
  const d = new Date(ts);
  const now = Date.now();
  const diff = (now - ts) / 1000;
  if (diff < 60) return "just now";
  if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
  if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`;
  return d.toLocaleDateString(undefined, { month: "short", day: "numeric" });
};

export default function NotesModule() {
  const [notes, setNotes] = useState<Note[]>([]);
  const [text, setText] = useState("");
  const [link, setLink] = useState("");
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) setNotes(JSON.parse(raw));
    } catch {}
    setLoaded(true);
  }, []);

  useEffect(() => {
    if (!loaded) return;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(notes));
  }, [notes, loaded]);

  const add = () => {
    if (!text.trim() && !link.trim()) return;
    const note: Note = {
      id: crypto.randomUUID(),
      text: text.trim(),
      link: tryUrl(link),
      createdAt: Date.now(),
    };
    setNotes((n) => [note, ...n]);
    setText("");
    setLink("");
  };

  const remove = (id: string) => setNotes((n) => n.filter((x) => x.id !== id));

  return (
    <div className="space-y-6">
      <div className="rounded-2xl bg-card p-4 shadow-sm ring-1 ring-border">
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Share a thought…"
          rows={3}
          className="w-full resize-none rounded-xl bg-muted px-4 py-3 text-base text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
        />
        <input
          value={link}
          onChange={(e) => setLink(e.target.value)}
          placeholder="Optional link"
          inputMode="url"
          className="mt-2 w-full rounded-xl bg-muted px-4 py-3 text-base text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
        />
        <button
          onClick={add}
          className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-4 py-3 text-base font-semibold text-primary-foreground transition active:scale-[0.99]"
        >
          <Plus className="h-5 w-5" /> Add
        </button>
      </div>

      <ul className="space-y-3">
        {notes.length === 0 && (
          <li className="rounded-2xl bg-card p-6 text-center text-muted-foreground ring-1 ring-border">
            Nothing here yet.
          </li>
        )}
        {notes.map((n) => (
          <li
            key={n.id}
            className="group rounded-2xl bg-card p-4 shadow-sm ring-1 ring-border"
          >
            {n.text && <p className="whitespace-pre-wrap text-foreground">{n.text}</p>}
            {n.link && (
              <a
                href={n.link}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-flex items-center gap-1 break-all text-sm font-medium text-primary hover:underline"
              >
                <ExternalLink className="h-4 w-4 shrink-0" />
                {n.link}
              </a>
            )}
            <div className="mt-3 flex items-center justify-between">
              <span className="text-xs text-muted-foreground">{formatTime(n.createdAt)}</span>
              <button
                onClick={() => remove(n.id)}
                aria-label="Delete"
                className="rounded-lg p-2 text-muted-foreground hover:bg-muted hover:text-destructive"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
