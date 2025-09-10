import axios from "axios";
import { ACCESS_TOKEN, BASE_URL } from "./enums/enums";
import { LoginInterface } from "./Interface";

export const axiosInstance = axios.create({
   baseURL: `${BASE_URL}`,
});

// Add a request interceptor to include the Bearer token in all requests
axiosInstance.interceptors.request.use(
   (config) => {
      const token = localStorage.getItem(ACCESS_TOKEN);
      if (token) {
         config.headers["Authorization"] = `Bearer ${token}`;
      }
      return config;
   },
   (error) => Promise.reject(error)
);
// acesstoken / resetToken / 7d
// tạm thời chưa dùng cái này
// const extendToken = async () => {
//    try {
//       const { data } = await axiosInstance.post(
//          `/auth/extend-token`,
//          {},
//          { withCredentials: true }
//       );
//       return data?.newAccessToken; 
//    } catch{
   
//    }
// };

// // 
// axiosInstance.interceptors.response.use(
//    (response) => response, 
//    async (error) => {
//       const originalRequest = error.config;
//       if (error.response?.status === 401 && !originalRequest._retry) {
//          originalRequest._retry = true;
//          try {
//             const newAccessToken = await extendToken();
//             if (newAccessToken) {
//                localStorage.setItem(LOGIN_USER, newAccessToken); 
//                originalRequest.headers["Authorization"] = `Bearer ${newAccessToken}`;
//                return axiosInstance(originalRequest); 
//             }
//          } catch (err) {
//             console.log("Token renewal failed:", err);
//          }
//       }

//       return Promise.reject(error); // Reject other errors
//    }
// );

// Fetch generic data from the API
export const fetchFromAPI = async (url:string) => {
   try {
      const { data } = await axiosInstance.get(url);
      return data;
   } catch (error) {
      console.error("Error fetching from API:", error);
      throw error;
   }
};
export const fetchLoginApi = async (formData: LoginInterface) => {
   try {
      const { data } = await axiosInstance.post("/auth/login", formData); // Sử dụng axiosInstance
      return data;
   } catch (error) {
      console.error("Error in fetchLoginApi:", error);
      throw error;
   }
};

export const getUserDetail = async () => {
   try {
      const { data } = await axiosInstance.get("/users/getinfo"); // Sử dụng axiosInstance
      console.log("Response from /users/getInfo:", data);
      return data;
   } catch (error) {
      console.error("Error in getUserDetail:", error);
      throw error;
   }
};
export const getListCar = async() =>{
   try {
      
   } catch (error) {
      console.log(error);
      throw error;
   }
}
export const fetchGetListUser = async () => {
  try {
    // Get list user
    const response = await axiosInstance.get(`/users/getListUser`);
    console.log(response.data);
    return response.data; // Return the data from the response
  } catch (error) {
    throw error;
  }
};
export const fetchDeleteUSer = async(id:string)=>{
   try {
      const response = await axiosInstance.delete(`/users/deleteUser/${id}`);
      return response;
   } catch (error) {
      throw error;
   }
}
export const getDetailUser = async(id:string) =>{
   try {
      const response = await axiosInstance.get(`users/findUser/${id}`);
      console.log(response.data.results);
      
      return response;
   } catch (error) {
      throw error;
   }
}
export const fetchUpdateUser = async(id:string, data: FormData) => {
  try {
    const hihi = await axiosInstance.patch(`/users/adminUpdateUser/${id}`, data);
    console.log(hihi);
    return hihi;
  } catch (error) {
    throw error;
  }
};
export const fetchToChangeRole = async(id:string,data:FormData) =>{
   try {
      const response = await axiosInstance.post(`/toOwner/${id}`,data);
      return response;
   } catch (error) {
      throw error;
   }
}
// toOwner
export const fetchListToOwner = async()=>{
   try {
      const response = await axiosInstance.get(`/toOwner`);
      return response;
   } catch (error) {
      throw error;
   }
}

export const fetchAcceptRequestToOwner = async(id:string)=>{
   try {
      const response = await axiosInstance.post(`/toOwner/accept/${id}`);
      return response;
   } catch (error) {
      throw error;
   }
}
export const fetchRejectRequestToOwner = async(id:string)=>{
   try {
      const response = await axiosInstance.post(`/toOwner/reject/${id}`);
      return response;
   } catch (error) {
      throw error;
   }
}
export const fetchCreateVehicle = async(formData: FormData)=>{
  
  try {
  await axiosInstance.post("http://localhost:8080/vehicle", formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });
  } catch (err) {
    console.log(err);
  }
}
export const fetchListCar = async() =>{
   try {
      // /vehicle/OwnerVehicle
      const response = axiosInstance.get(`/vehicle/OwnerVehicle`);
      console.log("aaaaaaaaaaaaaa",response);
      
      return response
   } catch (error) {
      throw error;
   }
}