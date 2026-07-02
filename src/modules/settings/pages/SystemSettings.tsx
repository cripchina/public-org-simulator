import React, { useState } from 'react';
import { Card, Table, Tag, Button, Modal, Form, Input, Select, Tabs, message, Popconfirm } from 'antd';
import { UserOutlined, TeamOutlined } from '@ant-design/icons';
import { PageHeader } from '../../../shared/components/PageHeader';
import {
  dbGetUsers, dbAddUser, dbUpdateUser, dbDeleteUser,
  dbGetRoles, dbAddRole, dbUpdateRole, dbDeleteRole,
} from '../../../shared/utils/storage';
import type { DbUser, DbRole } from '../../../shared/utils/storage'

const allPermissionOptions = [
  { label: '全部权限', value: '*' },
  { label: '招聘管理', value: 'recruitment.*' },
  { label: '员工管理-查看', value: 'employee.read' },
  { label: '员工管理-编辑', value: 'employee.write' },
  { label: '考勤管理-查看', value: 'attendance.read' },
  { label: '考勤管理-编辑', value: 'attendance.write' },
  { label: '薪资管理-查看', value: 'salary.read' },
  { label: '薪资管理-编辑', value: 'salary.write' },
  { label: '绩效考核-查看', value: 'performance.read' },
  { label: '绩效考核-编辑', value: 'performance.write' },
];

