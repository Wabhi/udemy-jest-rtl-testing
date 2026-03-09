import * as BrowserFS from "browserfs";

// Ensure BrowserFS is initialized safely
if (typeof window !== "undefined" && BrowserFS) {
  BrowserFS.configure({ fs: "InMemory", options: {} }, function (e) {
    if (e) {
      console.error("BrowserFS initialization failed", e);
      return;
    }

    const BFSRequire = BrowserFS.BFSRequire;
    const fs = BFSRequire("fs");
    const Buffer = BFSRequire("buffer").Buffer;

    // You can export these if needed
    window.fs = fs;
    window.Buffer = Buffer;
  });
}

// Export helper if needed
export const getBFS = () => {
  if (BrowserFS && BrowserFS.BFSRequire) {
    return BrowserFS.BFSRequire;
  }
  return null;
};