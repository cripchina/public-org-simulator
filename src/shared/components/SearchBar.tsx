import React from 'react';
import { Input, Select, Space } from 'antd';
import type { PaginationParams } from '../types/common';

const { Search } = Input;

interface SearchBarProps {
  onSearch: (params: PaginationParams) => void;
  placeholder?: string;
  filters?: {
    name: string;
    label: string;
    options: { label: string; value: string }[];
  }[];
}

export const SearchBar: React.FC<SearchBarProps> = ({ onSearch, placeholder = '请输入关键词', filters }) => {
  const [keyword, setKeyword] = React.useState('');
  const [filterValues, setFilterValues] = React.useState<Record<string, string>>({});

  const handleSearch = () => {
    onSearch({ keyword, page: 1, pageSize: 10, ...filterValues });
  };

  return (
    <Space wrap style={{ marginBottom: 16 }}>
      <Search
        placeholder={placeholder}
        value={keyword}
        onChange={e => setKeyword(e.target.value)}
        onSearch={handleSearch}
        style={{ width: 240 }}
        allowClear
      />
      {filters?.map(f => (
        <Select
          key={f.name}
          placeholder={f.label}
          style={{ width: 140 }}
          value={filterValues[f.name] || undefined}
          onChange={val => {
            const newVals = { ...filterValues, [f.name]: val };
            setFilterValues(newVals);
            onSearch({ keyword, page: 1, pageSize: 10, ...newVals });
          }}
          options={[{ label: `全部${f.label}`, value: '' }, ...f.options]}
          allowClear
        />
      ))}
    </Space>
  );
};
