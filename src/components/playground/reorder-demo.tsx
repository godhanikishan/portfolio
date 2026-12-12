"use client";

import { ArrowDown, ArrowUp, GripVertical, Hash } from "lucide-react";
import { MotionConfig, Reorder, useDragControls } from "motion/react";
import { useState } from "react";

// Made-up channel names, for the demo only.
const initial = ["announcements", "introductions", "events", "jobs", "off-topic"];

const arrow =
  "inline-flex size-10 items-center justify-center rounded-lg transition-colors hover:bg-card-soft aria-disabled:opacity-30 sm:size-8";

function Row({
  channel,
  index,
  count,
  onMove,
  onDrop,
}: {
  channel: string;
  index: number;
  count: number;
  onMove: (index: number, direction: -1 | 1) => void;
  onDrop: (channel: string) => void;
}) {
  // Dragging starts from the grip only, so a finger on the rest of the row still scrolls the page.
  const controls = useDragControls();

  return (
    <Reorder.Item
      value={channel}
      dragListener={false}
      dragControls={controls}
      onDragEnd={() => onDrop(channel)}
      whileDrag={{ scale: 1.03, boxShadow: "0 12px 30px rgb(0 0 0 / 0.18)" }}
      className="flex select-none items-center gap-2 rounded-xl border border-line bg-card py-1 pl-1 pr-1.5 sm:py-2"
    >
      <span
        onPointerDown={(event) => controls.start(event)}
        className="inline-flex size-10 shrink-0 cursor-grab touch-none items-center justify-center rounded-lg text-muted hover:bg-card-soft active:cursor-grabbing sm:size-8"
        aria-hidden
      >
        <GripVertical className="size-4" />
      </span>
      <Hash className="size-4 shrink-0 text-accent" aria-hidden />
      <span className="min-w-0 flex-1 truncate text-sm font-medium">{channel}</span>
      {/* aria-disabled, not disabled: a disabled button would drop keyboard focus when a row reaches the top or bottom. */}
      <button
        type="button"
        onClick={() => onMove(index, -1)}
        aria-disabled={index === 0}
        aria-label={`Move ${channel} up`}
        className={arrow}
      >
        <ArrowUp className="size-4" aria-hidden />
      </button>
      <button
        type="button"
        onClick={() => onMove(index, 1)}
        aria-disabled={index === count - 1}
        aria-label={`Move ${channel} down`}
        className={arrow}
      >
        <ArrowDown className="size-4" aria-hidden />
      </button>
    </Reorder.Item>
  );
}

export function ReorderDemo() {
  const [channels, setChannels] = useState(initial);
  const [announcement, setAnnouncement] = useState("");

  // Keyboard and screen-reader path: the arrow buttons do what dragging does.
  function move(index: number, direction: -1 | 1) {
    const target = index + direction;
    if (target < 0 || target >= channels.length) return;
    const next = [...channels];
    [next[index], next[target]] = [next[target], next[index]];
    setChannels(next);
    setAnnouncement(`${channels[index]} moved to position ${target + 1} of ${channels.length}.`);
  }

  // Dragging announces where the row landed, the same way the arrow buttons do.
  function announceDrop(channel: string) {
    const position = channels.indexOf(channel) + 1;
    setAnnouncement(`${channel} is now at position ${position} of ${channels.length}.`);
  }

  return (
    <MotionConfig reducedMotion="user">
      <div className="flex h-full flex-col gap-3">
        <p className="text-sm text-muted">Drag a channel by its grip, or use its arrow buttons.</p>
        <Reorder.Group axis="y" values={channels} onReorder={setChannels} className="space-y-2">
          {channels.map((channel, index) => (
            <Row
              key={channel}
              channel={channel}
              index={index}
              count={channels.length}
              onMove={move}
              onDrop={announceDrop}
            />
          ))}
        </Reorder.Group>
        <p className="sr-only" aria-live="polite">
          {announcement}
        </p>
      </div>
    </MotionConfig>
  );
}
