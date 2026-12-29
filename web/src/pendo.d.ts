// Types for the Pendo agent's global, used to send Pendo Track Events.
// The agent may not be loaded, so call it as `window.pendo?.track(...)`.
interface PendoTrackProperties {
  [property: string]: string | number | boolean;
}

interface Window {
  pendo?: {
    track: (eventName: string, properties?: PendoTrackProperties) => void;
  };
}
