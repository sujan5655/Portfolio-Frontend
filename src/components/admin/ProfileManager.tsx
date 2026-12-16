"use client";

import { useEffect, useState } from "react";
import { Save, Upload } from "lucide-react";
import { resolveAssetUrl } from "@/lib/assets";
import { getApiErrorMessage } from "@/lib/axios";
import { fetchProfile, updateProfile, uploadImage } from "@/lib/portfolioApi";

export default function ProfileManager() {
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [status, setStatus] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const [fullName, setFullName] = useState("");
  const [title, setTitle] = useState("");
  const [tagline, setTagline] = useState("");
  const [bio, setBio] = useState("");
  const [aboutText, setAboutText] = useState("");
  const [interestsText, setInterestsText] = useState("");
  const [avatarUrl, setAvatarUrl] = useState("");
  const [email, setEmail] = useState("");
  const [location, setLocation] = useState("");
  const [githubUrl, setGithubUrl] = useState("");
  const [linkedinUrl, setLinkedinUrl] = useState("");
  const [twitterUrl, setTwitterUrl] = useState("");
  const [resumeUrl, setResumeUrl] = useState("");
  const [availableForWork, setAvailableForWork] = useState(true);

  useEffect(() => {
    fetchProfile()
      .then((profile) => {
        if (!profile) return;
        setFullName(profile.fullName);
        setTitle(profile.title);
        setTagline(profile.tagline);
        setBio(profile.bio);
        setAboutText(profile.aboutText);
        setInterestsText(profile.interests.join(", "));
        setAvatarUrl(profile.avatarUrl ?? "");
        setEmail(profile.email ?? "");
        setLocation(profile.location ?? "");
        setGithubUrl(profile.githubUrl ?? "");
        setLinkedinUrl(profile.linkedinUrl ?? "");
        setTwitterUrl(profile.twitterUrl ?? "");
        setResumeUrl(profile.resumeUrl ?? "");
        setAvailableForWork(profile.availableForWork);
      })
      .catch((err) => setError(getApiErrorMessage(err, "Failed to load profile")))
      .finally(() => setLoading(false));
  }, []);

  async function handleAvatarUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    setError(null);
    try {
      const url = await uploadImage(file);
      setAvatarUrl(url);
      setStatus("Avatar image uploaded. Click Save Profile to apply.");
    } catch (err) {
      setError(getApiErrorMessage(err, "Image upload failed"));
    } finally {
      setUploading(false);
    }
  }

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setStatus(null);
    setError(null);

    try {
      const interests = interestsText
        .split(",")
        .map((item) => item.trim())
        .filter(Boolean);

      await updateProfile({
        fullName,
        title,
        tagline,
        bio,
        aboutText,
        interests,
        avatarUrl: avatarUrl || null,
        email: email || null,
        location: location || null,
        githubUrl: githubUrl || null,
        linkedinUrl: linkedinUrl || null,
        twitterUrl: twitterUrl || null,
        resumeUrl: resumeUrl || null,
        availableForWork,
      });

      setStatus("Profile saved successfully.");
    } catch (err) {
      setError(getApiErrorMessage(err, "Could not save profile"));
    } finally {
      setSaving(false);
    }
  }

  if (loading) {
    return <p className="text-sm text-muted">Loading profile...</p>;
  }

  return (
    <form onSubmit={handleSave} className="border border-line bg-raised space-y-5 rounded-2xl p-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h2 className="text-lg font-semibold text-fg">Profile Settings</h2>
        <label className="flex items-center gap-2 text-xs text-fg">
          <input
            type="checkbox"
            checked={availableForWork}
            onChange={(e) => setAvailableForWork(e.target.checked)}
            className="h-4 w-4 accent-cyan-400"
          />
          Available for work
        </label>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-1 block text-xs text-fg">Full Name</label>
          <input
            required
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            className="w-full rounded-xl border border-line bg-canvas px-3 py-2 text-sm text-fg"
          />
        </div>
        <div>
          <label className="mb-1 block text-xs text-fg">Title</label>
          <input
            required
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full rounded-xl border border-line bg-canvas px-3 py-2 text-sm text-fg"
          />
        </div>
      </div>

      <div>
        <label className="mb-1 block text-xs text-fg">Tagline</label>
        <input
          required
          value={tagline}
          onChange={(e) => setTagline(e.target.value)}
          className="w-full rounded-xl border border-line bg-canvas px-3 py-2 text-sm text-fg"
        />
      </div>

      <div>
        <label className="mb-1 block text-xs text-fg">Short Bio</label>
        <textarea
          required
          rows={2}
          value={bio}
          onChange={(e) => setBio(e.target.value)}
          className="w-full rounded-xl border border-line bg-canvas px-3 py-2 text-sm text-fg"
        />
      </div>

      <div>
        <label className="mb-1 block text-xs text-fg">
          About &amp; Development Journey
        </label>
        <textarea
          required
          rows={4}
          value={aboutText}
          onChange={(e) => setAboutText(e.target.value)}
          className="w-full rounded-xl border border-line bg-canvas px-3 py-2 text-sm text-fg"
        />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-1 block text-xs text-fg">
            Interests (comma separated)
          </label>
          <input
            value={interestsText}
            onChange={(e) => setInterestsText(e.target.value)}
            placeholder="AI Agents, Backend APIs, Cloud"
            className="w-full rounded-xl border border-line bg-canvas px-3 py-2 text-sm text-fg"
          />
        </div>
        <div>
          <label className="mb-1 block text-xs text-fg">Location</label>
          <input
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            className="w-full rounded-xl border border-line bg-canvas px-3 py-2 text-sm text-fg"
          />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-[1fr_auto]">
        <div>
          <label className="mb-1 block text-xs text-fg">
            Avatar Image URL or Path
          </label>
          <input
            value={avatarUrl}
            onChange={(e) => setAvatarUrl(e.target.value)}
            placeholder="/placeholders/avatar.svg"
            className="w-full rounded-xl border border-line bg-canvas px-3 py-2 text-sm text-fg"
          />
        </div>
        <div className="flex items-end gap-3">
          <img
            src={resolveAssetUrl(avatarUrl, "/placeholders/avatar.svg")}
            alt="Avatar preview"
            className="h-10 w-10 rounded-lg border border-line object-cover"
          />
          <label className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-line bg-surface px-3.5 py-2 text-xs font-medium text-fg hover:border-accent">
            <Upload className="h-3.5 w-3.5" />
            {uploading ? "Uploading..." : "Upload"}
            <input
              type="file"
              accept="image/jpeg,image/png,image/webp,image/gif"
              onChange={handleAvatarUpload}
              className="hidden"
            />
          </label>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-1 block text-xs text-fg">
            Public Contact Email
          </label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full rounded-xl border border-line bg-canvas px-3 py-2 text-sm text-fg"
          />
        </div>
        <div>
          <label className="mb-1 block text-xs text-fg">Resume URL</label>
          <input
            value={resumeUrl}
            onChange={(e) => setResumeUrl(e.target.value)}
            placeholder="https://..."
            className="w-full rounded-xl border border-line bg-canvas px-3 py-2 text-sm text-fg"
          />
        </div>
        <div>
          <label className="mb-1 block text-xs text-fg">GitHub URL</label>
          <input
            value={githubUrl}
            onChange={(e) => setGithubUrl(e.target.value)}
            placeholder="https://github.com/..."
            className="w-full rounded-xl border border-line bg-canvas px-3 py-2 text-sm text-fg"
          />
        </div>
        <div>
          <label className="mb-1 block text-xs text-fg">LinkedIn URL</label>
          <input
            value={linkedinUrl}
            onChange={(e) => setLinkedinUrl(e.target.value)}
            placeholder="https://linkedin.com/in/..."
            className="w-full rounded-xl border border-line bg-canvas px-3 py-2 text-sm text-fg"
          />
        </div>
        <div>
          <label className="mb-1 block text-xs text-fg">
            Twitter / X URL
          </label>
          <input
            value={twitterUrl}
            onChange={(e) => setTwitterUrl(e.target.value)}
            placeholder="https://x.com/..."
            className="w-full rounded-xl border border-line bg-canvas px-3 py-2 text-sm text-fg"
          />
        </div>
      </div>

      {error && (
        <p className="rounded-lg border border-red-500/30 bg-red-500/10 px-3 py-2 text-xs text-red-300">
          {error}
        </p>
      )}
      {status && (
        <p className="rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-3 py-2 text-xs text-emerald-300">
          {status}
        </p>
      )}

      <button
        type="submit"
        disabled={saving}
        className="inline-flex items-center gap-2 rounded-xl bg-fg px-5 py-2.5 text-sm font-medium text-canvas disabled:opacity-60"
      >
        <Save className="h-4 w-4" />
        {saving ? "Saving..." : "Save Profile"}
      </button>
    </form>
  );
}