const SystemSettings: React.FC = () => {
  const [activeTab, setActiveTab] = useState('users');
  const [users, setUsers] = useState<DbUser[]>(dbGetUsers());
  const [roles, setRoles] = useState<DbRole[]>(dbGetRoles());
  const [userModalVisible, setUserModalVisible] = useState(false);
  const [roleModalVisible, setRoleModalVisible] = useState(false);
  const [editingUser, setEditingUser] = useState<DbUser | null>(null);
  const [editingRole, setEditingRole] = useState<DbRole | null>(null);
  const [userForm] = Form.useForm();
  const [roleForm] = Form.useForm();

  // 刷新数据
  const refresh = () => { setUsers(dbGetUsers()); setRoles(dbGetRoles()); };

  // 用户操作
  const openUserModal = (user?: DbUser) => {
    setEditingUser(user || null);
    userForm.setFieldsValue(user ? {
      username: user.username,
      name: user.name,
      role: user.role,
      department: user.department,
      status: user.status,
    } : { status: 'active' });
    setUserModalVisible(true);
  };

  const handleUserSave = async () => {
    const values = await userForm.validateFields();
    const roleObj = roles.find(r => r.id === values.role);
    const userData = {
      ...values,
      roleName: roleObj?.name || '',
      password: editingUser?.password || '123456',
    };
    if (editingUser) {
      dbUpdateUser(editingUser.id, userData);
      message.success('用户已更新');
    } else {
      dbAddUser(userData);
      message.success('用户已添加');
    }
    setUserModalVisible(false);
    refresh();
  };

  const handleUserDelete = (id: string) => {
    if (id === '1') { message.warning('系统管理员不能删除'); return; }
    dbDeleteUser(id);
    message.success('用户已删除');
    refresh();
  };

  const toggleUserStatus = (id: string, current: string) => {
    dbUpdateUser(id, { status: current === 'active' ? 'disabled' : 'active' });
    refresh();
  };

  // 角色操作
  const openRoleModal = (role?: DbRole) => {
    setEditingRole(role || null);
    roleForm.setFieldsValue(role ? {
      name: role.name,
      description: role.description,
      permissions: role.permissions,
    } : {});
    setRoleModalVisible(true);
  };

  const handleRoleSave = async () => {
    const values = await roleForm.validateFields();
    if (editingRole) {
      dbUpdateRole(editingRole.id, values);
      message.success('角色已更新');
    } else {
      dbAddRole(values);
      message.success('角色已添加');
    }
    setRoleModalVisible(false);
    refresh();
  };

  const handleRoleDelete = (id: string) => {
    if (id === '1') { message.warning('超级管理员不能删除'); return; }
    dbDeleteRole(id);
    message.success('角色已删除');
    refresh();
  };

  const userColumns = [
    { title: '用户名', dataIndex: 'username', width: 120 },
    { title: '姓名', dataIndex: 'name', width: 100 },
    {
      title: '角色', dataIndex: 'role', width: 120,
      render: (v: string) => {
        const role = roles.find(r => r.id === v);
        return <Tag color={v === '1' ? 'red' : v === '2' ? 'blue' : 'default'}>{role?.name || v}</Tag>;
      },
    },
    { title: '部门', dataIndex: 'department', width: 120 },
    {
      title: '状态', dataIndex: 'status', width: 80,
      render: (v: string, r: DbUser) => (
        <Tag color={v === 'active' ? 'green' : 'red'} style={{ cursor: 'pointer' }}
          onClick={() => toggleUserStatus(r.id, v)}>
          {v === 'active' ? '启用' : '禁用'}
        </Tag>
      ),
    },
    { title: '创建时间', dataIndex: 'createdAt', width: 120 },
    {
      title: '操作', key: 'actions', width: 150,
      render: (_: any, user: DbUser) => (
        <>
          <Button type="link" size="small" onClick={() => openUserModal(user)}>编辑</Button>
          <Popconfirm title="确定删除此用户？" onConfirm={() => handleUserDelete(user.id)} okText="确定" cancelText="取消">
            <Button type="link" size="small" danger disabled={user.id === '1'}>删除</Button>
          </Popconfirm>
        </>
      ),
    },
  ];

  const roleColumns = [
    { title: '角色名称', dataIndex: 'name', width: 150 },
    { title: '描述', dataIndex: 'description' },
    {
      title: '权限', dataIndex: 'permissions', render: (v: string[]) => (
        <div>
          {v.map(p => <Tag key={p} color={p === '*' ? 'red' : 'blue'}>{allPermissionOptions.find(o => o.value === p)?.label || p}</Tag>)}
        </div>
      ),
    },
    {
      title: '操作', key: 'actions', width: 120,
      render: (_: any, role: DbRole) => (
        <>
          <Button type="link" size="small" onClick={() => openRoleModal(role)}>编辑</Button>
          <Popconfirm title="确定删除此角色？" onConfirm={() => handleRoleDelete(role.id)} okText="确定" cancelText="取消">
            <Button type="link" size="small" danger disabled={role.id === '1'}>删除</Button>
          </Popconfirm>
        </>
      ),
    },
  ];

  return (
    <>
      <PageHeader title="系统设置" subtitle="用户、角色与权限管理" />

      <Tabs activeKey={activeTab} onChange={setActiveTab}
        items={[
          {
            key: 'users',
            label: <span><UserOutlined /> 用户管理 ({users.length})</span>,
            children: (
              <>
                <Card style={{ marginBottom: 16 }}>
                  <Button type="primary" onClick={() => openUserModal()}>新增用户</Button>
                </Card>
                <Table rowKey="id" columns={userColumns} dataSource={users} pagination={false} />
              </>
            ),
          },
          {
            key: 'roles',
            label: <span><TeamOutlined /> 角色管理 ({roles.length})</span>,
            children: (
              <>
                <Card style={{ marginBottom: 16 }}>
                  <Button type="primary" onClick={() => openRoleModal()}>新增角色</Button>
                </Card>
                <Table rowKey="id" columns={roleColumns} dataSource={roles} pagination={false} />
              </>
            ),
          },
        ]}
      />

      {/* 用户编辑弹窗 */}
      <Modal open={userModalVisible} title={editingUser ? '编辑用户' : '新增用户'}
        onOk={handleUserSave} onCancel={() => setUserModalVisible(false)} width={500}>
        <Form form={userForm} layout="vertical">
          <Form.Item label="用户名" name="username" rules={[{ required: true, message: '请输入用户名' }]}>
            <Input placeholder="登录用户名" disabled={!!editingUser} />
          </Form.Item>
          <Form.Item label="姓名" name="name" rules={[{ required: true, message: '请输入姓名' }]}>
            <Input />
          </Form.Item>
          <Form.Item label="密码" name="password">
            <Input.Password placeholder={editingUser ? '留空则不修改' : '默认123456'} />
          </Form.Item>
          <Form.Item label="角色" name="role" rules={[{ required: true, message: '请选择角色' }]}>
            <Select options={roles.map(r => ({ label: `${r.name} - ${r.description}`, value: r.id }))} />
          </Form.Item>
          <Form.Item label="部门" name="department" rules={[{ required: true }]}>
            <Select>
              <Select.Option value="办公室">办公室</Select.Option>
              <Select.Option value="人事处">人事处</Select.Option>
              <Select.Option value="财务处">财务处</Select.Option>
              <Select.Option value="政策法规处">政策法规处</Select.Option>
              <Select.Option value="信息中心">信息中心</Select.Option>
              <Select.Option value="宣传处">宣传处</Select.Option>
            </Select>
          </Form.Item>
          <Form.Item label="状态" name="status">
            <Select>
              <Select.Option value="active">启用</Select.Option>
              <Select.Option value="disabled">禁用</Select.Option>
            </Select>
          </Form.Item>
        </Form>
      </Modal>

      {/* 角色编辑弹窗 */}
      <Modal open={roleModalVisible} title={editingRole ? '编辑角色' : '新增角色'}
        onOk={handleRoleSave} onCancel={() => setRoleModalVisible(false)} width={500}>
        <Form form={roleForm} layout="vertical">
          <Form.Item label="角色名称" name="name" rules={[{ required: true }]}>
            <Input />
          </Form.Item>
          <Form.Item label="描述" name="description">
            <Input.TextArea rows={2} />
          </Form.Item>
          <Form.Item label="权限" name="permissions" rules={[{ required: true, message: '请至少选择一项权限' }]}>
            <Select mode="multiple" options={allPermissionOptions} placeholder="选择该角色拥有的权限" />
          </Form.Item>
        </Form>
      </Modal>
    </>
  );
};

export default SystemSettings;
