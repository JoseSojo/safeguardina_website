export interface AuditLog {
  id: string;
  entity: string;
  entityId: string;
  action: string;
  actorId?: string | null;
  data?: string | null;
  createdAt: Date;
}

export interface EventLog {
  id: string;
  eventType: string;
  payload: string;
  createdAt: Date;
}

export interface SystemLog {
  id: string;
  level: string;
  message: string;
  context?: string | null;
  metadata?: string | null;
  createdAt: Date;
}