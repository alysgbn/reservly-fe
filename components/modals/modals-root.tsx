"use client";

import { AnnouncementModal } from "./announcement-modal";
import { WalkInModal } from "./walkin-modal";
import { BlockSlotModal } from "./block-slot-modal";
import { RegisterModal } from "./register-modal";
import { ConfirmModal } from "./confirm-modal";

export function ModalsRoot() {
  return (
    <>
      <AnnouncementModal />
      <WalkInModal />
      <BlockSlotModal />
      <RegisterModal />
      <ConfirmModal />
    </>
  );
}
