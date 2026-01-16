import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, Plus, Tag, Clock, Trash2, X, FileText, Pencil, Type, Code2 } from "lucide-react";
import { GlitchText } from "@/components/ui/GlitchText";
import { CyberButton } from "@/components/ui/CyberButton";
import { MarkdownRenderer } from "@/components/ui/MarkdownRenderer";
import { useNotes, useCreateNote, useDeleteNote, useUpdateNote } from "@/hooks/useNotes";
import type { Note } from "@/lib/api";

const tagColors: Record<string, string> = {
  important: "bg-cyber-accent/20 text-cyber-accent border-cyber-accent/30",
  code: "bg-cyber-neon/20 text-cyber-neon border-cyber-neon/30",
  concept: "bg-cyber-purple/20 text-cyber-purple border-cyber-purple/30",
  "quick-note": "bg-cyber-yellow/20 text-cyber-yellow border-cyber-yellow/30",
};

interface NoteForm {
  title: string;
  content: string;
  format: "text" | "markdown";
  tags: string[];
}

export function NotesView() {
  const [search, setSearch] = useState("");
  const [activeFilter, setActiveFilter] = useState("all");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [viewingNote, setViewingNote] = useState<Note | null>(null);
  const [editingNote, setEditingNote] = useState<Note | null>(null);
  const [noteForm, setNoteForm] = useState<NoteForm>({ title: "", content: "", format: "text", tags: [] });

  const { data: notes, isLoading } = useNotes(search, activeFilter !== "all" ? activeFilter : undefined);
  const createNote = useCreateNote();
  const deleteNote = useDeleteNote();
  const updateNote = useUpdateNote();

  const filters = ["all", "important", "code", "concept"];

  const openCreateModal = () => {
    setEditingNote(null);
    setNoteForm({ title: "", content: "", format: "text", tags: [] });
    setIsModalOpen(true);
  };

  const openEditModal = (note: Note) => {
    setEditingNote(note);
    setNoteForm({
      title: note.title,
      content: note.content,
      format: note.format || "text",
      tags: note.tags ? JSON.parse(note.tags) : [],
    });
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setEditingNote(null);
    setNoteForm({ title: "", content: "", format: "text", tags: [] });
  };

  const handleSaveNote = () => {
    if (!noteForm.title || !noteForm.content) return;

    if (editingNote) {
      updateNote.mutate(
        { id: editingNote.id, data: noteForm },
        { onSuccess: closeModal }
      );
    } else {
      createNote.mutate(noteForm, { onSuccess: closeModal });
    }
  };

  const toggleTag = (tag: string) => {
    setNoteForm(prev => ({
      ...prev,
      tags: prev.tags.includes(tag)
        ? prev.tags.filter(t => t !== tag)
        : [...prev.tags, tag],
    }));
  };

  const formatDate = (timestamp: number) => {
    return new Date(timestamp * 1000).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const parseTags = (note: Note): string[] => {
    if (!note.tags) return [];
    try {
      return JSON.parse(note.tags);
    } catch {
      return [];
    }
  };

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center"
      >
        <GlitchText className="text-5xl text-transparent bg-clip-text bg-gradient-to-r from-cyber-purple via-cyber-neon to-cyber-accent">
          KNOWLEDGE BASE
        </GlitchText>
        <p className="mt-2 text-gray-400 font-mono">
          Your captured insights and learnings
        </p>
      </motion.div>

      {/* Toolbar */}
      <div className="flex flex-wrap gap-4 items-center justify-between">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search notes..."
            className="w-full pl-10 pr-4 py-2.5 bg-cyber-darker border border-white/10 rounded-lg font-mono text-sm focus:border-cyber-neon transition-colors"
          />
        </div>

        <div className="flex gap-2">
          {filters.map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`px-4 py-2 rounded-lg font-mono text-sm capitalize transition-all ${
                activeFilter === filter
                  ? "bg-cyber-neon/20 text-cyber-neon border border-cyber-neon/30"
                  : "bg-cyber-darker text-gray-400 border border-white/5 hover:border-white/20"
              }`}
            >
              {filter}
            </button>
          ))}
        </div>

        <CyberButton onClick={openCreateModal}>
          <Plus className="w-4 h-4" />
          <span>New Note</span>
        </CyberButton>
      </div>

      {/* Notes Masonry Grid */}
      <div className="columns-1 md:columns-2 lg:columns-3 gap-4 space-y-4">
        <AnimatePresence>
          {isLoading ? (
            [...Array(6)].map((_, i) => (
              <motion.div
                key={`skeleton-${i}`}
                className="h-48 bg-cyber-darker rounded-xl animate-pulse"
              />
            ))
          ) : notes && notes.length > 0 ? (
            notes.map((note: Note, index: number) => (
              <motion.div
                key={note.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ delay: index * 0.05 }}
                className="group relative bg-cyber-darker rounded-xl border border-white/5 overflow-hidden hover:border-cyber-neon/30 transition-all card-hover cursor-pointer break-inside-avoid mb-4"
                onClick={() => setViewingNote(note)}
              >
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-cyber-neon via-cyber-purple to-cyber-accent opacity-0 group-hover:opacity-100 transition-opacity" />

                <div className="p-4 space-y-3">
                  <div className="flex items-start justify-between">
                    <h3 className="font-semibold text-gray-100 line-clamp-1">{note.title}</h3>
                    <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-all">
                      <button
                        onClick={(e) => { e.stopPropagation(); openEditModal(note); }}
                        className="p-1 text-gray-500 hover:text-cyber-neon"
                      >
                        <Pencil className="w-4 h-4" />
                      </button>
                      <button
                        onClick={(e) => { e.stopPropagation(); deleteNote.mutate(note.id); }}
                        className="p-1 text-gray-500 hover:text-cyber-accent"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  {note.format === "markdown" ? (
                    <div className="text-gray-400 text-sm line-clamp-3">
                      <MarkdownRenderer content={note.content} />
                    </div>
                  ) : (
                    <p className="text-gray-400 text-sm line-clamp-3 whitespace-pre-wrap">{note.content}</p>
                  )}

                  <div className="flex flex-wrap gap-1.5">
                    {parseTags(note).map((tag: string) => (
                      <span
                        key={tag}
                        className={`px-2 py-0.5 text-xs rounded-full border ${
                          tagColors[tag] || "bg-white/5 text-gray-400 border-white/10"
                        }`}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center gap-3 text-xs text-gray-500 pt-2 border-t border-white/5">
                    {note.timestamp && (
                      <span className="flex items-center gap-1 text-cyber-neon">
                        <Clock className="w-3 h-3" />
                        {note.timestamp}
                      </span>
                    )}
                    <span className="ml-auto">{formatDate(note.createdAt)}</span>
                  </div>
                </div>
              </motion.div>
            ))
          ) : (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="col-span-full">
              <div className="text-center py-16 space-y-4">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-cyber-dark border border-white/10">
                  <FileText className="w-8 h-8 text-gray-500" />
                </div>
                <p className="text-gray-400">No notes yet</p>
                <p className="text-gray-500 text-sm">Start watching and capture your learnings</p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50 p-4"
            onClick={closeModal}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="w-full max-w-lg bg-cyber-darker rounded-xl border border-white/10 overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between px-6 py-4 border-b border-white/5">
                <h2 className="text-lg font-semibold">{editingNote ? "Edit Note" : "Create Note"}</h2>
                <button onClick={closeModal} className="p-1 text-gray-400 hover:text-white transition-colors">
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="p-6 space-y-4">
                <input
                  type="text"
                  value={noteForm.title}
                  onChange={(e) => setNoteForm({ ...noteForm, title: e.target.value })}
                  placeholder="Note title..."
                  className="w-full px-4 py-3 bg-cyber-dark border border-white/10 rounded-lg focus:border-cyber-neon transition-colors"
                />

                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <p className="text-sm text-gray-400">Content</p>
                    <div className="flex items-center gap-1 bg-cyber-dark rounded-lg p-1">
                      <button
                        type="button"
                        onClick={() => setNoteForm({ ...noteForm, format: "text" })}
                        className={`flex items-center gap-1.5 px-3 py-1.5 rounded text-xs font-mono transition-all ${
                          noteForm.format === "text"
                            ? "bg-cyber-neon/20 text-cyber-neon"
                            : "text-gray-400 hover:text-gray-300"
                        }`}
                      >
                        <Type className="w-3 h-3" />
                        Text
                      </button>
                      <button
                        type="button"
                        onClick={() => setNoteForm({ ...noteForm, format: "markdown" })}
                        className={`flex items-center gap-1.5 px-3 py-1.5 rounded text-xs font-mono transition-all ${
                          noteForm.format === "markdown"
                            ? "bg-cyber-purple/20 text-cyber-purple"
                            : "text-gray-400 hover:text-gray-300"
                        }`}
                      >
                        <Code2 className="w-3 h-3" />
                        Markdown
                      </button>
                    </div>
                  </div>
                  <textarea
                    value={noteForm.content}
                    onChange={(e) => setNoteForm({ ...noteForm, content: e.target.value })}
                    placeholder={noteForm.format === "markdown" ? "Write markdown here... (supports **bold**, *italic*, `code`, etc.)" : "Write your note here..."}
                    rows={5}
                    className="w-full px-4 py-3 bg-cyber-dark border border-white/10 rounded-lg resize-none focus:border-cyber-neon transition-colors font-mono text-sm"
                  />
                </div>

                <div className="space-y-2">
                  <p className="text-sm text-gray-400 flex items-center gap-2">
                    <Tag className="w-4 h-4" />
                    Tags
                  </p>
                  <div className="flex gap-2">
                    {["important", "code", "concept"].map((tag) => (
                      <button
                        key={tag}
                        onClick={() => toggleTag(tag)}
                        className={`px-3 py-1.5 rounded-lg text-sm capitalize transition-all ${
                          noteForm.tags.includes(tag)
                            ? tagColors[tag]
                            : "bg-cyber-dark text-gray-400 border border-white/10"
                        }`}
                      >
                        {tag}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex justify-end gap-3 px-6 py-4 border-t border-white/5">
                <CyberButton variant="secondary" onClick={closeModal}>
                  Cancel
                </CyberButton>
                <CyberButton
                  onClick={handleSaveNote}
                  loading={createNote.isPending || updateNote.isPending}
                  disabled={!noteForm.title || !noteForm.content}
                >
                  {editingNote ? "Update" : "Save"}
                </CyberButton>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* View Modal */}
      <AnimatePresence>
        {viewingNote && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4"
            onClick={() => setViewingNote(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="w-full max-w-2xl max-h-[80vh] bg-cyber-darker rounded-xl border border-white/10 overflow-hidden flex flex-col"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Header */}
              <div className="flex items-center justify-between px-6 py-4 border-b border-white/5 shrink-0">
                <div className="flex-1">
                  <h2 className="text-xl font-semibold text-cyber-neon">{viewingNote.title}</h2>
                  <div className="flex items-center gap-3 mt-1 text-xs text-gray-500">
                    {viewingNote.timestamp && (
                      <span className="flex items-center gap-1 text-cyber-purple">
                        <Clock className="w-3 h-3" />
                        {viewingNote.timestamp}
                      </span>
                    )}
                    <span>{formatDate(viewingNote.createdAt)}</span>
                    {viewingNote.format === "markdown" && (
                      <span className="px-2 py-0.5 bg-cyber-purple/20 text-cyber-purple rounded text-xs">
                        Markdown
                      </span>
                    )}
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setViewingNote(null);
                      openEditModal(viewingNote);
                    }}
                    className="p-2 text-gray-400 hover:text-cyber-neon transition-colors"
                    title="Edit"
                  >
                    <Pencil className="w-5 h-5" />
                  </button>
                  <button
                    onClick={() => setViewingNote(null)}
                    className="p-2 text-gray-400 hover:text-white transition-colors"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
              </div>

              {/* Content */}
              <div className="flex-1 overflow-y-auto p-6">
                {viewingNote.format === "markdown" ? (
                  <MarkdownRenderer content={viewingNote.content} />
                ) : (
                  <p className="text-gray-300 whitespace-pre-wrap leading-relaxed">{viewingNote.content}</p>
                )}
              </div>

              {/* Tags */}
              {parseTags(viewingNote).length > 0 && (
                <div className="px-6 py-4 border-t border-white/5 shrink-0">
                  <div className="flex flex-wrap gap-2">
                    {parseTags(viewingNote).map((tag: string) => (
                      <span
                        key={tag}
                        className={`px-3 py-1 text-sm rounded-full border ${
                          tagColors[tag] || "bg-white/5 text-gray-400 border-white/10"
                        }`}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
