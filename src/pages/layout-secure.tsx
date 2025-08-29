import { Outlet } from "react-router-dom";
import { useEffect } from "react";
import { useDeviceFingerprint, useScrollToTop, useSecurePage } from "../hooks";
import { SocketApp } from "../socket";

export function LayoutSecure() {
  useScrollToTop();
  const { isAuthenticated, sessao } = useSecurePage("/auth");
  const { deviceId } = useDeviceFingerprint()


  useEffect(() => {
    if (!isAuthenticated || !sessao) return;
    return () => { };
  }, [isAuthenticated, sessao]);


  useEffect(() => {
    if (deviceId) {
      console.log("Device ID:", deviceId);
    }
  }, [deviceId])

  return (
    <SocketApp>
      <Outlet />
    </SocketApp>
  );
}