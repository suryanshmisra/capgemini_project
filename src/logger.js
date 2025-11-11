// Lightweight browser-friendly logger used by the app.
// Avoid importing heavy server-only logging packages in the browser bundle.
const logger = {
  info: (...args) => {
    // keep output parseable
    try { console.log(...args) } catch (e) {}
  },
  warn: (...args) => { try { console.warn(...args) } catch (e) {} },
  error: (...args) => { try { console.error(...args) } catch (e) {} }
}

export default logger
