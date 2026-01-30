// Mock data for bulk delete jobs
export interface BulkDeleteJob {
  id: string;
  name: string;
  statusReason: 'Succeeded' | 'Failed' | 'In Progress' | 'Waiting';
  deleted: number;
  failures: number;
  owner: string;
  startTime: string;
  endTime: string;
}

export interface DeletedRecord {
  table: string;
  type: 'Root' | 'Child';
  success: number;
  failure: number;
}

export interface ErrorDetail {
  id: string;
  category: string;
  details: string;
  affectedRecords: number;
}

export const bulkDeleteJobs: BulkDeleteJob[] = [
  {
    id: '1',
    name: 'Analysis Results Cleanup Job',
    statusReason: 'Succeeded',
    deleted: 0,
    failures: 0,
    owner: 'SYSTEM',
    startTime: '05/14/2025 23:45:47AM UTC',
    endTime: '05/15/2025 23:45:47AM UTC',
  },
  {
    id: '2',
    name: 'Analysis Results Cleanup Job',
    statusReason: 'Succeeded',
    deleted: 0,
    failures: 0,
    owner: 'SYSTEM',
    startTime: '05/14/2025 23:45:47AM UTC',
    endTime: '05/15/2025 23:45:47AM UTC',
  },
  {
    id: '3',
    name: 'Bulk Delete Conversation Transcript Records Older Than 1 Month',
    statusReason: 'Succeeded',
    deleted: 0,
    failures: 0,
    owner: 'SYSTEM',
    startTime: '05/14/2025 23:45:47AM UTC',
    endTime: '05/15/2025 23:45:47AM UTC',
  },
  {
    id: '4',
    name: 'Bulk Delete Conversation Transcript Records Older Than 1 Month',
    statusReason: 'Succeeded',
    deleted: 0,
    failures: 0,
    owner: 'SYSTEM',
    startTime: '05/14/2025 23:45:47AM UTC',
    endTime: '05/15/2025 23:45:47AM UTC',
  },
  {
    id: '5',
    name: 'Bulk delete ImportJob records',
    statusReason: 'Succeeded',
    deleted: 4000,
    failures: 200,
    owner: 'SYSTEM',
    startTime: '05/14/2025 23:45:47AM UTC',
    endTime: '05/15/2025 23:45:47AM UTC',
  },
  {
    id: '6',
    name: 'Bulk delete ImportJob records',
    statusReason: 'Succeeded',
    deleted: 0,
    failures: 0,
    owner: 'SYSTEM',
    startTime: '05/14/2025 23:45:47AM UTC',
    endTime: '05/15/2025 23:45:47AM UTC',
  },
  {
    id: '7',
    name: 'Bulk delete ImportJob records',
    statusReason: 'Succeeded',
    deleted: 0,
    failures: 0,
    owner: 'SYSTEM',
    startTime: '05/14/2025 23:45:47AM UTC',
    endTime: '05/15/2025 23:45:47AM UTC',
  },
  {
    id: '8',
    name: 'Bulk Delete Old Sales Copilot Insight Records',
    statusReason: 'Succeeded',
    deleted: 0,
    failures: 0,
    owner: 'SYSTEM',
    startTime: '05/14/2025 23:45:47AM UTC',
    endTime: '05/15/2025 23:45:47AM UTC',
  },
  {
    id: '9',
    name: 'Bulk Delete Old Sales Copilot Insight Records',
    statusReason: 'Succeeded',
    deleted: 0,
    failures: 0,
    owner: 'SYSTEM',
    startTime: '05/14/2025 23:45:47AM UTC',
    endTime: '05/15/2025 23:45:47AM UTC',
  },
];

export const deletedRecords: DeletedRecord[] = [
  { table: 'Account', type: 'Root', success: 2500, failure: 150 },
  { table: 'Case', type: 'Child', success: 800, failure: 30 },
  { table: 'Contact', type: 'Child', success: 500, failure: 15 },
  { table: 'Activity', type: 'Child', success: 200, failure: 5 },
];

export const errorDetails: ErrorDetail[] = [
  {
    id: '1',
    category: 'SQL Constraint Error',
    details: '35 record(s) failed to be deleted. Error: Statement conflicted with a constraint. The DELETE statement conflicted with SAME TABLE REFERENCE t \"Account_parentdesktopflowrunid\". The conflict occurred in database \"db_crmcorekor__\", table \"dbo.Account\".',
    affectedRecords: 35,
  },
  {
    id: '2',
    category: 'Too Many Failures',
    details: 'One or more records consistently failed to be deleted. Please check errors, fix (if any user errors and engage Microsoft Support if needed help)',
    affectedRecords: 125,
  },
  {
    id: '3',
    category: 'Insufficient Privilege',
    details: '40 record(s) failed to be deleted. Error: user with id <GUID> does not have DeleteAccess right(s) for record with id <GUID> of entity Contact. Consider assigning a role with the level BusinessUnitLevel to the user or team.',
    affectedRecords: 40,
  },
];

// Calculate totals
export const totalDeleted = deletedRecords.reduce((sum, r) => sum + r.success, 0);
export const totalFailures = deletedRecords.reduce((sum, r) => sum + r.failure, 0);
export const totalErrors = errorDetails.length;
