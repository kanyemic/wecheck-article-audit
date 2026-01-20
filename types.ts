export enum IssueType {
  SPELLING = '拼写纠正',
  TONE = '润色建议',
  FORMAT = '格式优化',
  SENSITIVE = '敏感词提醒',
}

export enum ReviewStatus {
  PENDING = 'pending',
  ACCEPTED = 'accepted',
  REJECTED = 'rejected',
}

export interface ReviewSegment {
  id: string;
  type: IssueType;
  originalText: string;
  suggestedText: string;
  description?: string;
  status: ReviewStatus;
}

export interface AuditStats {
  totalIssues: number;
  confidenceScore: number; // 0-100
}