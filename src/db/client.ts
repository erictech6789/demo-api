export type User = {
  id: string;
  email: string;
  createdAt: Date;
};

const users: User[] = [];

export async function insertUser(user: User): Promise<void> {
  users.push(user);
}

export async function findUserByEmail(email: string): Promise<User | null> {
  return users.find(u => u.email === email) ?? null;
}
