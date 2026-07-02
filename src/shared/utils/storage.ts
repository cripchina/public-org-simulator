/**
 * localStorage 数据持久化层
 * 
 * 模拟数据库存储，以模块为 namespace 管理数据。
 * 替换为真实 API 时，只需将 load/save 实现改为 fetch 调用即可。
 */

const DB_PREFIX = 'puborg_db_';

export interface DbUser {
  id: string;
  username: string;
  password: string;
  name: string;
  role: string;
  roleName: string;
  department: string;
  status: 'active' | 'disabled';
  createdAt: string;
}

export interface DbRole {
  id: string;
  name: string;
  description: string;
  permissions: string[];
  userCount: number;
}

export interface AuthUser {
  id: string;
  username: string;
  name: string;
  role: string;
  roleName: string;
  department: string;
}

// 初始化默认数据
const defaultUsers: DbUser[] = [
  { id: '1', username: 'admin', password: 'admin123', name: '系统管理员', role: '1', roleName: '超级管理员', department: '信息中心', status: 'active', createdAt: '2024-01-01' },
  { id: '2', username: 'zhangmy', password: '123456', name: '张明远', role: '2', roleName: '部门管理员', department: '办公室', status: 'active', createdAt: '2024-03-15' },
  { id: '3', username: 'lixf', password: '123456', name: '李秀芳', role: '3', roleName: '普通用户', department: '人事处', status: 'active', createdAt: '2024-07-01' },
  { id: '4', username: 'wangjg', password: '123456', name: '王建国', role: '3', roleName: '普通用户', department: '财务处', status: 'active', createdAt: '2024-09-01' },
];

const defaultRoles: DbRole[] = [
  { id: '1', name: '超级管理员', description: '系统全部权限，包括用户管理、数据配置', permissions: ['*'], userCount: 1 },
  { id: '2', name: '部门管理员', description: '本部门数据管理权限', permissions: ['dashboard', 'employee.read', 'employee.write', 'attendance.read', 'attendance.write', 'salary.read', 'performance.read'], userCount: 1 },
  { id: '3', name: '普通用户', description: '只读权限，仅查看数据', permissions: ['dashboard', 'employee.read', 'attendance.read', 'salary.read', 'performance.read'], userCount: 2 },
];

/** 初始化数据库 */
export function initDb() {
  if (!localStorage.getItem(`${DB_PREFIX}users`)) {
    localStorage.setItem(`${DB_PREFIX}users`, JSON.stringify(defaultUsers));
  }
  if (!localStorage.getItem(`${DB_PREFIX}roles`)) {
    localStorage.setItem(`${DB_PREFIX}roles`, JSON.stringify(defaultRoles));
  }
  if (!localStorage.getItem(`${DB_PREFIX}init`)) {
    localStorage.setItem(`${DB_PREFIX}init`, 'true');
  }
}

// ===================== 数据读写 =====================

export function dbLoad<T>(key: string, defaultValue: T): T {
  try {
    const raw = localStorage.getItem(`${DB_PREFIX}${key}`);
    return raw ? JSON.parse(raw) : defaultValue;
  } catch {
    return defaultValue;
  }
}

export function dbSave<T>(key: string, data: T): void {
  localStorage.setItem(`${DB_PREFIX}${key}`, JSON.stringify(data));
}

// ===================== 认证 =====================

/** 用户登录，返回认证信息或 null */
export function dbLogin(username: string, password: string): AuthUser | null {
  const users: DbUser[] = dbLoad<DbUser[]>('users', defaultUsers);
  const user = users.find(u => u.username === username && u.password === password && u.status === 'active');
  if (!user) return null;
  return {
    id: user.id,
    username: user.username,
    name: user.name,
    role: user.role,
    roleName: user.roleName,
    department: user.department,
  };
}

/** 保存登录态 */
export function dbSetAuth(user: AuthUser): void {
  localStorage.setItem(`${DB_PREFIX}auth`, JSON.stringify(user));
}

/** 获取当前登录用户 */
export function dbGetAuth(): AuthUser | null {
  try {
    const raw = localStorage.getItem(`${DB_PREFIX}auth`);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

/** 退出登录 */
export function dbLogout(): void {
  localStorage.removeItem(`${DB_PREFIX}auth`);
}

// ===================== 用户 CRUD =====================

export function dbGetUsers(): DbUser[] {
  return dbLoad<DbUser[]>('users', defaultUsers);
}

export function dbAddUser(user: Omit<DbUser, 'id' | 'createdAt'>): DbUser {
  const users = dbGetUsers();
  const newUser: DbUser = {
    ...user,
    id: String(Date.now()),
    createdAt: new Date().toISOString().slice(0, 10),
  };
  users.push(newUser);
  dbSave('users', users);
  return newUser;
}

export function dbUpdateUser(id: string, data: Partial<DbUser>): DbUser | null {
  const users = dbGetUsers();
  const idx = users.findIndex(u => u.id === id);
  if (idx < 0) return null;
  Object.assign(users[idx], data);
  dbSave('users', users);
  return users[idx];
}

export function dbDeleteUser(id: string): boolean {
  const users = dbGetUsers();
  const idx = users.findIndex(u => u.id === id);
  if (idx < 0) return false;
  users.splice(idx, 1);
  dbSave('users', users);
  return true;
}

// ===================== 角色 CRUD =====================

export function dbGetRoles(): DbRole[] {
  return dbLoad<DbRole[]>('roles', defaultRoles);
}

export function dbAddRole(role: Omit<DbRole, 'userCount'>): DbRole {
  const roles = dbGetRoles();
  const newRole: DbRole = { ...role, userCount: 0 };
  newRole.id = String(Date.now());
  roles.push(newRole);
  dbSave('roles', roles);
  return newRole;
}

export function dbUpdateRole(id: string, data: Partial<DbRole>): DbRole | null {
  const roles = dbGetRoles();
  const idx = roles.findIndex(r => r.id === id);
  if (idx < 0) return null;
  Object.assign(roles[idx], data);
  dbSave('roles', roles);
  return roles[idx];
}

export function dbDeleteRole(id: string): boolean {
  const roles = dbGetRoles();
  const idx = roles.findIndex(r => r.id === id);
  if (idx < 0) return false;
  roles.splice(idx, 1);
  dbSave('roles', roles);
  return true;
}

// ===================== 通用数据存储（供 mock 模块使用） =====================

export function dbGetModuleData<T>(moduleKey: string, defaultData: T): T {
  return dbLoad<T>(`data_${moduleKey}`, defaultData);
}

export function dbSetModuleData<T>(moduleKey: string, data: T): void {
  dbSave(`data_${moduleKey}`, data);
}
