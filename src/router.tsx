import { createBrowserRouter } from 'react-router-dom';
import App from './App';
import Dashboard from './pages/dashboard';
import PositionList from './modules/recruitment/pages/PositionList';
import CandidateList from './modules/recruitment/pages/CandidateList';
import InterviewList from './modules/recruitment/pages/InterviewList';
import ApprovalList from './modules/recruitment/pages/ApprovalList';
import SalaryList from './modules/salary/pages/SalaryList';
import SalaryAdjust from './modules/salary/pages/SalaryAdjust';
import SalaryReport from './modules/salary/pages/SalaryReport';
import PayrollList from './modules/salary/pages/PayrollList';
import IndicatorList from './modules/performance/pages/IndicatorList';
import ScoreList from './modules/performance/pages/ScoreList';
import TrendChart from './modules/performance/pages/TrendChart';
import LinkView from './modules/performance/pages/LinkView';
import EmployeeList from './modules/employee/pages/EmployeeList';
import TransferList from './modules/employee/pages/TransferList';
import DepartmentList from './modules/organization/pages/DepartmentList';
import PositionListOrg from './modules/organization/pages/PositionList';
import AttendanceOverview from './modules/attendance/pages/AttendanceOverview';
import LeaveList from './modules/attendance/pages/LeaveList';
import OvertimeList from './modules/attendance/pages/OvertimeList';
import InsuranceRecords from './modules/insurance/pages/InsuranceRecords';
import InsuranceConfigPage from './modules/insurance/pages/InsuranceConfig';
import TrainingPlanList from './modules/training/pages/TrainingPlanList';
import ContractList from './modules/contract/pages/ContractList';
import ReportCenter from './modules/report/pages/ReportCenter';
import SystemSettings from './modules/settings/pages/SystemSettings';
import RankManagement from './modules/gov/pages/RankManagement';
import AppointmentList from './modules/gov/pages/AppointmentList';
import StaffingManagement from './modules/gov/pages/StaffingManagement';
import Login from './modules/auth/pages/Login';

const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    children: [
      { path: 'login', element: <Login onLogin={() => {}} /> },
      { index: true, element: <Dashboard /> },
      { path: 'dashboard', element: <Dashboard /> },

      // 招聘管理
      {
        path: 'recruitment',
        children: [
          { index: true, element: <PositionList /> },
          { path: 'positions', element: <PositionList /> },
          { path: 'candidates', element: <CandidateList /> },
          { path: 'interviews', element: <InterviewList /> },
          { path: 'approvals', element: <ApprovalList /> },
        ],
      },

      // 员工管理
      {
        path: 'employee',
        children: [
          { index: true, element: <EmployeeList /> },
          { path: 'list', element: <EmployeeList /> },
          { path: 'transfers', element: <TransferList /> },
        ],
      },

      // 组织架构
      {
        path: 'organization',
        children: [
          { index: true, element: <DepartmentList /> },
          { path: 'departments', element: <DepartmentList /> },
          { path: 'positions', element: <PositionListOrg /> },
        ],
      },

      // 考勤管理
      {
        path: 'attendance',
        children: [
          { index: true, element: <AttendanceOverview /> },
          { path: 'overview', element: <AttendanceOverview /> },
          { path: 'leaves', element: <LeaveList /> },
          { path: 'overtime', element: <OvertimeList /> },
        ],
      },

      // 薪资系统
      {
        path: 'salary',
        children: [
          { index: true, element: <SalaryList /> },
          { path: 'records', element: <SalaryList /> },
          { path: 'adjustments', element: <SalaryAdjust /> },
          { path: 'reports', element: <SalaryReport /> },
          { path: 'payrolls', element: <PayrollList /> },
        ],
      },

      // 社保公积金
      {
        path: 'insurance',
        children: [
          { index: true, element: <InsuranceRecords /> },
          { path: 'records', element: <InsuranceRecords /> },
          { path: 'config', element: <InsuranceConfigPage /> },
        ],
      },

      // 绩效考核
      {
        path: 'performance',
        children: [
          { index: true, element: <IndicatorList /> },
          { path: 'indicators', element: <IndicatorList /> },
          { path: 'scores', element: <ScoreList /> },
          { path: 'trends', element: <TrendChart /> },
          { path: 'link', element: <LinkView /> },
        ],
      },

      // 培训管理
      {
        path: 'training',
        children: [
          { index: true, element: <TrainingPlanList /> },
          { path: 'plans', element: <TrainingPlanList /> },
        ],
      },

      // 合同管理
      {
        path: 'contract',
        children: [
          { index: true, element: <ContractList /> },
          { path: 'list', element: <ContractList /> },
        ],
      },

      // 报表中心
      {
        path: 'report',
        children: [
          { index: true, element: <ReportCenter /> },
          { path: 'center', element: <ReportCenter /> },
        ],
      },

      // 政府特色
      {
        path: 'gov',
        children: [
          { index: true, element: <RankManagement /> },
          { path: 'ranks', element: <RankManagement /> },
          { path: 'appointments', element: <AppointmentList /> },
          { path: 'staffing', element: <StaffingManagement /> },
        ],
      },

      // 系统设置
      {
        path: 'settings',
        children: [
          { index: true, element: <SystemSettings /> },
          { path: 'system', element: <SystemSettings /> },
        ],
      },
    ],
  },
]);

export default router;
