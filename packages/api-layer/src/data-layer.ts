// Data Layer - Gestisce le operazioni sui dati
// Questo layer astrae le chiamate API e fornisce metodi specifici per ogni dominio

import { apiClient, ApiResponse } from "./api-client";

// Types per i dati
export interface User {
  id: string;
  name: string;
  email: string;
  role: "admin" | "user" | "moderator";
  createdAt: string;
  updatedAt: string;
}

export interface Post {
  id: string;
  title: string;
  content: string;
  authorId: string;
  published: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface CreateUserRequest {
  name: string;
  email: string;
  role?: "admin" | "user" | "moderator";
}

export interface UpdateUserRequest {
  name?: string;
  email?: string;
  role?: "admin" | "user" | "moderator";
}

export interface CreatePostRequest {
  title: string;
  content: string;
  authorId: string;
  published?: boolean;
}

// User Service
export class UserService {
  async getAllUsers(): Promise<ApiResponse<User[]>> {
    return apiClient.get<User[]>("/users");
  }

  async getUserById(id: string): Promise<ApiResponse<User>> {
    return apiClient.get<User>(`/users/${id}`);
  }

  async createUser(userData: CreateUserRequest): Promise<ApiResponse<User>> {
    return apiClient.post<User>("/users", userData);
  }

  async updateUser(
    id: string,
    userData: UpdateUserRequest
  ): Promise<ApiResponse<User>> {
    return apiClient.put<User>(`/users/${id}`, userData);
  }

  async deleteUser(id: string): Promise<ApiResponse<void>> {
    return apiClient.delete<void>(`/users/${id}`);
  }

  async getUsersByRole(role: string): Promise<ApiResponse<User[]>> {
    return apiClient.get<User[]>(`/users?role=${role}`);
  }
}

// Post Service
export class PostService {
  async getAllPosts(): Promise<ApiResponse<Post[]>> {
    return apiClient.get<Post[]>("/posts");
  }

  async getPostById(id: string): Promise<ApiResponse<Post>> {
    return apiClient.get<Post>(`/posts/${id}`);
  }

  async createPost(postData: CreatePostRequest): Promise<ApiResponse<Post>> {
    return apiClient.post<Post>("/posts", postData);
  }

  async updatePost(
    id: string,
    postData: Partial<CreatePostRequest>
  ): Promise<ApiResponse<Post>> {
    return apiClient.put<Post>(`/posts/${id}`, postData);
  }

  async deletePost(id: string): Promise<ApiResponse<void>> {
    return apiClient.delete<void>(`/posts/${id}`);
  }

  async getPostsByAuthor(authorId: string): Promise<ApiResponse<Post[]>> {
    return apiClient.get<Post[]>(`/posts?authorId=${authorId}`);
  }

  async getPublishedPosts(): Promise<ApiResponse<Post[]>> {
    return apiClient.get<Post[]>("/posts?published=true");
  }
}

// Singleton instances
export const userService = new UserService();
export const postService = new PostService();
