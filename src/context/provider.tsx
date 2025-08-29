import React, { useReducer, useMemo } from "react";
import type { ContextAction, IContextState, IProfile, } from "@app/types";
import { Context } from "@app/context";

const initialState: { profile: IProfile } = {
  profile: null,
};

const reducer = (
  state: { profile: IProfile },
  action: ContextAction
): { profile: IProfile } => {
  switch (action.type) {
    case "SET_PROFILE":
      return { ...state, profile: action.payload };
    default:
      return state;
  }
}

export const ContextProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(reducer, initialState);
  const contextValue = useMemo<IContextState>(() => ({
    ...state,
    dispatch,
  }), [state]);

  return (
    <Context.Provider value={contextValue}>
      {children}
    </Context.Provider>
  );
};