import React, { useState } from 'react';
import { Form, Input, Button, Card, message, Layout } from 'antd';
import { UserOutlined, LockOutlined } from '@ant-design/icons';
import { dbLogin, dbSetAuth } from '../../../shared/utils/storage';
import type { AuthUser } from '../../../shared/utils/storage';

interface LoginProps {
  onLogin?: (user: AuthUser) => void;
}

const Login: React.FC<LoginProps> = ({ onLogin }) => {
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (values: { username: string; password: string }) => {
    setLoading(true);
    // 模拟网络延迟
    await new Promise(r => setTimeout(r, 500));

    const user = dbLogin(values.username, values.password);
    if (user) {
      dbSetAuth(user);
      message.success(`欢迎回来，${user.name}！`);
      onLogin?.(user);
    } else {
      message.error('用户名或密码错误');
    }
    setLoading(false);
  };

  return (
    <Layout style={{ minHeight: '100vh', background: 'linear-gradient(135deg, #001529 0%, #1677ff 100%)' }}>
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '100vh' }}>
        <Card style={{ width: 400, borderRadius: 12, boxShadow: '0 8px 24px rgba(0,0,0,0.15)' }}>
          <div style={{ textAlign: 'center', marginBottom: 32 }}>
            <div style={{ fontSize: 48, color: '#1677ff', marginBottom: 8 }}>🏛️</div>
            <h1 style={{ fontSize: 22, fontWeight: 'bold', margin: 0 }}>公共组织模拟器</h1>
            <p style={{ color: '#999', marginTop: 8 }}>政府人力资源管理系统</p>
          </div>

          <Form onFinish={handleSubmit} size="large">
            <Form.Item name="username" rules={[{ required: true, message: '请输入用户名' }]}>
              <Input prefix={<UserOutlined />} placeholder="用户名" />
            </Form.Item>
            <Form.Item name="password" rules={[{ required: true, message: '请输入密码' }]}>
              <Input.Password prefix={<LockOutlined />} placeholder="密码" />
            </Form.Item>
            <Form.Item>
              <Button type="primary" htmlType="submit" loading={loading} block>
                登 录
              </Button>
            </Form.Item>
          </Form>

          <div style={{ background: '#f6f8fa', padding: 16, borderRadius: 8, fontSize: 13 }}>
            <p style={{ margin: '0 0 8px', fontWeight: 'bold', color: '#666' }}>测试账号：</p>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr style={{ color: '#999' }}>
                  <th style={{ textAlign: 'left', fontWeight: 'normal', padding: '4px 8px' }}>用户名</th>
                  <th style={{ textAlign: 'left', fontWeight: 'normal', padding: '4px 8px' }}>密码</th>
                  <th style={{ textAlign: 'left', fontWeight: 'normal', padding: '4px 8px' }}>角色</th>
                </tr>
              </thead>
              <tbody>
                <tr><td style={{ padding: '4px 8px' }}>admin</td><td style={{ padding: '4px 8px' }}>admin123</td><td style={{ padding: '4px 8px' }}>超级管理员</td></tr>
                <tr><td style={{ padding: '4px 8px' }}>zhangmy</td><td style={{ padding: '4px 8px' }}>123456</td><td style={{ padding: '4px 8px' }}>部门管理员</td></tr>
                <tr><td style={{ padding: '4px 8px' }}>lixf</td><td style={{ padding: '4px 8px' }}>123456</td><td style={{ padding: '4px 8px' }}>普通用户</td></tr>
              </tbody>
            </table>
          </div>
        </Card>
      </div>
    </Layout>
  );
};

export default Login;
