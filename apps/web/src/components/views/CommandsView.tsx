import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Terminal, Copy, Trash2, Check, FolderOpen, FileText, Cpu, Wifi, Code, MoreHorizontal, Edit2, X, Type, Code2 } from "lucide-react";
import { GlitchText } from "@/components/ui/GlitchText";
import { TerminalCard } from "@/components/ui/TerminalCard";
import { CyberButton } from "@/components/ui/CyberButton";
import { MarkdownRenderer } from "@/components/ui/MarkdownRenderer";
import { useCommands, useCreateCommand, useDeleteCommand, useUpdateCommand } from "@/hooks/useCommands";
import type { CreateCommandInput, Command } from "@/lib/api";

const categoryIcons: Record<string, typeof Terminal> = {
  files: FolderOpen,
  text: FileText,
  system: Cpu,
  network: Wifi,
  scripting: Code,
  other: MoreHorizontal,
};

const categoryColors: Record<string, string> = {
  files: "from-green-500 to-emerald-600",
  text: "from-blue-500 to-cyan-600",
  system: "from-orange-500 to-red-600",
  network: "from-purple-500 to-violet-600",
  scripting: "from-yellow-500 to-amber-600",
  other: "from-gray-500 to-slate-600",
};

export function CommandsView() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [copiedId, setCopiedId] = useState<number | null>(null);
  const [viewingCommand, setViewingCommand] = useState<Command | null>(null);
  const [editingCommand, setEditingCommand] = useState<Command | null>(null);
  const [newCommand, setNewCommand] = useState<CreateCommandInput>({
    command: "",
    description: "",
    format: "text",
    category: "files",
    example: "",
  });

  const { data: commands, isLoading } = useCommands(
    activeCategory !== "all" ? activeCategory : undefined
  );
  const createCommand = useCreateCommand();
  const deleteCommand = useDeleteCommand();
  const updateCommand = useUpdateCommand();

  const categories = ["all", "files", "text", "system", "network", "scripting", "other"];

  const handleCopy = async (command: string, id: number) => {
    await navigator.clipboard.writeText(command);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleCreate = () => {
    if (!newCommand.command || !newCommand.description) return;

    createCommand.mutate(newCommand, {
      onSuccess: () => {
        setNewCommand({
          command: "",
          description: "",
          format: "text",
          category: "files",
          example: "",
        });
      },
    });
  };

  const handleEdit = (cmd: Command) => {
    setEditingCommand(cmd);
  };

  const handleSaveEdit = () => {
    if (!editingCommand) return;

    updateCommand.mutate(
      {
        id: editingCommand.id,
        data: {
          command: editingCommand.command,
          description: editingCommand.description,
          format: editingCommand.format as "text" | "markdown",
          category: editingCommand.category as CreateCommandInput["category"],
          example: editingCommand.example || undefined,
        },
      },
      {
        onSuccess: () => {
          setEditingCommand(null);
        },
      }
    );
  };

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center"
      >
        <GlitchText className="text-5xl text-transparent bg-clip-text bg-gradient-to-r from-cyber-yellow via-cyber-neon to-cyber-purple">
          COMMAND VAULT
        </GlitchText>
        <p className="mt-2 text-gray-400 font-mono">
          Your collection of bash commands
        </p>
      </motion.div>

      {/* Add Command Terminal */}
      <TerminalCard title="~/add-command" glowColor="cyan">
        <div className="space-y-4">
          {/* Command input */}
          <div className="flex items-center gap-3 bg-cyber-black rounded-lg px-4 py-3 border border-white/10">
            <span className="text-cyber-neon font-mono font-bold">$</span>
            <input
              type="text"
              value={newCommand.command}
              onChange={(e) => setNewCommand({ ...newCommand, command: e.target.value })}
              placeholder="ls -la"
              className="flex-1 bg-transparent border-none outline-none font-mono text-gray-100 placeholder-gray-500"
            />
          </div>

          {/* Description input with format toggle */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-500 font-mono"># Description</span>
              <div className="flex items-center gap-1 bg-cyber-black rounded-lg p-1">
                <button
                  type="button"
                  onClick={() => setNewCommand({ ...newCommand, format: "text" })}
                  className={`flex items-center gap-1.5 px-2 py-1 rounded text-xs font-mono transition-all ${
                    newCommand.format === "text"
                      ? "bg-cyber-neon/20 text-cyber-neon"
                      : "text-gray-400 hover:text-gray-300"
                  }`}
                >
                  <Type className="w-3 h-3" />
                  Text
                </button>
                <button
                  type="button"
                  onClick={() => setNewCommand({ ...newCommand, format: "markdown" })}
                  className={`flex items-center gap-1.5 px-2 py-1 rounded text-xs font-mono transition-all ${
                    newCommand.format === "markdown"
                      ? "bg-cyber-purple/20 text-cyber-purple"
                      : "text-gray-400 hover:text-gray-300"
                  }`}
                >
                  <Code2 className="w-3 h-3" />
                  MD
                </button>
              </div>
            </div>
            <textarea
              value={newCommand.description}
              onChange={(e) => setNewCommand({ ...newCommand, description: e.target.value })}
              placeholder={newCommand.format === "markdown" ? "Markdown description... (supports **bold**, `code`, etc.)" : "List all files including hidden ones"}
              rows={2}
              className="w-full bg-cyber-black rounded-lg px-4 py-3 border border-white/10 font-mono text-sm text-gray-300 placeholder-gray-500 resize-none"
            />
          </div>

          {/* Category and submit */}
          <div className="flex items-center gap-4 pt-2 border-t border-white/5">
            <div className="flex items-center gap-2">
              <span className="text-sm text-gray-500">Category:</span>
              <select
                value={newCommand.category}
                onChange={(e) =>
                  setNewCommand((prev: CreateCommandInput) => ({
                    ...prev,
                    category: e.target.value as CreateCommandInput["category"],
                  }))
                }
                className="bg-cyber-dark border border-white/10 rounded-lg px-3 py-1.5 text-sm font-mono focus:border-cyber-neon transition-colors"
              >
                {categories.slice(1).map((cat) => (
                  <option key={cat} value={cat}>
                    {cat.charAt(0).toUpperCase() + cat.slice(1)}
                  </option>
                ))}
              </select>
            </div>

            <CyberButton
              onClick={handleCreate}
              loading={createCommand.isPending}
              disabled={!newCommand.command || !newCommand.description}
              className="ml-auto"
            >
              Add to Vault
            </CyberButton>
          </div>
        </div>
      </TerminalCard>

      {/* Category Filters */}
      <div className="flex flex-wrap gap-2 justify-center">
        {categories.map((cat) => {
          const Icon = categoryIcons[cat] || Terminal;
          const isActive = activeCategory === cat;

          return (
            <motion.button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg font-mono text-sm capitalize transition-all ${
                isActive
                  ? "bg-cyber-neon/20 text-cyber-neon border border-cyber-neon/30"
                  : "bg-cyber-darker text-gray-400 border border-white/5 hover:border-white/20"
              }`}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              {cat !== "all" && <Icon className="w-4 h-4" />}
              {cat}
            </motion.button>
          );
        })}
      </div>

      {/* Commands Masonry Grid */}
      <div className="columns-1 md:columns-2 gap-4 space-y-4">
        <AnimatePresence mode="popLayout">
          {isLoading ? (
            [...Array(4)].map((_, i) => (
              <motion.div
                key={`skeleton-${i}`}
                className="h-32 bg-cyber-darker rounded-xl animate-pulse"
              />
            ))
          ) : commands && commands.length > 0 ? (
            commands.map((cmd: Command, index: number) => {
              const Icon = categoryIcons[cmd.category] || Terminal;
              const gradientColor = categoryColors[cmd.category] || categoryColors.other;

              return (
                <motion.div
                  key={cmd.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ delay: index * 0.05 }}
                  className="group relative bg-cyber-darker rounded-xl border border-white/5 overflow-hidden hover:border-cyber-neon/20 transition-all cursor-pointer break-inside-avoid mb-4"
                  onClick={() => setViewingCommand(cmd)}
                >
                  {/* Category gradient bar */}
                  <div
                    className={`absolute top-0 left-0 w-1 h-full bg-gradient-to-b ${gradientColor}`}
                  />

                  <div className="p-4 pl-5 space-y-3">
                    {/* Header */}
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Icon className="w-4 h-4 text-gray-500" />
                        <span className="text-xs text-gray-500 capitalize font-mono">
                          {cmd.category}
                        </span>
                      </div>

                      <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button
                          onClick={(e) => { e.stopPropagation(); handleCopy(cmd.command, cmd.id); }}
                          className="p-1.5 text-gray-500 hover:text-cyber-neon transition-colors"
                        >
                          {copiedId === cmd.id ? (
                            <Check className="w-4 h-4 text-green-500" />
                          ) : (
                            <Copy className="w-4 h-4" />
                          )}
                        </button>
                        <button
                          onClick={(e) => { e.stopPropagation(); handleEdit(cmd); }}
                          className="p-1.5 text-gray-500 hover:text-cyber-purple transition-colors"
                        >
                          <Edit2 className="w-4 h-4" />
                        </button>
                        <button
                          onClick={(e) => { e.stopPropagation(); deleteCommand.mutate(cmd.id); }}
                          className="p-1.5 text-gray-500 hover:text-cyber-accent transition-colors"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>

                    {/* Command */}
                    <div className="bg-cyber-black/50 rounded-lg p-3">
                      <code className="text-cyber-neon font-mono text-sm">
                        $ {cmd.command}
                      </code>
                    </div>

                    {/* Description */}
                    {cmd.format === "markdown" ? (
                      <MarkdownRenderer content={cmd.description} className="text-sm" />
                    ) : (
                      <p className="text-gray-400 text-sm whitespace-pre-wrap">{cmd.description}</p>
                    )}
                  </div>
                </motion.div>
              );
            })
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="col-span-full"
            >
              <div className="text-center py-16 space-y-4">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-cyber-dark border border-white/10">
                  <Terminal className="w-8 h-8 text-gray-500" />
                </div>
                <p className="text-gray-400">No commands saved</p>
                <p className="text-gray-500 text-sm">
                  Add commands as you learn them
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Edit Modal */}
      <AnimatePresence>
        {editingCommand && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4"
            onClick={() => setEditingCommand(null)}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-cyber-darker rounded-xl border border-white/10 w-full max-w-lg overflow-hidden"
            >
              {/* Modal Header */}
              <div className="flex items-center justify-between px-6 py-4 border-b border-white/10">
                <h3 className="text-lg font-semibold text-cyber-neon font-mono">
                  Edit Command
                </h3>
                <button
                  onClick={() => setEditingCommand(null)}
                  className="p-1 text-gray-500 hover:text-gray-300 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Modal Body */}
              <div className="p-6 space-y-4">
                {/* Command input */}
                <div>
                  <label className="block text-sm text-gray-400 mb-2 font-mono">Command</label>
                  <div className="flex items-center gap-3 bg-cyber-black rounded-lg px-4 py-3 border border-white/10">
                    <span className="text-cyber-neon font-mono font-bold">$</span>
                    <input
                      type="text"
                      value={editingCommand.command}
                      onChange={(e) =>
                        setEditingCommand({ ...editingCommand, command: e.target.value })
                      }
                      className="flex-1 bg-transparent border-none outline-none font-mono text-gray-100"
                    />
                  </div>
                </div>

                {/* Description input */}
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <label className="text-sm text-gray-400 font-mono">Description</label>
                    <div className="flex items-center gap-1 bg-cyber-black rounded-lg p-1">
                      <button
                        type="button"
                        onClick={() => setEditingCommand({ ...editingCommand, format: "text" })}
                        className={`flex items-center gap-1.5 px-2 py-1 rounded text-xs font-mono transition-all ${
                          editingCommand.format === "text"
                            ? "bg-cyber-neon/20 text-cyber-neon"
                            : "text-gray-400 hover:text-gray-300"
                        }`}
                      >
                        <Type className="w-3 h-3" />
                        Text
                      </button>
                      <button
                        type="button"
                        onClick={() => setEditingCommand({ ...editingCommand, format: "markdown" })}
                        className={`flex items-center gap-1.5 px-2 py-1 rounded text-xs font-mono transition-all ${
                          editingCommand.format === "markdown"
                            ? "bg-cyber-purple/20 text-cyber-purple"
                            : "text-gray-400 hover:text-gray-300"
                        }`}
                      >
                        <Code2 className="w-3 h-3" />
                        MD
                      </button>
                    </div>
                  </div>
                  <textarea
                    value={editingCommand.description}
                    onChange={(e) =>
                      setEditingCommand({ ...editingCommand, description: e.target.value })
                    }
                    placeholder={editingCommand.format === "markdown" ? "Markdown description..." : "Description..."}
                    rows={3}
                    className="w-full bg-cyber-black rounded-lg px-4 py-3 border border-white/10 font-mono text-sm text-gray-300 resize-none"
                  />
                </div>

                {/* Category select */}
                <div>
                  <label className="block text-sm text-gray-400 mb-2 font-mono">Category</label>
                  <select
                    value={editingCommand.category}
                    onChange={(e) =>
                      setEditingCommand({ ...editingCommand, category: e.target.value })
                    }
                    className="w-full bg-cyber-black border border-white/10 rounded-lg px-4 py-3 font-mono text-sm focus:border-cyber-neon transition-colors"
                  >
                    {categories.slice(1).map((cat) => (
                      <option key={cat} value={cat}>
                        {cat.charAt(0).toUpperCase() + cat.slice(1)}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Modal Footer */}
              <div className="flex items-center justify-end gap-3 px-6 py-4 border-t border-white/10">
                <CyberButton
                  onClick={() => setEditingCommand(null)}
                  variant="ghost"
                >
                  Cancel
                </CyberButton>
                <CyberButton
                  onClick={handleSaveEdit}
                  loading={updateCommand.isPending}
                >
                  Save Changes
                </CyberButton>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* View Modal */}
      <AnimatePresence>
        {viewingCommand && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4"
            onClick={() => setViewingCommand(null)}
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
                <div className="flex items-center gap-3">
                  {(() => {
                    const Icon = categoryIcons[viewingCommand.category] || Terminal;
                    return <Icon className="w-5 h-5 text-gray-400" />;
                  })()}
                  <span className="text-sm text-gray-400 capitalize font-mono">
                    {viewingCommand.category}
                  </span>
                  {viewingCommand.format === "markdown" && (
                    <span className="px-2 py-0.5 bg-cyber-purple/20 text-cyber-purple rounded text-xs">
                      Markdown
                    </span>
                  )}
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleCopy(viewingCommand.command, viewingCommand.id);
                    }}
                    className="p-2 text-gray-400 hover:text-cyber-neon transition-colors"
                    title="Copy command"
                  >
                    {copiedId === viewingCommand.id ? (
                      <Check className="w-5 h-5 text-green-500" />
                    ) : (
                      <Copy className="w-5 h-5" />
                    )}
                  </button>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setViewingCommand(null);
                      handleEdit(viewingCommand);
                    }}
                    className="p-2 text-gray-400 hover:text-cyber-purple transition-colors"
                    title="Edit"
                  >
                    <Edit2 className="w-5 h-5" />
                  </button>
                  <button
                    onClick={() => setViewingCommand(null)}
                    className="p-2 text-gray-400 hover:text-white transition-colors"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
              </div>

              {/* Command */}
              <div className="px-6 py-4 bg-cyber-black/30 border-b border-white/5">
                <code className="text-cyber-neon font-mono text-lg">
                  $ {viewingCommand.command}
                </code>
              </div>

              {/* Description */}
              <div className="flex-1 overflow-y-auto p-6">
                <h4 className="text-sm text-gray-500 font-mono mb-3"># Description</h4>
                {viewingCommand.format === "markdown" ? (
                  <MarkdownRenderer content={viewingCommand.description} />
                ) : (
                  <p className="text-gray-300 whitespace-pre-wrap leading-relaxed">{viewingCommand.description}</p>
                )}

                {viewingCommand.example && (
                  <div className="mt-6">
                    <h4 className="text-sm text-gray-500 font-mono mb-3"># Example</h4>
                    <div className="bg-cyber-black rounded-lg p-4 border border-white/10">
                      <code className="text-cyber-neon font-mono text-sm">{viewingCommand.example}</code>
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
