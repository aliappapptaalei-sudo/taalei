export type SecurityType =
  | 'pin'
  | 'fingerprint'
  | null;

export interface SecuritySettings {
  enabled: boolean;

  type: SecurityType;

  pinCode: string | null;
}