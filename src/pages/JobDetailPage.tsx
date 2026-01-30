import { useState } from 'react';
import {
  Badge,
  Divider,
  TabList,
  Tab,
  Button,
  Link,
  Spinner,
  Toast,
  ToastTitle,
  ToastBody,
  Toaster,
  useToastController,
  useId,
} from '@fluentui/react-components';
import {
  ErrorCircleFilled,
  ArrowDownloadRegular,
} from '@fluentui/react-icons';
import { useParams } from 'react-router-dom';
import {
  bulkDeleteJobs,
  deletedRecords,
  errorDetails,
  totalDeleted,
  totalFailures,
  totalErrors,
} from '../data/mockData';

export const JobDetailPage: React.FC = () => {
  const { jobId } = useParams<{ jobId: string }>();
  const [isExporting, setIsExporting] = useState(false);
  const [expandedErrors, setExpandedErrors] = useState<Set<string>>(new Set());
  
  const toasterId = useId('toaster');
  const { dispatchToast } = useToastController(toasterId);

  const job = bulkDeleteJobs.find((j) => j.id === jobId) || bulkDeleteJobs[4];

  const handleExportToExcel = async () => {
    setIsExporting(true);
    
    // Simulate export delay
    await new Promise((resolve) => setTimeout(resolve, 1500));
    
    // Generate CSV content
    const csvContent = [
      ['Category', 'Details', 'Affected Records'],
      ...errorDetails.map((error) => [
        error.category,
        '"' + error.details.replace(/"/g, '""') + '"',
        error.affectedRecords.toString(),
      ]),
    ]
      .map((row) => row.join(','))
      .join('\n');

    // Create and download file
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'BulkDeleteErrors_' + new Date().toISOString().slice(0, 10) + '.csv';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    setIsExporting(false);

    // Show success toast
    dispatchToast(
      <Toast>
        <ToastTitle>Errors exported successfully</ToastTitle>
        <ToastBody>The CSV file has been downloaded to your device.</ToastBody>
      </Toast>,
      { intent: 'success' }
    );
  };

  const toggleErrorExpand = (errorId: string) => {
    const newExpanded = new Set(expandedErrors);
    if (newExpanded.has(errorId)) {
      newExpanded.delete(errorId);
    } else {
      newExpanded.add(errorId);
    }
    setExpandedErrors(newExpanded);
  };

  return (
    <div style={{ backgroundColor: '#f5f5f5' }}>
      <Toaster toasterId={toasterId} position="top-end" />
      
      {/* Tabs */}
      <div style={{ backgroundColor: '#fff', borderBottom: '1px solid #d1d1d1', paddingLeft: '24px' }}>
        <TabList defaultSelectedValue="runDetails">
          <Tab value="general">General</Tab>
          <Tab value="runDetails">Run Details</Tab>
          <Tab value="related">Related</Tab>
        </TabList>
      </div>

      {/* Content Area */}
      <div style={{ padding: '16px 24px' }}>
        {/* Status Card */}
        <div
          style={{
            backgroundColor: '#fff',
            borderRadius: '8px',
            boxShadow: '0 1px 2px rgba(0,0,0,0.14), 0 0 2px rgba(0,0,0,0.12)',
            padding: '24px 32px',
          }}
        >
          {/* Status Header */}
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'flex-start',
              marginBottom: '16px',
            }}
          >
            {/* Left side - Status and timestamps */}
            <div style={{ display: 'flex', gap: '24px', alignItems: 'center' }}>
              <div>
                <p style={{ fontSize: '10px', color: '#616161', marginBottom: '4px' }}>Status</p>
                <Badge appearance="tint" color="informative" size="medium">
                  Complete
                </Badge>
              </div>
              <div>
                <p style={{ fontSize: '10px', color: '#616161', marginBottom: '4px' }}>Start</p>
                <p style={{ fontSize: '12px', fontWeight: 600, margin: 0 }}>
                  {job.startTime}
                </p>
              </div>
              <div>
                <p style={{ fontSize: '10px', color: '#616161', marginBottom: '4px' }}>End</p>
                <p style={{ fontSize: '12px', fontWeight: 600, margin: 0 }}>
                  {job.endTime}
                </p>
              </div>
            </div>

            {/* Right side - KPIs */}
            <div style={{ display: 'flex', gap: '16px' }}>
              <div style={{ padding: '8px 16px' }}>
                <p style={{ fontSize: '12px', color: '#323130', margin: 0 }}>Records Deleted</p>
                <p style={{ fontSize: '22px', fontWeight: 600, color: '#323130', margin: 0 }}>
                  {totalDeleted.toLocaleString()}
                </p>
              </div>
              <div style={{ padding: '8px 16px' }}>
                <p style={{ fontSize: '12px', color: '#323130', margin: 0 }}>Deletion Failed</p>
                <p style={{ fontSize: '22px', fontWeight: 600, color: '#323130', margin: 0 }}>
                  {totalFailures}
                </p>
              </div>
              <div style={{ padding: '8px 16px' }}>
                <p style={{ fontSize: '12px', color: '#323130', margin: 0 }}>Errors</p>
                <p style={{ fontSize: '22px', fontWeight: 600, color: '#323130', margin: 0 }}>
                  {totalErrors}
                </p>
              </div>
            </div>
          </div>

          <Divider style={{ margin: '16px 0' }} />

          {/* Deleted Records Section */}
          <div style={{ marginBottom: '32px' }}>
            <h2 style={{ fontSize: '16px', fontWeight: 700, margin: '0 0 4px 0' }}>
              Deleted Records
            </h2>
            <p style={{ fontSize: '12px', color: '#616161', margin: '0 0 16px 0' }}>
              Breakup of records cleared by table
            </p>

            {/* Table */}
            <div style={{ padding: '0 8px' }}>
              {/* Header */}
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: '1fr 80px 80px 80px',
                  padding: '8px 0',
                  borderBottom: '1px solid #d1d1d1',
                  fontWeight: 600,
                  fontSize: '14px',
                }}
              >
                <div>Table</div>
                <div>Type</div>
                <div style={{ textAlign: 'right' }}>Success</div>
                <div style={{ textAlign: 'right' }}>Failure</div>
              </div>

              {/* Rows */}
              {deletedRecords.map((record, index) => (
                <div
                  key={index}
                  style={{
                    display: 'grid',
                    gridTemplateColumns: '1fr 80px 80px 80px',
                    padding: '8px 0',
                    borderBottom: '1px solid #d1d1d1',
                    fontSize: '12px',
                  }}
                >
                  <div>{record.table}</div>
                  <div>{record.type}</div>
                  <div style={{ textAlign: 'right' }}>{record.success}</div>
                  <div style={{ textAlign: 'right' }}>{record.failure}</div>
                </div>
              ))}

              {/* Total Row */}
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: '1fr 80px 80px 80px',
                  padding: '8px 0',
                  fontWeight: 600,
                  fontSize: '12px',
                }}
              >
                <div>Total records</div>
                <div></div>
                <div style={{ textAlign: 'right' }}>{totalDeleted.toLocaleString()}</div>
                <div style={{ textAlign: 'right' }}>{totalFailures}</div>
              </div>
            </div>
          </div>

          {/* Errors Section */}
          <div>
            {/* Header with Export Button */}
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'flex-start',
                marginBottom: '16px',
              }}
            >
              <div>
                <h2 style={{ fontSize: '16px', fontWeight: 700, margin: '0 0 4px 0' }}>
                  {totalErrors} Errors
                </h2>
                <p style={{ fontSize: '12px', color: '#616161', margin: 0 }}>
                  Errors encountered during this deletion request
                </p>
              </div>
              <Button
                appearance="subtle"
                icon={isExporting ? <Spinner size="tiny" /> : <ArrowDownloadRegular />}
                onClick={handleExportToExcel}
                disabled={isExporting}
              >
                {isExporting ? 'Exporting...' : 'Export to Excel'}
              </Button>
            </div>

            {/* Errors Table */}
            <div>
              {/* Header */}
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: '24px 160px 1fr',
                  padding: '8px 0',
                  borderBottom: '1px solid #d1d1d1',
                  fontWeight: 600,
                  fontSize: '14px',
                  gap: '8px',
                }}
              >
                <div></div>
                <div>Category</div>
                <div>Details</div>
              </div>

              {/* Error Rows */}
              {errorDetails.map((error) => {
                const isExpanded = expandedErrors.has(error.id);
                const shouldTruncate = error.details.length > 150;
                const displayText = shouldTruncate && !isExpanded
                  ? error.details.substring(0, 150) + '...'
                  : error.details;

                return (
                  <div
                    key={error.id}
                    style={{
                      display: 'grid',
                      gridTemplateColumns: '24px 160px 1fr',
                      padding: '12px 0',
                      borderBottom: '1px solid #d1d1d1',
                      fontSize: '12px',
                      gap: '8px',
                      alignItems: 'flex-start',
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', paddingTop: '2px' }}>
                      <ErrorCircleFilled style={{ color: '#d13438', fontSize: '16px' }} />
                    </div>
                    <div style={{ fontWeight: 600 }}>{error.category}</div>
                    <div>
                      <span>{displayText}</span>
                      {shouldTruncate && (
                        <Link
                          onClick={() => toggleErrorExpand(error.id)}
                          style={{ marginLeft: '4px' }}
                        >
                          {isExpanded ? 'Show less' : 'Show more'}
                        </Link>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
