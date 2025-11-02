import { SetMetadata } from '@nestjs/common';
import { Permission } from '@procurement-whatsapp/shared';

export const PERMISSIONS_KEY = 'permissions';
export const RequirePermissions = (...permissions: Permission[]) =>
  SetMetadata(PERMISSIONS_KEY, permissions);

