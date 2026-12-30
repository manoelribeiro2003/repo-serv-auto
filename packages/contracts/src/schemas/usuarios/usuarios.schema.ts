import { z } from "zod";
import { DateTimeSchema } from "../utils/date-transformer.js";

// Permissões de acesso
export const UserRoleSchema = z
  .enum(["admin", "user", "moderator"])
  .meta({ id: "UserRole" });
export type UserRoleType = z.infer<typeof UserRoleSchema>;

// Unidades
export const UserUnitSchema = z
  .enum(["SOBRAL", "CRATO", "FORTALEZA", "FARROUPILHA"])
  .meta({ id: "UserUnit" });
export type UserUnitType = z.infer<typeof UserUnitSchema>;

// Fábricas
export const UserFactorySchema = z
  .enum([
    "FABRICA 1",
    "FABRICA 2",
    "FABRICA 3",
    "FABRICA 4",
    "FABRICA 5",
    "FABRICA 6",
    "FABRICA 7",
    "FABRICA 8",
  ])
  .meta({ id: "UserFactory" });
export type UserFactoryType = z.infer<typeof UserFactorySchema>;

// Usuário (sem defaults, para o partial() do update não preencher campos)
export const UserSchema = z
  .object({
    id: z.number().int().positive(),
    name: z
      .string()
      .trim()
      .min(2, "Nome muito curto")
      .max(100, "Nome de usuário ultrapassou 100 caracteres"),
    badge: z.string().trim().min(4, "O crachá deve ter ao menos 4 caracteres"),
    password: z
      .string()
      .trim()
      .min(4, "A senha deve ter ao menos 4 caracteres"),
    unit: UserUnitSchema,
    factory: UserFactorySchema,
    role: UserRoleSchema,
    createdAt: DateTimeSchema,
    updatedAt: DateTimeSchema,
  })
  .meta({ id: "User" });
export type UserType = z.infer<typeof UserSchema>;

const UserInputSchema = UserSchema.omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

// Criação
export const CreateUserSchema = UserInputSchema.extend({
  role: UserRoleSchema.default("user"),
}).meta({ id: "CreateUser" });
export type CreateUserType = z.infer<typeof CreateUserSchema>;

// Atualização
export const UpdateUserSchema = UserInputSchema.partial()
  .refine((data) => Object.keys(data).length > 0, {
    message: "Informe pelo menos um campo para atualização",
  })
  .meta({ id: "UpdateUser" });
export type UpdateUserType = z.infer<typeof UpdateUserSchema>;

// Resposta da API
export const UserResponseSchema = UserSchema.omit({
  password: true,
}).meta({ id: "UserResponse" });
export type UserResponseType = z.infer<typeof UserResponseSchema>;
