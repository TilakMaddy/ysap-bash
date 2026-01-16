import { useState, useEffect, useRef, useCallback } from "react";
import { motion } from "framer-motion";
import { Bookmark, Clock, Send, RefreshCw } from "lucide-react";
import { GlitchText } from "@/components/ui/GlitchText";
import { TerminalCard } from "@/components/ui/TerminalCard";
import { CyberButton } from "@/components/ui/CyberButton";
import { useCreateNote } from "@/hooks/useNotes";
import { useMarkers, useCreateMarker } from "@/hooks/useMarkers";
import { useProgress, useUpdateProgress } from "@/hooks/useProgress";
import type { Marker } from "@/lib/api";

const DEFAULT_VIDEO_URL = "https://www.youtube.com/watch?v=Sx9zG7wa4FA";
const VIDEO_ID = "Sx9zG7wa4FA";
const TOTAL_DURATION = 25200; // 7 hours in seconds

declare global {
  interface Window {
    YT: {
      Player: new (elementId: string, config: {
        videoId: string;
        playerVars?: Record<string, number | string>;
        events?: {
          onReady?: (event: { target: YTPlayer }) => void;
          onStateChange?: (event: { data: number }) => void;
        };
      }) => YTPlayer;
    };
    onYouTubeIframeAPIReady: () => void;
  }
}

interface YTPlayer {
  getCurrentTime: () => number;
  seekTo: (seconds: number, allowSeekAhead: boolean) => void;
  playVideo: () => void;
  pauseVideo: () => void;
  destroy: () => void;
}

