import { z } from "zod";

export const UserRole = z.enum(["admin", "user", "moderator"]);
export type UserRole = z.infer<typeof UserRole>;

export const UserUnit = z.enum(["SOBRAL", "CRATO", "FORTALEZA", "FARROUPILHA"]);
export type UserUnit = z.infer<typeof UserUnit>;

export const UserFactory = z.enum([
  "FABRICA 1",
  "FABRICA 2",
  "FABRICA 3",
  "FABRICA 4",
  "FABRICA 5",
  "FABRICA 6",
  "FABRICA 7",
  "FABRICA 8",
]);
export type UserFactory = z.infer<typeof UserFactory>;

export const UserSchema = z
  .object({
    id: z.uuid(),
    name: z.string().trim().min(2, "Nome muito curto"),
    email: z.email("E-mail inválido").trim().toLowerCase(),
    badge: z.string().trim().min(5),
    password: z.string().trim().min(4, "Senha muito curta"),
    unit: UserUnit,
    factory: UserFactory,
    role: UserRole,
    createdAt: z.iso.datetime(),
    updatedAt: z.iso.datetime(),
  })
  .meta({ id: "User" });
export type User = z.infer<typeof UserSchema>;

export const CreateUserSchema = UserSchema.omit({
  id: true,
  createdAt: true,
  updatedAt: true,
}).meta({ id: "CreateUser" });
export type CreateUserType = z.infer<typeof CreateUserSchema>;

export const UpdateUserSchema = CreateUserSchema.partial()
  .refine((data) => Object.keys(data).length > 0, {
    message: "Informe pelo menos um campo para atualização",
  })
  .meta({ id: "UpdateUser" });
export type UpdateUserType = z.infer<typeof UpdateUserSchema>;

export const UserResponseSchema = UserSchema.omit({
  password: true,
}).meta({ id: "UserResponse" });
export type UserResponseType = z.infer<typeof UserResponseSchema>;
