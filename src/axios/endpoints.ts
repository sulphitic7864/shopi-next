// src/axios/endpoints.ts
const API = {
  EXAMPLE: {
    GET_LIST: "/example/list",
    CREATE: "/example/create",
    DELETE: (id: string) => `/example/delete/${id}`,
  },
  // Add more endpoint groups here...
};

export default API;
