import { User } from "../generated/client";

export type SafeUser = Omit<User, "password">