import React, { useState, useEffect, useCallback, Suspense } from 'react';
import { Layout, Menu, Spin, Dropdown, Avatar, Tag } from 'antd';
import { Outlet, useNavigate, useLocation, Navigate } from 'react-router-dom';
import {
  DashboardOutlined,
  UserAddOutlined,
  TeamOutlined,
  MoneyCollectOutlined,
  TrophyOutlined,
  ClockCircleOutlined,
  SafetyOutlined,
  ReadOutlined,
  FileProtectOutlined,
  BarChartOutlined,
  BankOutlined,
  SettingOutlined,
  LogoutOutlined,
} from '@ant-design/icons';
import type { MenuProps } from 'antd';
import { initDb, dbGetAuth, dbLogout, dbGetRoles } from './shared/utils/storage';
import type { AuthUser, DbRole } from './shared/utils/storage';
import Login from './modules/auth/pages/Login';

initDb();

const { Header, Sider, Content } = Layout;

type MenuItem = Required<MenuProps>['items'][number];

function getItem(
  label: React.ReactNode,
  key: React.Key,
  icon?: React.ReactNode,
  children?: MenuItem[],
): MenuItem {
  return { key, icon, children, label } as MenuItem;
}

const allMenuItems: MenuItem[] = [
  getItem('组织概览', '/dashboard', <DashboardOutlined />),

  getItem('招聘管理', '/recruitment', <UserAddOutlined />, [
    getItem('职位列表', '/recruitment/positions'),
    getItem('候选人管理', '/recruitment/candidates'),
    getItem('面试安排', '/recruitment/interviews'),
    getItem('录用审批', '/recruitment/approvals'),
  ]),

  getItem('员工管理', '/employee', <TeamOutlined />, [
    getItem('员工档案', '/employee/list'),
    getItem('人员调动', '/employee/transfers'),
  ]),

  getItem('组织架构', '/organization', <BankOutlined />, [
    getItem('部门管理', '/organization/departments'),
    getItem('岗位管理', '/organization/positions'),
  ]),

  getItem('考勤管理', '/attendance', <ClockCircleOutlined />, [
    getItem('考勤总览', '/attendance/overview'),
    getItem('请假管理', '/attendance/leaves'),
    getItem('加班管理', '/attendance/overtime'),
  ]),

  getItem('薪资系统', '/salary', <MoneyCollectOutlined />, [
    getItem('薪资记录', '/salary/records'),
    getItem('薪资调整', '/salary/adjustments'),
    getItem('报表统计', '/salary/reports'),
    getItem('发放记录', '/salary/payrolls'),
  ]),

  getItem('社保公积金', '/insurance', <SafetyOutlined />, [
    getItem('缴纳记录', '/insurance/records'),
    getItem('参数配置', '/insurance/config'),
  ]),

  getItem('绩效考核', '/performance', <TrophyOutlined />, [
    getItem('考核指标', '/performance/indicators'),
    getItem('评分管理', '/performance/scores'),
    getItem('趋势分析', '/performance/trends'),
    getItem('联动视图', '/performance/link'),
  ]),

  getItem('培训管理', '/training', <ReadOutlined />, [
    getItem('培训计划', '/training/plans'),
  ]),

  getItem('合同管理', '/contract', <FileProtectOutlined />, [
    getItem('合同台账', '/contract/list'),
  ]),

  getItem('政府特色', '/gov', <BankOutlined />, [
    getItem('职级管理', '/gov/ranks'),
    getItem('干部任免', '/gov/appointments'),
    getItem('编制管理', '/gov/staffing'),
  ]),

  getItem('报表中心', '/report', <BarChartOutlined />, [
    getItem('综合报表', '/report/center'),
  ]),

  getItem('系统设置', '/settings', <SettingOutlined />, [
    getItem('用户与权限', '/settings/system'),
  ]),
];

const menuPermissionMap: Record<string, string[]> = {
  '/recruitment': ['*', 'recruitment.*'],
  '/employee': ['*', 'employee.read'],
  '/organization': ['*', 'organization.*'],
  '/attendance': ['*', 'attendance.read'],
  '/salary': ['*', 'salary.read'],
  '/insurance': ['*', 'insurance.*'],
  '/performance': ['*', 'performance.read'],
  '/training': ['*', 'training.*'],
  '/contract': ['*', 'contract.*'],
  '/gov': ['*', 'gov.*'],
  '/report': ['*', 'report.*'],
  '/settings': ['*', 'settings.*'],
};

