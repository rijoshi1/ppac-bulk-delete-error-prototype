import {
  Toolbar,
  ToolbarButton,
  ToolbarDivider,
  Menu,
  MenuTrigger,
  MenuPopover,
  MenuList,
  MenuItem,
} from '@fluentui/react-components';
import {
  ArrowLeftRegular,
  ChartMultipleRegular,
  AddRegular,
  ArrowSyncRegular,
  MailLinkRegular,
  FlowRegular,
  DocumentTableRegular,
  TableSimpleRegular,
  ArrowDownloadRegular,
  ArrowUploadRegular,
  FilterRegular,
  ChevronDownRegular,
} from '@fluentui/react-icons';
import { useNavigate, useLocation } from 'react-router-dom';

interface AppShellProps {
  children: React.ReactNode;
  title: string;
  subtitle?: string;
  showBackButton?: boolean;
}

export const AppShell: React.FC<AppShellProps> = ({
  children,
  title,
  subtitle,
  showBackButton = false,
}) => {
  const navigate = useNavigate();
  const location = useLocation();
  const isDetailPage = location.pathname.includes('/job/');

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#f5f5f5' }}>
      {/* Info Banner */}
      <div
        style={{
          backgroundColor: '#fff',
          borderBottom: '1px solid #e0e0e0',
          padding: '8px 16px',
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          fontSize: '13px',
          color: '#424242',
        }}
      >
        <span style={{ 
          width: '16px', 
          height: '16px', 
          borderRadius: '50%', 
          border: '1px solid #424242',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: '11px',
        }}>i</span>
        For the best experience viewing this content, open it in a specific application.
      </div>

      {/* App Header - Dark Blue Bar */}
      <div
        style={{
          backgroundColor: '#001433',
          height: '48px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '0 16px',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          {/* Waffle Icon */}
          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(3, 4px)', 
            gap: '3px',
            cursor: 'pointer',
          }}>
            {[...Array(9)].map((_, i) => (
              <div 
                key={i} 
                style={{ 
                  width: '4px', 
                  height: '4px', 
                  backgroundColor: 'white',
                  borderRadius: '1px',
                }} 
              />
            ))}
          </div>
          <span style={{ color: 'white', fontWeight: 600, fontSize: '16px' }}>
            Dynamics 365
          </span>
          <div style={{ 
            width: '1px', 
            height: '20px', 
            backgroundColor: 'rgba(255,255,255,0.3)' 
          }} />
          <span style={{ color: 'white', fontSize: '14px' }}>
            Sales hub
          </span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          {/* Avatar */}
          <div
            style={{
              width: '28px',
              height: '28px',
              borderRadius: '50%',
              backgroundColor: '#0078d4',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'white',
              fontSize: '12px',
              fontWeight: 600,
            }}
          >
            U
          </div>
        </div>
      </div>

      {/* Toolbar */}
      <div
        style={{
          backgroundColor: '#fff',
          borderBottom: '1px solid #d1d1d1',
          padding: '0 8px',
        }}
      >
        <Toolbar size="small">
          {showBackButton && (
            <>
              <ToolbarButton
                icon={<ArrowLeftRegular />}
                onClick={() => navigate('/')}
              />
              <ToolbarDivider />
            </>
          )}
          {!isDetailPage && (
            <>
              <ToolbarButton icon={<ChartMultipleRegular />}>
                Show Chart
              </ToolbarButton>
              <ToolbarButton icon={<AddRegular />}>New Job</ToolbarButton>
              <ToolbarButton icon={<ArrowSyncRegular />}>Refresh</ToolbarButton>
              <ToolbarButton icon={<MailLinkRegular />}>Email a Link</ToolbarButton>
              <ToolbarDivider />
              <Menu>
                <MenuTrigger>
                  <ToolbarButton icon={<FlowRegular />}>
                    Flow <ChevronDownRegular style={{ marginLeft: '4px' }} />
                  </ToolbarButton>
                </MenuTrigger>
                <MenuPopover>
                  <MenuList>
                    <MenuItem>Create a flow</MenuItem>
                    <MenuItem>See your flows</MenuItem>
                  </MenuList>
                </MenuPopover>
              </Menu>
              <Menu>
                <MenuTrigger>
                  <ToolbarButton icon={<DocumentTableRegular />}>
                    Run Report <ChevronDownRegular style={{ marginLeft: '4px' }} />
                  </ToolbarButton>
                </MenuTrigger>
                <MenuPopover>
                  <MenuList>
                    <MenuItem>Run report</MenuItem>
                  </MenuList>
                </MenuPopover>
              </Menu>
              <Menu>
                <MenuTrigger>
                  <ToolbarButton icon={<TableSimpleRegular />}>
                    Excel Templates <ChevronDownRegular style={{ marginLeft: '4px' }} />
                  </ToolbarButton>
                </MenuTrigger>
                <MenuPopover>
                  <MenuList>
                    <MenuItem>Download template</MenuItem>
                    <MenuItem>Upload template</MenuItem>
                  </MenuList>
                </MenuPopover>
              </Menu>
              <ToolbarDivider />
              <ToolbarButton icon={<ArrowDownloadRegular />}>
                Export to Excel
              </ToolbarButton>
              <ToolbarButton icon={<ArrowUploadRegular />}>
                Import from Excel
              </ToolbarButton>
              <ToolbarDivider />
              <ToolbarButton icon={<FilterRegular />}>Filter by</ToolbarButton>
            </>
          )}
          {isDetailPage && (
            <>
              <Menu>
                <MenuTrigger>
                  <ToolbarButton>
                    Actions <ChevronDownRegular style={{ marginLeft: '4px' }} />
                  </ToolbarButton>
                </MenuTrigger>
                <MenuPopover>
                  <MenuList>
                    <MenuItem>Cancel Job</MenuItem>
                    <MenuItem>Reschedule</MenuItem>
                  </MenuList>
                </MenuPopover>
              </Menu>
              <ToolbarButton>Save</ToolbarButton>
              <ToolbarButton>Save and close</ToolbarButton>
              <Menu>
                <MenuTrigger>
                  <ToolbarButton icon={<FlowRegular />}>
                    Flow <ChevronDownRegular style={{ marginLeft: '4px' }} />
                  </ToolbarButton>
                </MenuTrigger>
                <MenuPopover>
                  <MenuList>
                    <MenuItem>Create a flow</MenuItem>
                    <MenuItem>See your flows</MenuItem>
                  </MenuList>
                </MenuPopover>
              </Menu>
            </>
          )}
        </Toolbar>
      </div>

      {/* Page Header */}
      <div
        style={{
          backgroundColor: '#fff',
          borderBottom: '1px solid #d1d1d1',
          padding: '16px 24px',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <h1 style={{ 
            fontSize: '20px', 
            fontWeight: 600, 
            margin: 0,
            color: '#242424',
          }}>
            {title}
          </h1>
          {!isDetailPage && (
            <ChevronDownRegular style={{ color: '#424242' }} />
          )}
        </div>
        {subtitle && (
          <p style={{ 
            fontSize: '14px', 
            color: '#424242', 
            margin: '4px 0 0 0' 
          }}>
            {subtitle}
          </p>
        )}
      </div>

      {/* Main Content */}
      <div style={{ padding: isDetailPage ? '0' : '0' }}>
        {children}
      </div>
    </div>
  );
};
