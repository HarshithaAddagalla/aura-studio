"use client";

import { useCallback, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { useStudioStore } from "@/store/studioStore";
import type { MediaAsset, MediaType } from "@/lib/types";
import { CloseIcon, PlusIcon } from "@/components/ui/icons";

function fileToMediaType(file: File): MediaType | null {
  if (file.type.startsWith("video/")) return "video";
  if (file.type.startsWith("image/")) return "image";
  if (file.type.startsWith("audio/")) return "audio";
  return null;
}

export function MediaDropzone() {
  const media = useStudioStore((s) => s.media);
  const addMedia = useStudioStore((s) => s.addMedia);
  const removeMedia = useStudioStore((s) => s.removeMedia);
  const [dragging, setDragging] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const ingest = useCallback(
    (files: FileList | null) => {
      if (!files) return;
      Array.from(files).forEach((file) => {
        const type = fileToMediaType(file);
        if (!type) return;
        const url = URL.createObjectURL(file);
        const asset: MediaAsset = {
          id: `media-${crypto.randomUUID()}`,
          name: file.name,
          type,
          url,
          thumbnailUrl: type === "image" ? url : undefined,
          createdAt: new Date().toISOString(),
        };
        addMedia(asset);
      });
    },
    [addMedia],
  );

  return (
    <div>
      <button
        type="button"
        onClick={() => inputRef.current?.click()}
        onDragOver={(e) => {
          e.preventDefault();
          setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDragging(false);
          ingest(e.dataTransfer.files);
        }}
        aria-label="Upload media. Drag and drop or click to browse."
        className={cn(
          "focus-aura group relative flex w-full flex-col items-center justify-center gap-3 rounded-lg border border-dashed px-6 py-8 transition-colors duration-base",
          dragging
            ? "border-gold bg-gold/5"
            : "border-hairline hover:border-gold/50 hover:bg-card",
        )}
      >
        <motion.span
          animate={{ scale: dragging ? 1.15 : 1, rotate: dragging ? 90 : 0 }}
          transition={{ type: "spring", stiffness: 300, damping: 20 }}
          className="grid h-12 w-12 place-items-center rounded-pill bg-gradient-aura text-bg"
        >
          <PlusIcon />
        </motion.span>
        <div className="text-center">
          <p className="font-body text-sm font-medium text-text-primary">
            {dragging ? "Drop to add" : "Drag footage here"}
          </p>
          <p className="mt-1 font-body text-xs text-text-secondary">
            or click to browse · MP4, MOV, JPG, PNG
          </p>
        </div>
        <input
          ref={inputRef}
          type="file"
          accept="video/*,image/*,audio/*"
          multiple
          className="hidden"
          onChange={(e) => ingest(e.target.files)}
        />
      </button>

      {/* thumbnails */}
      <AnimatePresence initial={false}>
        {media.length > 0 && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="mt-4 grid grid-cols-3 gap-2"
          >
            {media.map((asset, i) => (
              <motion.div
                key={asset.id}
                layout
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ delay: i * 0.04 }}
                className="group relative aspect-[9/16] overflow-hidden rounded-md bg-card ring-1 ring-hairline"
              >
                {asset.type === "video" ? (
                  <video
                    src={asset.url}
                    className="h-full w-full object-cover"
                    muted
                    playsInline
                    preload="metadata"
                  />
                ) : asset.type === "image" ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={asset.url}
                    alt={asset.name}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="grid h-full w-full place-items-center bg-gradient-flux">
                    <span className="font-mono text-[10px] uppercase tracking-widest text-bg">
                      audio
                    </span>
                  </div>
                )}
                <span className="absolute left-1 top-1 rounded-pill bg-bg/70 px-1.5 py-0.5 font-mono text-[8px] uppercase tracking-wider text-text-secondary backdrop-blur">
                  {asset.type}
                </span>
                <button
                  type="button"
                  onClick={() => removeMedia(asset.id)}
                  aria-label={`Remove ${asset.name}`}
                  className="focus-aura absolute right-1 top-1 grid h-5 w-5 place-items-center rounded-pill bg-bg/70 text-text-secondary opacity-0 backdrop-blur transition-opacity duration-base hover:text-danger group-hover:opacity-100"
                >
                  <CloseIcon className="h-3 w-3" />
                </button>
              </motion.div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