function filterMenuByRole(items: MenuItem[], role: DbRole): MenuItem[] {
  if (role.permissions.includes('*')) return items;

  const hasPermission = (path: string): boolean => {
    const required = menuPermissionMap[path];
    if (!required) return true;
    return required.some(p => {
      if (p === '*') return role.permissions.includes('*');
      if (p.endsWith('.*')) {
        const prefix = p.slice(0, -1);
        return role.permissions.some(rp => rp === p || rp.startsWith(prefix));
      }
      return role.permissions.includes(p);
    });
  };

  return items
    .filter(item => hasPermission(item!.key as string))
    .map(item => {
      if (item && 'children' in item && item.children) {
        return { ...item, children: filterMenuByRole(item.children, role) };
      }
      return item;
    });
}

const MainLayout: React.FC<{ user: AuthUser; onLogout: () => void }> = ({ user, onLogout }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const [roles, setRoles] = useState<DbRole[]>(dbGetRoles());

  useEffect(() => { setRoles(dbGetRoles()); }, []);

  const currentRole = roles.find(r => r.id === user.role) || roles[0];
  const filteredMenu = filterMenuByRole(allMenuItems, currentRole);

  const openKeys = React.useMemo(() => {
    const path = location.pathname;
    const prefixes = [
      '/recruitment', '/employee', '/organization', '/attendance',
      '/salary', '/insurance', '/performance', '/training',
      '/contract', '/gov', '/report', '/settings',
    ];
    return prefixes.filter(p => path.startsWith(p));
  }, [location.pathname]);

  const userMenuItems: MenuProps['items'] = [
    { key: 'logout', icon: <LogoutOutlined />, label: '退出登录', danger: true },
  ];

  return (
    <Layout style={{ minHeight: '100vh' }}>
      <Header style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', background: '#001529', padding: '0 24px' }}>
        <div style={{ color: '#fff', fontSize: 18, fontWeight: 'bold' }}>
          🏛️ 公共组织模拟器
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <Tag color="blue">{currentRole?.name || user.roleName}</Tag>
          <Dropdown menu={{
            items: userMenuItems,
            onClick: ({ key }) => { if (key === 'logout') onLogout(); },
          }} placement="bottomRight">
            <div style={{ cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 8 }}>
              <Avatar size="small" style={{ backgroundColor: '#1677ff' }}>
                {user.name[0]}
              </Avatar>
              <span style={{ color: '#fff' }}>{user.name}</span>
            </div>
          </Dropdown>
        </div>
      </Header>

      <Layout>
        <Sider width={220} style={{ background: '#fff' }}>
          <Menu
            mode="inline"
            selectedKeys={[location.pathname]}
            defaultOpenKeys={openKeys}
            style={{ height: '100%', borderRight: 0 }}
            items={filteredMenu}
            onClick={({ key }) => navigate(key)}
          />
        </Sider>
        <Layout style={{ padding: 24 }}>
          <Content style={{ background: '#fff', padding: 24, borderRadius: 8, minHeight: 280 }}>
            <Suspense fallback={<Spin style={{ display: 'flex', justifyContent: 'center', marginTop: 100 }} />}>
              <Outlet />
            </Suspense>
          </Content>
        </Layout>
      </Layout>
    </Layout>
  );
};

const App: React.FC = () => {
  const location = useLocation();
  const [user, setUser] = useState<AuthUser | null>(dbGetAuth());

  const handleLogin = useCallback((authUser: AuthUser) => {
    setUser(authUser);
  }, []);

  const handleLogout = useCallback(() => {
    dbLogout();
    setUser(null);
  }, []);

  // 登录页单独渲染，不走 Layout
  if (location.pathname === '/login') {
    if (user) return <Navigate to="/dashboard" replace />;
    return <Login onLogin={handleLogin} />;
  }

  // 其他页面需要登录
  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return <MainLayout user={user} onLogout={handleLogout} />;
};

export default App;
