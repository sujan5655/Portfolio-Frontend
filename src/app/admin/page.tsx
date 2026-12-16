"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useDispatch, useSelector } from "react-redux";
import { ArrowLeft, Inbox, Loader2, LogOut, Mail, MailOpen, Trash2 } from "lucide-react";
import { getApiErrorMessage } from "@/lib/axios";
import {
  deleteContactMessage,
  fetchContactMessages,
  logoutAdmin,
  markContactMessageRead,
  refreshSession,
} from "@/lib/portfolioApi";
import { clearCredentials, setCredentials } from "@/store/authSlice";
import type { RootState } from "@/store/store";
import type { ContactMessage } from "@/types/portfolio";

/**
 * Admin inbox for messages sent through the contact form.
 * Site content itself is edited in src/content/portfolio.ts.
 */
export default function AdminPage() {
  const router = useRouter();
  const dispatch = useDispatch();
  const token = useSelector((s: RootState) => s.auth.accessToken);
  const [messages, setMessages] = useState<ContactMessage[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Restore the session from the refresh cookie, or send the user to sign in.
  useEffect(() => {
    if (token) return;
    refreshSession()
      .then((data) => dispatch(setCredentials(data)))
      .catch(() => router.replace("/admin/login"));
  }, [token, dispatch, router]);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      setMessages(await fetchContactMessages());
    } catch (err) {
      setError(getApiErrorMessage(err, "Messages couldn't be loaded. Check that the backend is running."));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (token) load();
  }, [token, load]);

  async function toggleRead(m: ContactMessage) {
    try {
      const updated = await markContactMessageRead(m.id, !m.isRead);
      setMessages((list) => list.map((x) => (x.id === m.id ? updated : x)));
    } catch (err) {
      setError(getApiErrorMessage(err, "The message couldn't be updated."));
    }
  }

  async function remove(m: ContactMessage) {
    if (!window.confirm(`Delete the message from ${m.name}?`)) return;
    try {
      await deleteContactMessage(m.id);
      setMessages((list) => list.filter((x) => x.id !== m.id));
    } catch (err) {
      setError(getApiErrorMessage(err, "The message couldn't be deleted."));
    }
  }

  async function signOut() {
    try {
      await logoutAdmin();
    } finally {
      dispatch(clearCredentials());
      router.replace("/admin/login");
    }
  }

  if (!token) {
    return (
      <main className="flex min-h-screen items-center justify-center text-sm text-muted">
        <Loader2 className="mr-2 h-4 w-4 animate-spin" aria-hidden />
        Checking session…
      </main>
    );
  }

  const unread = messages.filter((m) => !m.isRead).length;

  return (
    <main id="main" className="mx-auto min-h-screen max-w-4xl px-5 py-10 sm:px-8">
      <div className="flex items-center justify-between">
        <Link href="/" className="inline-flex items-center gap-1.5 text-sm text-muted hover:text-fg">
          <ArrowLeft className="h-4 w-4" aria-hidden />
          Back to site
        </Link>
        <button
          type="button"
          onClick={signOut}
          className="inline-flex items-center gap-1.5 rounded-full border border-line px-3.5 py-1.5 text-sm text-muted hover:text-fg"
        >
          <LogOut className="h-4 w-4" aria-hidden />
          Sign out
        </button>
      </div>

      <h1 className="mt-10 flex items-center gap-3 text-3xl font-semibold tracking-[-0.03em] text-fg">
        <Inbox className="h-7 w-7 text-accent" aria-hidden />
        Messages
      </h1>
      <p className="mt-2 text-sm text-muted">
        {messages.length} total, {unread} unread. Messages arrive here from the contact form.
      </p>

      {error && (
        <p className="mt-6 rounded-xl border border-danger/30 bg-danger/10 px-4 py-3 text-sm text-danger">
          {error}
        </p>
      )}

      {loading ? (
        <p className="mt-10 flex items-center text-sm text-muted">
          <Loader2 className="mr-2 h-4 w-4 animate-spin" aria-hidden />
          Loading messages…
        </p>
      ) : messages.length === 0 ? (
        <p className="mt-10 rounded-2xl border border-dashed border-line p-10 text-center text-sm text-muted">
          No messages yet. New contact form submissions will appear here.
        </p>
      ) : (
        <ul className="mt-8 space-y-3">
          {messages.map((m) => (
            <li
              key={m.id}
              className={`rounded-2xl border bg-raised p-5 ${m.isRead ? "border-line" : "border-accent/50"}`}
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <p className="font-medium text-fg">
                    {!m.isRead && <span className="mr-2 inline-block h-2 w-2 rounded-full bg-accent" />}
                    {m.subject || "No subject"}
                  </p>
                  <p className="mt-0.5 text-sm text-muted">
                    {m.name},{" "}
                    <a href={`mailto:${m.email}`} className="underline-offset-2 hover:underline">
                      {m.email}
                    </a>
                    , {new Date(m.createdAt).toLocaleString()}
                  </p>
                </div>
                <div className="flex gap-1.5">
                  <button
                    type="button"
                    onClick={() => toggleRead(m)}
                    aria-label={m.isRead ? "Mark as unread" : "Mark as read"}
                    title={m.isRead ? "Mark as unread" : "Mark as read"}
                    className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-line text-muted hover:text-fg"
                  >
                    {m.isRead ? <Mail className="h-4 w-4" /> : <MailOpen className="h-4 w-4" />}
                  </button>
                  <button
                    type="button"
                    onClick={() => remove(m)}
                    aria-label="Delete message"
                    title="Delete message"
                    className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-line text-muted hover:text-danger"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
              <p className="mt-3 whitespace-pre-line text-[15px] leading-relaxed text-muted">{m.message}</p>
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}
