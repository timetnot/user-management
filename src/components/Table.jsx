import React, { useState } from 'react';
import { ChevronUp, ChevronDown } from 'lucide-react';

const Table = ({ data, onSort, sortConfig }) => {
  const columns = [
    { key: 'id', label: 'ID', sortable: true },
    { key: 'role', label: 'Роль', sortable: true },
    { key: 'name', label: 'Имя', sortable: true },
    { key: 'login', label: 'Логин', sortable: true },
    { key: 'position', label: 'Должность', sortable: true },
    { key: 'contacts', label: 'Контакты', sortable: false },
    { key: 'email', label: 'Почта', sortable: true },
    { key: 'phone', label: 'Телефон', sortable: true },
    { key: 'city', label: 'Город', sortable: true }
  ];

  const handleSort = (columnKey) => {
    if (columns.find(col => col.key === columnKey)?.sortable) {
      onSort(columnKey);
    }
  };

  const getSortIcon = (columnKey) => {
    if (sortConfig.key === columnKey) {
      return sortConfig.direction === 'asc' ? 
        <ChevronUp className="w-4 h-4 text-orange-500" /> : 
        <ChevronDown className="w-4 h-4 text-orange-500" />;
    }
    return null;
  };

  return (
    <div className="overflow-x-auto">
      <table className="w-full">
        <thead>
          <tr className="border-b border-gray-700">
            {columns.map((column) => (
              <th
                key={column.key}
                className={`px-4 py-4 text-left font-medium text-white text-sm ${
                  column.sortable ? 'cursor-pointer hover:text-orange-500' : ''
                }`}
                onClick={() => handleSort(column.key)}
              >
                <div className="flex items-center gap-2">
                  {column.label}
                  {getSortIcon(column.key)}
                </div>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.map((user, index) => (
            <tr key={user.id} className="border-b border-gray-800 hover:bg-gray-800">
              <td className="px-4 py-4 text-gray-400 text-sm">{user.id}</td>
              <td className="px-4 py-4">
                <span className="px-3 py-1 text-xs bg-blue-900/50 text-blue-400 rounded">
                  {user.role}
                </span>
              </td>
              <td className="px-4 py-4 text-white text-sm">{user.name}</td>
              <td className="px-4 py-4 text-gray-400 text-sm">{user.login}</td>
              <td className="px-4 py-4 text-gray-400 text-sm">{user.position}</td>
              <td className="px-4 py-4 text-gray-400 text-sm">{user.contacts}</td>
              <td className="px-4 py-4 text-gray-400 text-sm">{user.email}</td>
              <td className="px-4 py-4 text-gray-400 text-sm">{user.phone}</td>
              <td className="px-4 py-4 text-gray-400 text-sm">{user.city}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Table;
