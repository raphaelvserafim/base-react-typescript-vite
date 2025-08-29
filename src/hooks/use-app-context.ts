import React from "react";
import { Context } from "../context";
import type { IContextState } from "../types";

export const useAppContext = (): IContextState => {
  const context = React.useContext(Context);
  if (!context) {
    throw new Error('useAppContext deve ser usado dentro de um ContextProvider');
  }
  return context;
};