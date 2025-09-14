import { useEffect } from "react";

export default function useAnalyticsStream(code, onUpdate) {
  useEffect(() => {
    const evt = new EventSource(`/api/analytics/stream/${code}`);
    evt.onmessage = (e) => {
      const data = JSON.parse(e.data);
      onUpdate(data);
    };
    return () => evt.close();
  }, [code]);
}
