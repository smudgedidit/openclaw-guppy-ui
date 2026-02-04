const { contextBridge } = require("electron");

contextBridge.exposeInMainWorld("guppy", {
  ping: () => "pong"
});
