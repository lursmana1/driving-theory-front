import { closeSync, openSync, readdirSync, readSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { ticketPhotoShape } from "./ticketPhoto";

const PHOTOS = "public/ticket_media/new/";
/** 800+ files: the disk can be slow right after a build. */
const ALL_PHOTOS_TIMEOUT_MS = 30_000;
/** Between a road photo (1.86) and a row of signs (4.34). */
const STRIP_RATIO = 2.5;

/** The size is in the first ~160 bytes; whole files would make the test slow. */
const HEADER_BYTES = 1024;

/** Width / height from the JPEG's start-of-frame header. */
function jpegRatio(file: string): number {
  const bytes = Buffer.alloc(HEADER_BYTES);
  const handle = openSync(file, "r");
  readSync(handle, bytes, 0, HEADER_BYTES, 0);
  closeSync(handle);
  let at = 2;
  while (at < bytes.length - 9) {
    const marker = bytes[at + 1];
    if (marker >= 0xc0 && marker <= 0xc2) {
      return bytes.readUInt16BE(at + 7) / bytes.readUInt16BE(at + 5);
    }
    at += 2 + bytes.readUInt16BE(at + 2);
  }
  throw new Error(`No size in ${file}`);
}

describe("ticketPhotoShape", () => {
  it(
    "knows every row of signs among the real photos",
    () => {
      const wrong = readdirSync(PHOTOS).filter((name) => {
        const isStrip = jpegRatio(PHOTOS + name) > STRIP_RATIO;
        return isStrip !== (ticketPhotoShape(name) === "strip");
      });
      expect(wrong).toEqual([]);
    },
    ALL_PHOTOS_TIMEOUT_MS,
  );

  it("keeps a photo whole when an indicator light is inside the bar", () => {
    expect(ticketPhotoShape("ticket_media/new/ticketIMG-6.jpg")).toBe("whole");
    expect(ticketPhotoShape("ticket_media/new/ticketIMG-13.jpg")).toBe("road");
  });

  it("never crops a photo it doesn't know", () => {
    expect(ticketPhotoShape("https://example.test/photo.png")).toBe("whole");
  });
});
