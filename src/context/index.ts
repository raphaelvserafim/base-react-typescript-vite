import { createContext } from "react";
import type { Socket } from "socket.io-client";

import type { IContextState } from "@app/types";



export const Context = createContext<IContextState | null>(null);


interface SocketContextValue {
  socket: Socket | null;
}

export const SocketContext = createContext<SocketContextValue>({ socket: null });
