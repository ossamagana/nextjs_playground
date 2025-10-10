// Export principale del package API Layer
export * from "./api-client";
export * from "./business-logic";
export * from "./data-layer";

// Re-export dei tipi principali per facilità d'uso
export type {
  ApiError,
  ApiResponse,
  CreatePostRequest,
  CreateUserRequest,
  DashboardStats,
  Post,
  UpdateUserRequest,
  User,
  UserAnalytics,
  UserWithPosts,
} from "./api-client";
export type {
  DashboardStats,
  UserAnalytics,
  UserWithPosts,
} from "./business-logic";
export type {
  CreatePostRequest,
  CreateUserRequest,
  Post,
  UpdateUserRequest,
  User,
} from "./data-layer";
