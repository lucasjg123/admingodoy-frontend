import { z } from 'zod';
export const titularRolEnum = z.enum(['INQUILINO', 'PROPIETARIO']);
export type TitularRol = z.infer<typeof titularRolEnum>;
