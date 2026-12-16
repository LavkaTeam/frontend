import type { UserResponse } from '@/types/user';

// Only buyers and sellers get their address filled in.
export const getAccountEmail = (
  user: Pick<UserResponse, 'email' | 'role'> | undefined,
) => (user && user.role !== 'ADMIN' ? user.email : undefined);
