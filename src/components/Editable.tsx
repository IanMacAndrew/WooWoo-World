import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { supabase } from "@/integrations/supabase/client";

// Change this per site if this pattern gets reused on woowooworld.co or
// ancientwisdom.asia — each site's edits are scoped by this key.
const SITE = "woowoo-world";

interface EditModeContextValue {
  editMode: boolean;
  toggleEditMode: () => void;
  overrides: Record<string, string>;
  saveOverride: (key: string, value: string) => void;
}

const EditModeContext = createContext<EditModeContextValue | null>(null);

export function EditModeProvider({ children }: { children: ReactNode }) {
  const [editMode, setEditMode] = useState(false);
  const [overrides, setOverrides] = useState<Record<string, string>>({});
  // A ref rather than state: saveOverride can be called immediately after
  // toggleEditMode sets the password, and React state updates aren't
  // synchronous — a ref avoids reading a stale (null) password from an
  // earlier render's closure.
  const passwordRef = useRef<string | null>(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    supabase
      .from("content_blocks")
      .select("key, value")
      .eq("site", SITE)
      .then(({ data }) => {
        if (data) {
          const map: Record<string, string> = {};
          data.forEach((row) => {
            map[row.key] = row.value;
          });
          setOverrides(map);
        }
      });
  }, []);

  const toggleEditMode = () => {
    if (!editMode) {
      const pw = window.prompt("Edit password:");
      if (!pw) return;
      passwordRef.current = pw;
    }
    setEditMode((v) => !v);
  };

  const saveOverride = (key: string, value: string) => {
    const previousValue = overrides[key];
    setOverrides((prev) => ({ ...prev, [key]: value }));
    setSaving(true);
    const attempt = () =>
      fetch(`${import.meta.env.VITE_SUPABASE_URL}/functions/v1/save-content`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          // Supabase's gateway can reject function calls that omit this,
          // even for verify_jwt:false functions — without it, the request
          // never reaches the function at all (and so never shows up in
          // its logs either), which looks identical to a silent failure.
          apikey: import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY,
        },
        body: JSON.stringify({ site: SITE, key, value, password: passwordRef.current }),
      });

    const revert = () => {
      setOverrides((prev) => {
        const next = { ...prev };
        if (previousValue === undefined) delete next[key];
        else next[key] = previousValue;
        return next;
      });
    };

    attempt()
      .then((res) => {
        if (res.ok) return;
        // One silent retry before surfacing an error — smooths over rare transient hiccups
        // rather than alarming the user when a save actually goes through.
        return attempt().then((res2) => {
          if (!res2.ok) {
            revert();
            window.alert("Save failed — check the edit password and try again.");
          }
        });
      })
      .catch(() => {
        revert();
        window.alert("Save failed — check your connection and try again.");
      })
      .finally(() => setSaving(false));
  };

  return (
    <EditModeContext.Provider value={{ editMode, toggleEditMode, overrides, saveOverride }}>
      {children}
      <button
        onClick={toggleEditMode}
        className="fixed bottom-4 right-4 z-[9999] rounded-full px-4 py-2.5 text-sm font-semibold shadow-lg transition-colors"
        style={{
          background: editMode ? "hsl(var(--gold))" : "hsl(var(--purple))",
          color: editMode ? "hsl(var(--purple))" : "white",
        }}
      >
        {saving ? "Saving…" : editMode ? "Done editing" : "Edit page"}
      </button>
    </EditModeContext.Provider>
  );
}

function useEditMode() {
  const ctx = useContext(EditModeContext);
  if (!ctx) throw new Error("useEditMode must be used within EditModeProvider");
  return ctx;
}

interface EditableProps {
  id: string;
  children: string;
  as?: "h1" | "h2" | "h3" | "h4" | "p" | "span" | "div";
  className?: string;
}

export function Editable({ id, children, as = "span", className }: EditableProps) {
  const { editMode, overrides, saveOverride } = useEditMode();
  const ref = useRef<HTMLElement>(null);
  const text = overrides[id] ?? children;
  const Tag = as as any;

  const handleBlur = () => {
    const newText = ref.current?.innerText ?? text;
    if (newText.trim() !== text) {
      saveOverride(id, newText.trim());
    }
  };

  return (
    <Tag
      ref={ref}
      className={className}
      contentEditable={editMode}
      suppressContentEditableWarning
      onBlur={editMode ? handleBlur : undefined}
      style={
        editMode
          ? {
              outline: "2px dashed hsl(var(--gold))",
              outlineOffset: "2px",
              cursor: "text",
              borderRadius: "2px",
            }
          : undefined
      }
    >
      {text}
    </Tag>
  );
}
