import { api } from '@/lib/api-client';
import type {
  AdminUser,
  AdminSetCreditsBody,
  AdminSetCreditsResponse,
  Role,
  Permission,
  CreateRoleBody,
  UpdateRoleBody,
  AssignPermissionsBody,
  CreatePermissionBody,
  UpdatePermissionBody,
  ApiResponse,
} from '@/lib/types';

export async function getAdminUsers(email?: string) {
  const { data } = await api.get<ApiResponse<{ users: AdminUser[] }>>('/admin/users', {
    params: email ? { email } : undefined,
  });
  return data.data!;
}

export async function setAdminCredits(body: AdminSetCreditsBody) {
  const { data } = await api.post<ApiResponse<AdminSetCreditsResponse>>('/admin/credits', body);
  return data.data!;
}

export async function getRoles() {
  const { data } = await api.get<ApiResponse<Role[]>>('/roles');
  return data.data!;
}

export async function getRole(id: string) {
  const { data } = await api.get<ApiResponse<Role>>(`/roles/${id}`);
  return data.data!;
}

export async function createRole(body: CreateRoleBody) {
  const { data } = await api.post<ApiResponse<Role>>('/roles', body);
  return data.data!;
}

export async function updateRole(id: string, body: UpdateRoleBody) {
  const { data } = await api.put<ApiResponse<Role>>(`/roles/${id}`, body);
  return data.data!;
}

export async function deleteRole(id: string) {
  const { data } = await api.delete<ApiResponse<null>>(`/roles/${id}`);
  return data;
}

export async function assignPermissions(roleId: string, body: AssignPermissionsBody) {
  const { data } = await api.post<ApiResponse<null>>(`/roles/${roleId}/permissions`, body);
  return data;
}

export async function getRolePermissions(roleId: string) {
  const { data } = await api.get<ApiResponse<Permission[]>>(`/roles/${roleId}/permissions`);
  return data.data!;
}

export async function getPermissions() {
  const { data } = await api.get<ApiResponse<Permission[]>>('/permissions');
  return data.data!;
}

export async function getPermission(id: string) {
  const { data } = await api.get<ApiResponse<Permission>>(`/permissions/${id}`);
  return data.data!;
}

export async function createPermission(body: CreatePermissionBody) {
  const { data } = await api.post<ApiResponse<Permission>>('/permissions', body);
  return data.data!;
}

export async function updatePermission(id: string, body: UpdatePermissionBody) {
  const { data } = await api.put<ApiResponse<Permission>>(`/permissions/${id}`, body);
  return data.data!;
}

export async function deletePermission(id: string) {
  const { data } = await api.delete<ApiResponse<null>>(`/permissions/${id}`);
  return data;
}
