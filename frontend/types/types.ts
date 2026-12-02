export type User = {
    id: number,
    name: string, 
    email: string
}

export type ApiResponse<T> = {
  data: T;
};

export type CreateUserInput = {
    name: string;
    email: string;
    password: string;
};