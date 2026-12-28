export type Severity = "Critical" | "High" | "Medium" | "Low";

export type AlertStatus = "Open" | "Investigating" | "Resolved";

export interface Alert {
  id: number;
  time: string;
  sourceIp: string;
  rule: string;
  severity: Severity;
  status: AlertStatus;
}