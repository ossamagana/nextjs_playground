// Business Logic Layer - Gestisce la logica di business complessa
// Questo layer coordina i servizi e implementa regole di business

import { ApiResponse } from "./api-client";
import {
  CreateUserRequest,
  Post,
  postService,
  User,
  userService,
} from "./data-layer";

export interface UserWithPosts extends User {
  posts: Post[];
  postCount: number;
}

export interface DashboardStats {
  totalUsers: number;
  totalPosts: number;
  publishedPosts: number;
  draftPosts: number;
  recentUsers: User[];
  recentPosts: Post[];
}

export interface UserAnalytics {
  userId: string;
  userName: string;
  totalPosts: number;
  publishedPosts: number;
  draftPosts: number;
  lastPostDate?: string;
}

// Business Logic Service
export class BusinessLogicService {
  // Ottiene un utente con tutti i suoi post
  async getUserWithPosts(userId: string): Promise<ApiResponse<UserWithPosts>> {
    try {
      const [userResponse, postsResponse] = await Promise.all([
        userService.getUserById(userId),
        postService.getPostsByAuthor(userId),
      ]);

      if (!userResponse.success || !postsResponse.success) {
        return {
          data: null as UserWithPosts,
          success: false,
          message: "Failed to fetch user or posts",
          timestamp: new Date().toISOString(),
        };
      }

      const userWithPosts: UserWithPosts = {
        ...userResponse.data,
        posts: postsResponse.data,
        postCount: postsResponse.data.length,
      };

      return {
        data: userWithPosts,
        success: true,
        timestamp: new Date().toISOString(),
      };
    } catch (error) {
      return {
        data: null as UserWithPosts,
        success: false,
        message: error instanceof Error ? error.message : "Unknown error",
        timestamp: new Date().toISOString(),
      };
    }
  }

  // Ottiene le statistiche della dashboard
  async getDashboardStats(): Promise<ApiResponse<DashboardStats>> {
    try {
      const [usersResponse, postsResponse] = await Promise.all([
        userService.getAllUsers(),
        postService.getAllPosts(),
      ]);

      if (!usersResponse.success || !postsResponse.success) {
        return {
          data: null as DashboardStats,
          success: false,
          message: "Failed to fetch dashboard data",
          timestamp: new Date().toISOString(),
        };
      }

      const users = usersResponse.data;
      const posts = postsResponse.data;

      const publishedPosts = posts.filter((post) => post.published);
      const draftPosts = posts.filter((post) => !post.published);

      // Ordina per data di creazione (più recenti prima)
      const recentUsers = users
        .sort(
          (a, b) =>
            new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
        )
        .slice(0, 5);

      const recentPosts = posts
        .sort(
          (a, b) =>
            new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
        )
        .slice(0, 5);

      const stats: DashboardStats = {
        totalUsers: users.length,
        totalPosts: posts.length,
        publishedPosts: publishedPosts.length,
        draftPosts: draftPosts.length,
        recentUsers,
        recentPosts,
      };

      return {
        data: stats,
        success: true,
        timestamp: new Date().toISOString(),
      };
    } catch (error) {
      return {
        data: null as DashboardStats,
        success: false,
        message: error instanceof Error ? error.message : "Unknown error",
        timestamp: new Date().toISOString(),
      };
    }
  }

  // Ottiene analytics per un utente
  async getUserAnalytics(userId: string): Promise<ApiResponse<UserAnalytics>> {
    try {
      const [userResponse, postsResponse] = await Promise.all([
        userService.getUserById(userId),
        postService.getPostsByAuthor(userId),
      ]);

      if (!userResponse.success || !postsResponse.success) {
        return {
          data: null as UserAnalytics,
          success: false,
          message: "Failed to fetch user analytics",
          timestamp: new Date().toISOString(),
        };
      }

      const user = userResponse.data;
      const posts = postsResponse.data;

      const publishedPosts = posts.filter((post) => post.published);
      const draftPosts = posts.filter((post) => !post.published);

      const lastPost = posts.sort(
        (a, b) =>
          new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      )[0];

      const analytics: UserAnalytics = {
        userId: user.id,
        userName: user.name,
        totalPosts: posts.length,
        publishedPosts: publishedPosts.length,
        draftPosts: draftPosts.length,
        lastPostDate: lastPost?.createdAt,
      };

      return {
        data: analytics,
        success: true,
        timestamp: new Date().toISOString(),
      };
    } catch (error) {
      return {
        data: null as UserAnalytics,
        success: false,
        message: error instanceof Error ? error.message : "Unknown error",
        timestamp: new Date().toISOString(),
      };
    }
  }

  // Crea un utente con validazione business
  async createUserWithValidation(
    userData: CreateUserRequest
  ): Promise<ApiResponse<User>> {
    try {
      // Validazione business
      if (!userData.email || !userData.email.includes("@")) {
        return {
          data: null as User,
          success: false,
          message: "Email is required and must be valid",
          timestamp: new Date().toISOString(),
        };
      }

      if (!userData.name || userData.name.length < 2) {
        return {
          data: null as User,
          success: false,
          message: "Name must be at least 2 characters long",
          timestamp: new Date().toISOString(),
        };
      }

      // Verifica se l'email esiste già
      const existingUsersResponse = await userService.getAllUsers();
      if (existingUsersResponse.success) {
        const existingUser = existingUsersResponse.data.find(
          (user) => user.email.toLowerCase() === userData.email.toLowerCase()
        );

        if (existingUser) {
          return {
            data: null as User,
            success: false,
            message: "User with this email already exists",
            timestamp: new Date().toISOString(),
          };
        }
      }

      // Crea l'utente
      return await userService.createUser(userData);
    } catch (error) {
      return {
        data: null as User,
        success: false,
        message: error instanceof Error ? error.message : "Unknown error",
        timestamp: new Date().toISOString(),
      };
    }
  }
}

// Singleton instance
export const businessLogicService = new BusinessLogicService();
