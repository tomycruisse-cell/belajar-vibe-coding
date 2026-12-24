import { eq } from "drizzle-orm";
import { db } from "../db";
import { users } from "../db/schema";

export class DuplicateEmailError extends Error {
  readonly status = 409;

  constructor(message = "Email sudah terdaftar") {
    super(message);
    this.name = "DuplicateEmailError";
  }
}

export interface RegisterUserInput {
  name: string;
  email: string;
  password: string;
}

function isDuplicateEntryError(error: unknown): boolean {
  if (!error || typeof error !== "object") {
    return false;
  }

  const err = error as { code?: unknown; cause?: { code?: unknown } };
  return err.code === "ER_DUP_ENTRY" || err.cause?.code === "ER_DUP_ENTRY";
}

export async function registerUser(input: RegisterUserInput): Promise<void> {
  const name = input.name.trim();
  const email = input.email.trim().toLowerCase();

  const [existingUser] = await db
    .select({ id: users.id })
    .from(users)
    .where(eq(users.email, email))
    .limit(1);

  if (existingUser) {
    throw new DuplicateEmailError();
  }

  const hashedPassword = await Bun.password.hash(input.password, {
    algorithm: "bcrypt",
    cost: 10,
  });

  try {
    await db.insert(users).values({
      name,
      email,
      password: hashedPassword,
    });
  } catch (error) {
    if (isDuplicateEntryError(error)) {
      throw new DuplicateEmailError();
    }
    throw error;
  }
}
