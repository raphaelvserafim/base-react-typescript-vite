import { useState, useEffect, useCallback } from 'react';
import { jwtDecode } from 'jwt-decode';
import Cookies from 'js-cookie';
import type { IDecodedToken, IUseSecurePageReturn } from '../types';
import { configs } from '../configs';


export const useSecurePage = (redirectTo?: string): IUseSecurePageReturn => {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [user, setUser] = useState<IDecodedToken | null>(null);
  const [error, setError] = useState<string | null>(null);
  const handleJwtDecode = (token: string | undefined): IDecodedToken | null => {
    try {
      if (token) {
        const decoded: IDecodedToken = jwtDecode(token);
        //console.log('Decoded JWT:', decoded);
        return decoded;
      }
      return null;
    } catch (error) {
      console.error('Error decoding JWT:', error);
      return null;
    }
  };

  const isTokenExpired = (token: IDecodedToken): boolean => {
    const currentTime = Date.now() / 1000;
    return token.exp < currentTime;
  };

  const logout = useCallback(() => {
    Cookies.remove(configs.LOCAL_STORAGE.SESSION);
    setIsAuthenticated(false);
    setUser(null);
    setError(null);
    if (redirectTo) {
      window.location.href = redirectTo;
    }
  }, [redirectTo]);

  const validateToken = useCallback(async () => {
    setIsLoading(true);
    setError(null);

    try {
      const token = Cookies.get(configs.LOCAL_STORAGE.SESSION);
      if (!token) {

        setIsAuthenticated(false);
        setUser(null);
        if (redirectTo) {
          window.location.href = redirectTo;
        }
        return;
      }

      const decodedToken = handleJwtDecode(token);

      if (!decodedToken) {
        setError('Token inválido');
        setIsAuthenticated(false);
        setUser(null);
        logout();
        return;
      }

      if (isTokenExpired(decodedToken)) {
        setError('Token expirado');
        setIsAuthenticated(false);
        setUser(null);
        logout();
        return;
      }
      setIsAuthenticated(true);
      setUser(decodedToken);
      setError(null);

    } catch (err) {
      console.error('Error validating token:', err);
      setError('Error al validar el token');
      setIsAuthenticated(false);
      setUser(null);
    } finally {
      setIsLoading(false);
    }
  }, [logout, redirectTo]);

  useEffect(() => {
    validateToken();
    const interval = setInterval(() => {
      if (isAuthenticated) {
        console.log('Revalidating token...');
        validateToken();
      }
    }, 5 * 60 * 1000);

    return () => clearInterval(interval);
  }, [isAuthenticated, validateToken]);


  return {
    isAuthenticated,
    isLoading,
    sessao: user,
    error,
    logout
  };
};

export const useRequireAuth = (redirectTo: string = '/login') => {
  const { isAuthenticated, isLoading, error } = useSecurePage(redirectTo);
  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      window.location.href = redirectTo;
    }
  }, [isAuthenticated, isLoading, redirectTo]);

  return { isAuthenticated, isLoading, error };
};