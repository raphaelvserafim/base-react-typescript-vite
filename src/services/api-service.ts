import axios from 'axios';
import Cookies from 'js-cookie';
import type { AxiosInstance, AxiosResponse, AxiosRequestConfig, AxiosProgressEvent } from 'axios';
import { configs } from '@app/configs';


export class ApiService {

  private axiosInstance: AxiosInstance;

  constructor() {
    this.axiosInstance = axios.create({
      baseURL: configs.API_URL,
      headers: {
        'Authorization': `Bearer ${Cookies.get(configs.LOCAL_STORAGE.SESSION)}`,
      },
    });
  }


  public async setAuthorizationToken() {
    const token = Cookies.get(configs.LOCAL_STORAGE.SESSION);
    if (token) {
      this.axiosInstance.defaults.headers.Authorization = `Bearer ${token}`;
    }
  }

  public async get(endpoint: string) {
    try {
      await this.setAuthorizationToken();
      const response: AxiosResponse = await this.axiosInstance.get(endpoint);
      return response.data;
    } catch (error) {
      if (axios.isAxiosError(error) && error.response) {
        return error.response.data;
      }
      return { status: 500, message: "Internal Server Error" };
    }
  }
  public async post(
    endpoint: string,
    params: object,
    options?: {
      headers?: { [key: string]: string };
      onUploadProgress?: (progressEvent: AxiosProgressEvent) => void;
    }
  ) {
    try {
      await this.setAuthorizationToken();
      const defaultHeaders = { "Content-Type": "application/json" };
      const mergedHeaders = options?.headers
        ? { ...defaultHeaders, ...options.headers }
        : defaultHeaders;
      const axiosConfig: AxiosRequestConfig = {
        headers: mergedHeaders  // Headers vão aqui, não nos defaults
      };

      if (options?.onUploadProgress) {
        console.log("onUploadProgress is set");
        console.log(options.onUploadProgress);

        axiosConfig.onUploadProgress = options.onUploadProgress;
      }

      const response: AxiosResponse = await this.axiosInstance.post(
        endpoint,
        params,
        axiosConfig
      );

      return response.data;
    } catch (error: unknown) {
      if (axios.isAxiosError(error) && error.response) {
        return error.response.data;
      }
      return { status: 500, message: "Internal Server Error" };
    }
  }


  public async put(endpoint: string, params: object, headers?: { headers: { "Content-Type": string; }; }) {
    try {
      await this.setAuthorizationToken();
      const defaultHeaders = { "Content-Type": "application/json" };
      const mergedHeaders = headers?.headers
        ? { ...defaultHeaders, ...headers.headers }
        : defaultHeaders;
      Object.assign(this.axiosInstance.defaults.headers.common, mergedHeaders);
      const response: AxiosResponse = await this.axiosInstance.put(endpoint, params);
      return response.data;
    } catch (error) {
      if (axios.isAxiosError(error) && error.response) {
        return error.response.data;
      }
      return { status: 500, message: "Internal Server Error" };
    }
  }


  public async patch(endpoint: string) {
    try {
      await this.setAuthorizationToken();
      const response: AxiosResponse = await this.axiosInstance.patch(endpoint);
      return response.data;
    } catch (error) {
      if (axios.isAxiosError(error) && error.response) {
        return error.response.data;
      }
      return { status: 500, message: "Internal Server Error" };
    }
  }

  public async delete(endpoint: string) {
    try {
      await this.setAuthorizationToken();
      const response: AxiosResponse = await this.axiosInstance.delete(endpoint);
      return response.data;
    } catch (error) {
      if (axios.isAxiosError(error) && error.response) {
        return error.response.data;
      }
      return { status: 500, message: "Internal Server Error" };
    }
  }

}