import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface BlogPost {
    id: bigint;
    title: string;
    featured: boolean;
    content: string;
    publishedDate: bigint;
    published: boolean;
    author: string;
    excerpt: string;
    category: string;
}
export enum UserRole {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export interface backendInterface {
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    createPost(post: BlogPost): Promise<bigint>;
    deletePost(id: bigint): Promise<void>;
    getAllPosts(): Promise<Array<BlogPost>>;
    getCallerUserRole(): Promise<UserRole>;
    getFeaturedPosts(): Promise<Array<BlogPost>>;
    getPost(id: bigint): Promise<BlogPost>;
    getPostsByCategory(category: string): Promise<Array<BlogPost>>;
    getPublicPost(id: bigint): Promise<BlogPost>;
    getPublishedPosts(): Promise<Array<BlogPost>>;
    isCallerAdmin(): Promise<boolean>;
    searchPostsByTitle(searchTerm: string): Promise<Array<BlogPost>>;
    seedSamplePosts(): Promise<void>;
    updatePost(id: bigint, updatedPost: BlogPost): Promise<void>;
}
