export interface DemoUser {
  username: string;
  role: 'Librarian';
}

export interface AuthSession {
  token: string;
  user: DemoUser;
  expiresAt: number;
}