export function LearnView() {
  const [quickNote, setQuickNote] = useState("");
  const [currentTime, setCurrentTime] = useState("00:00:00");
  const [currentSeconds, setCurrentSeconds] = useState(0);
  const playerRef = useRef<YTPlayer | null>(null);
  const playerContainerRef = useRef<HTMLDivElement>(null);

  const createNote = useCreateNote();
  const createMarker = useCreateMarker();
  const { data: progressData } = useProgress();
  const updateProgress = useUpdateProgress();
  const { data: markers } = useMarkers();

  const formatTime = (seconds: number): string => {
    const h = Math.floor(seconds / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    const s = Math.floor(seconds % 60);
    return `${h.toString().padStart(2, "0")}:${m.toString().padStart(2, "0")}:${s.toString().padStart(2, "0")}`;
  };

  // Capture current time from YouTube player
  const captureCurrentTime = useCallback(() => {
    if (playerRef.current) {
      const seconds = Math.floor(playerRef.current.getCurrentTime());
      setCurrentSeconds(seconds);
      setCurrentTime(formatTime(seconds));
    }
  }, []);

  // Track if player has been initialized
  const playerInitialized = useRef(false);
  const initialPosition = useRef<number | null>(null);

  // Capture initial position from progress data (only once)
  useEffect(() => {
    if (progressData && initialPosition.current === null) {
      initialPosition.current = progressData.progress?.lastPosition || 0;
    }
  }, [progressData]);

  // Initialize YouTube IFrame API (only once)
  useEffect(() => {
    // Wait for initial position to be set
    if (initialPosition.current === null && progressData === undefined) return;
    if (playerInitialized.current) return;

    const startTime = initialPosition.current || 0;
    playerInitialized.current = true;

    // Load YouTube IFrame API script if not already loaded
    if (!window.YT) {
      const tag = document.createElement("script");
      tag.src = "https://www.youtube.com/iframe_api";
      const firstScriptTag = document.getElementsByTagName("script")[0];
      firstScriptTag.parentNode?.insertBefore(tag, firstScriptTag);

      window.onYouTubeIframeAPIReady = () => {
        createPlayer(startTime);
      };
    } else {
      createPlayer(startTime);
    }

    function createPlayer(start: number) {
      if (playerContainerRef.current && !playerRef.current) {
        playerRef.current = new window.YT.Player("youtube-player", {
          videoId: VIDEO_ID,
          playerVars: {
            start: Math.floor(start),
            enablejsapi: 1,
            modestbranding: 1,
            rel: 0,
          },
          events: {
            onReady: () => {
              // Update time every second
              setInterval(() => {
                if (playerRef.current) {
                  const seconds = Math.floor(playerRef.current.getCurrentTime());
                  setCurrentSeconds(seconds);
                  setCurrentTime(formatTime(seconds));
                }
              }, 1000);
            },
          },
        });
      }
    }
  }, [progressData]);

  // Save progress when leaving the page
  useEffect(() => {
    const saveOnUnload = () => {
      if (playerRef.current) {
        const position = Math.floor(playerRef.current.getCurrentTime());
        // Use sendBeacon for reliable save on page unload
        navigator.sendBeacon(
          "/api/progress",
          JSON.stringify({
            videoUrl: DEFAULT_VIDEO_URL,
            totalDuration: TOTAL_DURATION,
            lastPosition: position,
          })
        );
      }
    };

    window.addEventListener("beforeunload", saveOnUnload);
    return () => window.removeEventListener("beforeunload", saveOnUnload);
  }, []);

  // Auto-save progress every second
  useEffect(() => {
    const saveInterval = setInterval(() => {
      if (playerRef.current) {
        const position = Math.floor(playerRef.current.getCurrentTime());
        if (position > 0) {
          updateProgress.mutate({
            videoUrl: DEFAULT_VIDEO_URL,
            totalDuration: TOTAL_DURATION,
            lastPosition: position,
          });
        }
      }
    }, 1000);

    // Initial save on mount
    updateProgress.mutate({
      videoUrl: DEFAULT_VIDEO_URL,
      totalDuration: TOTAL_DURATION,
    });

    return () => clearInterval(saveInterval);
  }, []);

  const [noteSaved, setNoteSaved] = useState(false);

  const handleQuickNote = () => {
    if (!quickNote.trim()) return;

    createNote.mutate(
      {
        title: `Note at ${currentTime}`,
        content: quickNote,
        timestamp: currentTime,
        tags: ["quick-note"],
      },
      {
        onSuccess: () => {
          setQuickNote("");
          setNoteSaved(true);
          setTimeout(() => setNoteSaved(false), 2000);
        },
      }
    );
  };

  const handleAddMarker = () => {
    // First capture the current time from the player
    captureCurrentTime();

    const label = prompt("Enter a label for this timestamp:");
    if (!label) return;

    // Get seconds from the player directly
    const seconds = playerRef.current ? Math.floor(playerRef.current.getCurrentTime()) : currentSeconds;
    const timestamp = formatTime(seconds);

    createMarker.mutate({
      timestamp,
      seconds,
      label,
      color: "#4fffef",
    });
  };

  // Jump to a marker in the video
  const handleMarkerClick = (seconds: number) => {
    if (playerRef.current) {
      playerRef.current.seekTo(seconds, true);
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
        <GlitchText className="text-5xl text-transparent bg-clip-text bg-gradient-to-r from-cyber-neon via-cyber-purple to-cyber-accent">
          BASH MASTERY
        </GlitchText>
        <p className="mt-2 text-gray-400 font-mono">
          7-Hour Deep Dive into Shell Scripting
        </p>
      </motion.div>

      {/* Video Section */}
      <TerminalCard title="~/video-player" className="overflow-visible">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="space-y-4"
        >
          <div ref={playerContainerRef} className="aspect-video bg-black rounded-lg overflow-hidden glow-cyan">
            <div id="youtube-player" className="w-full h-full" />
          </div>

          {/* Timeline markers */}
          {markers && markers.length > 0 && (
            <div className="relative h-2 bg-cyber-dark rounded-full overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-r from-cyber-neon/20 to-cyber-purple/20" />
              {markers.map((marker: Marker) => (
                <motion.div
                  key={marker.id}
                  className="absolute top-0 w-3 h-3 -mt-0.5 rounded-full cursor-pointer"
                  style={{
                    left: `${(marker.seconds / TOTAL_DURATION) * 100}%`,
                    backgroundColor: marker.color,
                  }}
                  title={`${marker.label} (${marker.timestamp})`}
                  whileHover={{ scale: 1.5 }}
                  onClick={() => handleMarkerClick(marker.seconds)}
                />
              ))}
            </div>
          )}

          <div className="flex justify-between items-center">
            <div className="flex items-center gap-3">
              <span className="font-mono text-cyber-neon text-lg">{currentTime}</span>
              <CyberButton onClick={captureCurrentTime} variant="ghost" size="sm">
                <RefreshCw className="w-4 h-4" />
                <span>Sync</span>
              </CyberButton>
            </div>
            <CyberButton onClick={handleAddMarker} variant="secondary" size="sm">
              <Bookmark className="w-4 h-4" />
              <span>Mark Timestamp</span>
            </CyberButton>
          </div>
        </motion.div>
      </TerminalCard>

      {/* Quick Note Section */}
      <TerminalCard title="~/quick-notes" glowColor="purple">
        <div className="space-y-4">
          <div className="flex items-center gap-3 text-sm">
            <span className="font-mono text-cyber-purple">$</span>
            <span className="text-gray-400">capture_thought</span>
            <div className="flex items-center gap-2 ml-auto text-cyber-neon">
              <Clock className="w-4 h-4" />
              <span className="font-mono">{currentTime}</span>
            </div>
          </div>

          <div className="relative">
            <textarea
              value={quickNote}
              onChange={(e) => setQuickNote(e.target.value)}
              placeholder="Type your quick note here... Press Ctrl+Enter to save"
              className="w-full h-32 px-4 py-3 bg-cyber-black border border-cyber-purple/30 rounded-lg font-mono text-sm resize-none focus:border-cyber-purple transition-colors"
              onKeyDown={(e) => {
                if (e.key === "Enter" && e.ctrlKey) {
                  handleQuickNote();
                }
              }}
            />

            <motion.div
              className="absolute bottom-3 right-3"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <button
                onClick={handleQuickNote}
                disabled={!quickNote.trim() || createNote.isPending}
                className="p-2 bg-cyber-purple/20 rounded-lg text-cyber-purple hover:bg-cyber-purple/30 transition-colors disabled:opacity-50"
              >
                <Send className="w-5 h-5" />
              </button>
            </motion.div>
          </div>

          {noteSaved ? (
            <p className="text-xs text-cyber-neon font-mono">
              Note saved! Check the Notes tab to view it.
            </p>
          ) : (
            <p className="text-xs text-gray-500 font-mono">
              Pro tip: Use Ctrl+Enter to quickly save your note
            </p>
          )}
        </div>
      </TerminalCard>

      {/* Markers List */}
      {markers && markers.length > 0 && (
        <TerminalCard title="~/bookmarks" glowColor="accent">
          <div className="space-y-2">
            {markers.map((marker: Marker, index: number) => (
              <motion.div
                key={marker.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.05 }}
                onClick={() => handleMarkerClick(marker.seconds)}
                className="flex items-center gap-3 p-3 bg-cyber-dark/50 rounded-lg hover:bg-cyber-dark transition-colors group cursor-pointer"
              >
                <div
                  className="w-2 h-2 rounded-full"
                  style={{ backgroundColor: marker.color }}
                />
                <span className="font-mono text-cyber-neon text-sm hover:underline">
                  {marker.timestamp}
                </span>
                <span className="text-gray-300 flex-1">{marker.label}</span>
                <span className="text-xs text-gray-500 opacity-0 group-hover:opacity-100 transition-opacity">
                  Click to jump
                </span>
              </motion.div>
            ))}
          </div>
        </TerminalCard>
      )}
    </div>
  );
}
