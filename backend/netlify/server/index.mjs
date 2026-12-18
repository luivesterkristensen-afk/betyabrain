// Netlify Server entry point.
// Starts the existing Express + Socket.IO backend (../../server.js) as is.
// It listens on process.env.PORT, which Netlify sets, so WebSocket upgrades work.
import "../../server.js";
