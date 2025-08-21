import { createContext, useContext } from "react";

import { Socket, io } from "socket.io-client";

import { SOCKET_URL } from "@/config";

const SocketContext = createContext<Socket | null>(null);

const useSocket = () => {
  return useContext(SocketContext);
};

const socket = io(SOCKET_URL);

export { socket, useSocket, SocketContext };
