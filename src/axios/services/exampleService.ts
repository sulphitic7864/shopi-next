// src/axios/services/exampleService.ts
import axiosInstance from "../axiosInstance";
import API from "../endpoints"; 

// You can use these in Redux thunks or components
export const fetchExampleList = async () => {
  const response = await axiosInstance.get(API.EXAMPLE.GET_LIST);
  return response.data;
};

export const createExample = async (payload: any) => {
  const response = await axiosInstance.post(API.EXAMPLE.CREATE, payload);
  return response.data;
};

export const deleteExample = async (id: string) => {
  const response = await axiosInstance.delete(API.EXAMPLE.DELETE(id));
  return response.data;
};
