"use client";

import { useEffect, useState } from "react";
import { Pencil, Plus, Trash2 } from "lucide-react";
import { getApiErrorMessage } from "@/lib/axios";
import {
  createSkill,
  deleteSkill,
  fetchSkills,
  updateSkill,
} from "@/lib/portfolioApi";
import { Skill } from "@/types/portfolio";

export default function SkillsManager() {
  const [skills, setSkills] = useState<Skill[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const [name, setName] = useState("");
  const [category, setCategory] = useState("Frontend");
  const [proficiency, setProficiency] = useState("");
  const [sortOrder, setSortOrder] = useState(0);

  async function loadSkills() {
    try {
      setSkills(await fetchSkills());
    } catch (err) {
      setError(getApiErrorMessage(err, "Failed to load skills"));
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadSkills();
  }, []);

  function resetForm() {
    setEditingId(null);
    setName("");
    setCategory("Frontend");
    setProficiency("");
    setSortOrder(0);
  }

  function startEdit(skill: Skill) {
    setEditingId(skill.id);
    setName(skill.name);
    setCategory(skill.category);
    setProficiency(skill.proficiency ?? "");
    setSortOrder(skill.sortOrder);
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    const payload = {
      name,
      category,
      proficiency: proficiency || null,
      sortOrder: Number(sortOrder) || 0,
    };

    try {
      if (editingId) {
        await updateSkill(editingId, payload);
      } else {
        await createSkill(payload);
      }
      resetForm();
      await loadSkills();
    } catch (err) {
      setError(getApiErrorMessage(err, "Could not save skill"));
    }
  }

  async function handleDelete(id: string) {
    setError(null);
    try {
      await deleteSkill(id);
      await loadSkills();
    } catch (err) {
      setError(getApiErrorMessage(err, "Could not delete skill"));
    }
  }

  return (
    <div className="space-y-6">
      <form onSubmit={handleSubmit} className="border border-line bg-raised space-y-4 rounded-2xl p-6">
        <h2 className="text-lg font-semibold text-fg">
          {editingId ? "Edit Skill" : "Add Skill"}
        </h2>

        <div className="grid gap-4 sm:grid-cols-4">
          <input
            required
            placeholder="Skill name (e.g. Docker)"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="rounded-xl border border-line bg-canvas px-3 py-2 text-sm text-fg"
          />
          <input
            required
            placeholder="Category (e.g. Backend)"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="rounded-xl border border-line bg-canvas px-3 py-2 text-sm text-fg"
          />
          <input
            placeholder="Proficiency (optional)"
            value={proficiency}
            onChange={(e) => setProficiency(e.target.value)}
            className="rounded-xl border border-line bg-canvas px-3 py-2 text-sm text-fg"
          />
          <input
            type="number"
            placeholder="Sort order"
            value={sortOrder}
            onChange={(e) => setSortOrder(Number(e.target.value))}
            className="rounded-xl border border-line bg-canvas px-3 py-2 text-sm text-fg"
          />
        </div>

        {error && (
          <p className="rounded-lg border border-red-500/30 bg-red-500/10 px-3 py-2 text-xs text-red-300">
            {error}
          </p>
        )}

        <div className="flex gap-3">
          <button
            type="submit"
            className="inline-flex items-center gap-2 rounded-xl bg-fg px-4 py-2 text-sm font-medium text-canvas"
          >
            <Plus className="h-4 w-4" />
            {editingId ? "Update Skill" : "Add Skill"}
          </button>
          {editingId && (
            <button
              type="button"
              onClick={resetForm}
              className="rounded-xl border border-line px-4 py-2 text-sm text-fg"
            >
              Cancel
            </button>
          )}
        </div>
      </form>

      <div className="border border-line bg-raised rounded-2xl p-6">
        <h3 className="text-sm font-semibold text-fg">
          Existing Skills ({skills.length})
        </h3>

        {loading ? (
          <p className="mt-4 text-sm text-muted">Loading skills...</p>
        ) : skills.length === 0 ? (
          <p className="mt-4 text-sm text-subtle">No skills added yet.</p>
        ) : (
          <div className="mt-4 divide-y divide-white/10">
            {skills.map((skill) => (
              <div
                key={skill.id}
                className="flex flex-wrap items-center justify-between gap-3 py-3"
              >
                <div>
                  <span className="text-sm font-medium text-fg">
                    {skill.name}
                  </span>
                  <span className="ml-2 text-xs text-cyan-300">
                    {skill.category}
                  </span>
                  {skill.proficiency && (
                    <span className="ml-2 rounded bg-white/10 px-2 py-0.5 text-[11px] text-fg">
                      {skill.proficiency}
                    </span>
                  )}
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => startEdit(skill)}
                    className="rounded-lg border border-line p-1.5 text-fg hover:text-fg"
                    aria-label="Edit skill"
                  >
                    <Pencil className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDelete(skill.id)}
                    className="rounded-lg border border-red-500/20 p-1.5 text-red-300 hover:bg-red-500/10"
                    aria-label="Delete skill"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
