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
    id: z.uuid(), //id
    name: z.string().min(3, "Nome muito curto"), //nome
    email: z.email("E-mail inválido").trim().toLowerCase(), //email
    badge: z.string().min(5), //cracha
    password: z.string().min(8, "Senha muito curta"), //senha
    unit: UserUnit, //unidade
    factory: UserFactory, //fabrica
    role: UserRole, //permissão de acesso
    createdAt: z.iso.datetime(), //criado em
    updatedAt: z.iso.datetime(), //atualizado em
  })
  .meta({ id: "User" });
export type User = z.infer<typeof UserSchema>;

export const CreateUserSchema = UserSchema.omit({
  id: true,
  createdAt: true,
  updatedAt: true,
}).meta({ id: "CreateUser" });
export type CreateUser = z.infer<typeof CreateUserSchema>;

export const UpdateUserSchema = CreateUserSchema.partial()
  .refine((data) => Object.keys(data).length > 0, {
    message: "Informe pelo menos um campo para atualização",
  })
  .meta({ id: "UpdateUser" });
export type UpdateUser = z.infer<typeof UpdateUserSchema>;

export const UserResponseSchema = UserSchema.omit({
  password: true,
}).meta({ id: "UserResponse" });
export type UserResponse = z.infer<typeof UserResponseSchema>;
