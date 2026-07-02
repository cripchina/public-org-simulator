import { Card, Row, Col, Statistic } from 'antd';
import {
  TeamOutlined, UserAddOutlined, DollarOutlined, TrophyOutlined,
  ClockCircleOutlined, SafetyOutlined, ReadOutlined, FileProtectOutlined,
  BankOutlined, BarChartOutlined,
} from '@ant-design/icons';
import ReactECharts from 'echarts-for-react';
import { useNavigate } from 'react-router-dom';

const moduleCards = [
  { title: '招聘管理', desc: '职位、候选人、面试、审批', icon: <UserAddOutlined />, path: '/recruitment', color: '#1677ff' },
  { title: '员工管理', desc: '员工档案、人员调动', icon: <TeamOutlined />, path: '/employee', color: '#52c41a' },
  { title: '组织架构', desc: '部门、岗位管理', icon: <BankOutlined />, path: '/organization', color: '#722ed1' },
  { title: '考勤管理', desc: '考勤、请假、加班', icon: <ClockCircleOutlined />, path: '/attendance', color: '#fa8c16' },
  { title: '薪资系统', desc: '薪资记录、调整、发放', icon: <DollarOutlined />, path: '/salary', color: '#eb2f96' },
  { title: '社保公积金', desc: '五险一金缴纳', icon: <SafetyOutlined />, path: '/insurance', color: '#13c2c2' },
  { title: '绩效考核', desc: '指标、评分、趋势', icon: <TrophyOutlined />, path: '/performance', color: '#f5222d' },
  { title: '培训管理', desc: '培训计划与记录', icon: <ReadOutlined />, path: '/training', color: '#2f54eb' },
  { title: '合同管理', desc: '劳动合同台账', icon: <FileProtectOutlined />, path: '/contract', color: '#faad14' },
  { title: '政府特色', desc: '职级、任免、编制', icon: <BankOutlined />, path: '/gov', color: '#722ed1' },
  { title: '报表中心', desc: '综合统计报表', icon: <BarChartOutlined />, path: '/report', color: '#13c2c2' },
];

const Dashboard = () => {
  const navigate = useNavigate();

  const departmentOption = {
    title: { text: '部门人员分布', left: 'center' },
    tooltip: { trigger: 'item' },
    series: [{
      name: '部门分布',
      type: 'pie',
      radius: '50%',
      data: [
        { value: 15, name: '办公室' },
        { value: 10, name: '人事处' },
        { value: 8, name: '财务处' },
        { value: 6, name: '政策法规处' },
        { value: 12, name: '信息中心' },
        { value: 5, name: '宣传处' },
      ],
    }],
  };

  const trendOption = {
    title: { text: '近6个月入职趋势', left: 'center' },
    xAxis: { type: 'category', data: ['6月前', '5月前', '4月前', '3月前', '2月前', '1月前'] },
    yAxis: { type: 'value' },
    series: [{ data: [2, 3, 1, 4, 2, 3], type: 'line', smooth: true, itemStyle: { color: '#1677ff' } }],
  };

  return (
    <div>
      <Row gutter={[16, 16]}>
        <Col xs={24} sm={12} lg={6}>
          <Card><Statistic title="在职员工" value={56} prefix={<TeamOutlined />} valueStyle={{ color: '#1677ff' }} /></Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card><Statistic title="本月入职" value={3} prefix={<UserAddOutlined />} valueStyle={{ color: '#52c41a' }} /></Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card><Statistic title="平均薪资" value={12680} prefix={<DollarOutlined />} valueStyle={{ color: '#faad14' }} /></Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card><Statistic title="绩效评分" value={4.3} prefix={<TrophyOutlined />} valueStyle={{ color: '#722ed1' }} precision={1} suffix="/5.0" /></Card>
        </Col>
      </Row>

      <Row gutter={[16, 16]} style={{ marginTop: 16 }}>
        {moduleCards.map(m => (
          <Col xs={12} sm={8} md={6} lg={4} key={m.path}>
            <Card hoverable onClick={() => navigate(m.path)}
              style={{ textAlign: 'center', cursor: 'pointer' }}>
              <div style={{ fontSize: 28, color: m.color, marginBottom: 8 }}>{m.icon}</div>
              <div style={{ fontWeight: 'bold', fontSize: 14 }}>{m.title}</div>
              <div style={{ color: '#999', fontSize: 12, marginTop: 4 }}>{m.desc}</div>
            </Card>
          </Col>
        ))}
      </Row>

      <Row gutter={[16, 16]} style={{ marginTop: 24 }}>
        <Col xs={24} lg={12}>
          <Card><ReactECharts option={departmentOption} style={{ height: 350 }} /></Card>
        </Col>
        <Col xs={24} lg={12}>
          <Card><ReactECharts option={trendOption} style={{ height: 350 }} /></Card>
        </Col>
      </Row>
    </div>
  );
};

export default Dashboard;
