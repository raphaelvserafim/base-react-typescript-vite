export interface IUseSecurePageReturn {
  isAuthenticated: boolean;
  isLoading: boolean;
  sessao: IDecodedToken | null;
  error: string | null;
  logout: () => void;
}


export interface IDecodedToken {
  userId: number
  iat: number
  exp: number
}

