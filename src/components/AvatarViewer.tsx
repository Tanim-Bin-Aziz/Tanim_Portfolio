"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { site } from "@/data/site";

/** Avatar thumbnail; click korle full picture dialog e khole. */
export default function AvatarViewer() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  // The full image is only requested once the viewer has been opened.
  const [opened, setOpened] = useState(false);

  const open = () => {
    setOpened(true);
    dialogRef.current?.showModal();
  };
  const close = () => dialogRef.current?.close();

  return (
    <>
      <button
        type="button"
        className="avatar-btn"
        onClick={open}
        aria-label="View full profile picture"
        aria-haspopup="dialog"
      >
        <Image className="avatar" src={site.avatar} alt={site.name} width={80} height={80} priority />
      </button>

      <dialog
        ref={dialogRef}
        className="avatar-dialog"
        aria-label={`${site.name} profile picture`}
        onClick={close}
        data-lenis-prevent
      >
        {opened && (
          <Image
            className="avatar-full"
            src={site.avatarFull.src}
            alt={site.name}
            width={site.avatarFull.width}
            height={site.avatarFull.height}
            sizes="(max-width: 640px) 92vw, 78vh"
            loading="eager"
          />
        )}
        <button type="button" className="avatar-close" onClick={close} aria-label="Close">
          ×
        </button>
      </dialog>
    </>
  );
}
