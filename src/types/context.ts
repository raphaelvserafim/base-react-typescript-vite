import type { IProfile } from "@app/types";

export interface IContextState {
  profile: IProfile
  dispatch: React.Dispatch<ContextAction>;
}

export type ContextAction =
  | { type: "SET_PROFILE"; payload: IProfile }
