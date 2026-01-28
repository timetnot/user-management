import { useState } from 'react'
import Table from './components/Table'
import Pagination from './components/Pagination'
import SearchBar from './components/SearchBar'
import Footer from './components/Footer'
import { mockUsers } from './data/mockData'
import './App.css'

function App() {
  const [currentPage, setCurrentPage] = useState(1);
  const [sortConfig, setSortConfig] = useState({ key: null, direction: 'asc' });
  const [tableData, setTableData] = useState(mockUsers);

  const handleSort = (key) => {
    let direction = 'asc';
    if (sortConfig.key === key && sortConfig.direction === 'asc') {
      direction = 'desc';
    }
    
    setSortConfig({ key, direction });
    
    const sortedData = [...mockUsers].sort((a, b) => {
      if (a[key] < b[key]) {
        return direction === 'asc' ? -1 : 1;
      }
      if (a[key] > b[key]) {
        return direction === 'asc' ? 1 : -1;
      }
      return 0;
    });
    
    setTableData(sortedData);
  };

  const handlePageChange = (page) => {
    setCurrentPage(page);
  };

  return (
    <div className="min-h-screen bg-black">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <h1 className="text-3xl font-normal text-white mb-8">Пользователи</h1>
        
        <SearchBar />
        
        <div className="bg-gray-900 rounded-lg p-6 mb-6">
          <Table 
            data={tableData} 
            onSort={handleSort}
            sortConfig={sortConfig}
          />
        </div>
        
        <Pagination 
          currentPage={currentPage}
          totalPages={1500}
          onPageChange={handlePageChange}
        />
        
        <Footer />
      </div>
    </div>
  )
}

export default App
