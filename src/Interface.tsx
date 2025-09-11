export interface LoginInterface{
   email?:string;
   password?:string
}
export interface Permission {
  name: string;
  description: string;
}

export interface Role {
  name: string;
  description: string;
  permissions: Permission[];
}

export interface UserInterface {
  id: string;
  username: string;
  password: string;
  imageUrl: string ;
  email: string;
  roles: Role[];
}
export interface Province {
  code: string;
  name: string;
}
interface ErrorInterface {
  code: number;
  message: string;
  statusCode?: number;
}

export interface AxiosErrorResponse {
  response: {
    data: ErrorInterface;
    status: number;
    statusText: string;
  };
}
export interface ToOwnerResDto {
  id:string;
  status: ToOwnerRequestStatus;
  cccdNumber: string | null; // nếu có thể null thì nên để thêm null
  checkCccd: boolean;
}

export enum ToOwnerRequestStatus {
  PENDING = "PENDING",
  APPROVED = "APPROVED",
  REJECTED = "REJECTED",
}
export interface UserResponse {
  id: string;
  name: string;
  email: string;
  avatar?: string;
}

export interface ReviewResponse {
  id: string;
  title: string;
  star: number;
  user: UserResponse;
}

export type VehicleType = "CAR" | "MOTORBIKE" | "BUS" | "TRUCK" | "BICYCLE";
export type VehicleStatus = "AVAILABLE" | "RENTED" | "MAINTENANCE";
export type BrandEnums =  "TOYOTA"|"HONDA"| "FORD"|"HYUNDAI"|"KIA"|"BMW"|"MERCEDES"|"AUDI"|"YAMAHA"|"SUZUKI"|"VESPA"|"PIAGGIO"|"DUCATI"|"TRIUMPH"; // sửa theo enum backend

export interface VehicleResponse {
  id:string;
  imageUrl: string[];
  types: VehicleType;
  name: string;
  status: VehicleStatus;
  star: number;
  price: number;
  brand: BrandEnums;
  owner: string;
  reviews: ReviewResponse[];
}
