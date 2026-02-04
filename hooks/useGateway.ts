import { useEffect, useRef, useState } from "react";

const GATEWAY_URL = "ws://127.0.0.1:18789";

export type GatewayStatus = "disconnected" | "connecting" | "connected" | "error";

export const useGateway = () => {
  const socketRef = useRef<WebSocket | null>(null);
  const [status, setStatus] = useState<GatewayStatus>("disconnected");
  const [lastMessage, setLastMessage] = useState<string | null>(null);

  useEffect(() => {
    let isMounted = true;
    setStatus("connecting");

    const socket = new WebSocket(GATEWAY_URL);
    socketRef.current = socket;

    socket.addEventListener("open", () => {
      if (!isMounted) return;
      setStatus("connected");
    });

    socket.addEventListener("message", (event) => {
      if (!isMounted) return;
      setLastMessage(String(event.data));
    });

    socket.addEventListener("close", () => {
      if (!isMounted) return;
      setStatus("disconnected");
    });

    socket.addEventListener("error", () => {
      if (!isMounted) return;
      setStatus("error");
    });

    return () => {
      isMounted = false;
      socket.close();
    };
  }, []);

  const send = (payload: string) => {
    if (socketRef.current?.readyState === WebSocket.OPEN) {
      socketRef.current.send(payload);
    }
  };

  return { status, lastMessage, send };
};
