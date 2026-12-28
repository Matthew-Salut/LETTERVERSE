const { contextBridge } = require("electron");

// Intentionally expose no Node.js APIs to the renderer.
// Add narrowly-scoped IPC methods here only when a verified desktop feature requires them.
contextBridge.exposeInMainWorld("letterverseDesktop", Object.freeze({
  isDesktop: true,
  appName: "LETTERVERSE"
}));