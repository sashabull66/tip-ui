export type Role = 'admin' | 'user';

export type UserRecord = {
  login: string;
  passHash: string;
  role: Role;
};

export const USERS: UserRecord[] = [
  {
    login: 'admin',
    passHash: '$2b$10$huPAbazOW6Ok0D4A1Kbz0.yy18XCMqHLEZLveuXNscpSQu/TE6pAu',
    role: 'admin',
  },
  {
    login: 'jsdev',
    passHash: '$2b$10$.cjgTKNnq4cvmLQdI7UoA.5xLBaa3XXEjrqSDd8OHPjLatqz8O52S',
    role: 'user',
  },
];
