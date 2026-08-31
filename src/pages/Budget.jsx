import { useState } from 'react';
import { 
  ResponsiveContainer, 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  Legend, 
  PieChart, 
  Pie, 
  Cell 
} from 'recharts';
import { budgetData, mockIssues } from '../data/mockData';
import { 
  IndianRupee, 
  PieChart as PieIcon, 
  Search, 
  AlertCircle
} from 'lucide-react';

const Budget = () => {
  const [issues] = useState(mockIssues);
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All');

  // Overall statistics
  const totalAllocated = budgetData.totalAllocated;
  const totalSpent = budgetData.totalSpent;
  const totalRemaining = totalAllocated - totalSpent;
  const spendingPercentage = Math.round((totalSpent / totalAllocated) * 100);

  // Recharts Department Data
  const chartData = budgetData.departments.map(dept => ({
    name: dept.name.split(' & ')[0], // shorten name for display
    Allocated: dept.allocated,
    Spent: dept.spent
  }));

  // Pie chart data
  const pieData = budgetData.departments.map(dept => ({
    name: dept.name,
    value: dept.allocated,
    color: dept.color
  }));

  // Itemized project expenses
  // Map issues to show their budgets
  const projectExpenses = issues.map(issue => {
    const remaining = issue.budgetAllocated - issue.budgetSpent;
    const progress = issue.budgetAllocated > 0 
      ? Math.round((issue.budgetSpent / issue.budgetAllocated) * 100) 
      : 0;
    
    return {
      id: issue.id,
      title: issue.title,
      category: issue.category,
      status: issue.status,
      allocated: issue.budgetAllocated,
      spent: issue.budgetSpent,
      remaining: remaining,
      progress: progress
    };
  });

  // Filter project expenses
  const filteredProjects = projectExpenses.filter(proj => {
    const matchesSearch = proj.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          proj.id.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = categoryFilter === 'All' || proj.category === categoryFilter;
    return matchesSearch && matchesCategory;
  });

  const formatCurrency = (value) => {
    return `₹${value.toLocaleString('en-IN')}`;
  };

  return (
    <div className="animate-fade-in" style={{ paddingBottom: '2rem' }}>
      {/* Header */}
      <div className="mb-6">
        <h1 id="budget-title" style={{ fontSize: '1.75rem', fontWeight: 700, margin: 0 }}>Budget Transparency Portal</h1>
        <p className="text-gray-500" style={{ fontSize: '0.875rem', marginTop: '0.25rem' }}>Real-time auditing of municipal funds allocation and civic issue resolutions</p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-4 gap-4 mb-6">
        <div className="card p-5">
          <div className="flex justify-between items-start mb-2">
            <span className="text-sm text-gray-500 font-semibold">Total Budget Allocated</span>
            <div className="p-2 rounded-lg text-primary-600" style={{ backgroundColor: 'var(--primary-50)' }}>
              <IndianRupee size={20} />
            </div>
          </div>
          <div className="text-2xl font-bold text-gray-900">{formatCurrency(totalAllocated)}</div>
          <div className="text-xs text-gray-400 mt-1">Current Fiscal Year</div>
        </div>

        <div className="card p-5">
          <div className="flex justify-between items-start mb-2">
            <span className="text-sm text-gray-500 font-semibold">Total Funds Disbursed</span>
            <div className="p-2 rounded-lg text-green-600" style={{ backgroundColor: 'var(--success-50)' }}>
              <IndianRupee size={20} />
            </div>
          </div>
          <div className="text-2xl font-bold text-green-600">{formatCurrency(totalSpent)}</div>
          <div className="text-xs text-gray-400 mt-1">Approved & spent expenses</div>
        </div>

        <div className="card p-5">
          <div className="flex justify-between items-start mb-2">
            <span className="text-sm text-gray-500 font-semibold">Remaining Funds</span>
            <div className="p-2 rounded-lg text-indigo-600" style={{ backgroundColor: 'var(--primary-50)' }}>
              <IndianRupee size={20} />
            </div>
          </div>
          <div className="text-2xl font-bold text-primary-700">{formatCurrency(totalRemaining)}</div>
          <div className="text-xs text-gray-400 mt-1">Available for new dispatches</div>
        </div>

        <div className="card p-5">
          <div className="flex justify-between items-start mb-2">
            <span className="text-sm text-gray-500 font-semibold">Budget Utilization</span>
            <div className="p-2 rounded-lg text-yellow-600" style={{ backgroundColor: 'var(--warning-50)' }}>
              <PieIcon size={20} />
            </div>
          </div>
          <div className="text-2xl font-bold text-gray-900">{spendingPercentage}%</div>
          <div style={{ width: '100%', height: '6px', backgroundColor: 'var(--gray-200)', borderRadius: '3px', overflow: 'hidden', marginTop: '0.5rem' }}>
            <div style={{ width: `${spendingPercentage}%`, height: '100%', backgroundColor: 'var(--primary-500)', borderRadius: '3px' }}></div>
          </div>
        </div>
      </div>

      {/* Recharts Grid */}
      <div className="grid grid-cols-2 gap-6 mb-6">
        {/* Department Spending Bar Chart */}
        <div className="card p-5 flex flex-col" style={{ minHeight: '380px' }}>
          <h3 className="text-base font-bold mb-4">Departmental Budget Allocation vs Spent</h3>
          <div style={{ flex: 1, minHeight: '280px' }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={chartData}
                margin={{ top: 10, right: 10, left: 10, bottom: 5 }}
              >
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f3f4f6" />
                <XAxis dataKey="name" tick={{ fill: '#6b7280', fontSize: 12 }} axisLine={false} tickLine={false} />
                <YAxis 
                  tickFormatter={(val) => `₹${(val / 100000).toFixed(1)}L`} 
                  tick={{ fill: '#6b7280', fontSize: 12 }} 
                  axisLine={false} 
                  tickLine={false}
                />
                <Tooltip 
                  formatter={(value) => [formatCurrency(value), '']}
                  contentStyle={{ backgroundColor: 'white', borderRadius: '8px', border: '1px solid #e5e7eb', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.05)' }}
                />
                <Legend iconType="circle" wrapperStyle={{ fontSize: 12, paddingTop: 10 }} />
                <Bar dataKey="Allocated" fill="#4f46e5" radius={[4, 4, 0, 0]} barSize={24} />
                <Bar dataKey="Spent" fill="#10b981" radius={[4, 4, 0, 0]} barSize={24} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Budget Distribution Pie Chart */}
        <div className="card p-5 flex flex-col" style={{ minHeight: '380px' }}>
          <h3 className="text-base font-bold mb-4">Allocation Distribution by Department</h3>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flex: 1 }}>
            <div style={{ width: '55%', height: '280px' }}>
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={pieData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={90}
                    paddingAngle={3}
                    dataKey="value"
                  >
                    {pieData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip formatter={(value) => formatCurrency(value)} />
                </PieChart>
              </ResponsiveContainer>
            </div>
            
            <div style={{ width: '45%', display: 'flex', flexDirection: 'column', gap: '0.75rem', paddingRight: '1rem' }}>
              {pieData.map((dept, index) => (
                <div key={index} style={{ display: 'flex', alignItems: 'start', gap: '0.5rem' }}>
                  <span style={{ width: '12px', height: '12px', borderRadius: '50%', backgroundColor: dept.color, marginTop: '4px', flexShrink: 0 }}></span>
                  <div style={{ display: 'flex', flexDirection: 'column' }}>
                    <span className="text-xs font-bold text-gray-800" style={{ lineHeight: '1.2' }}>{dept.name}</span>
                    <span className="text-xs text-gray-500 font-semibold mt-0.5">{formatCurrency(dept.value)}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Itemized Projects Expense Table */}
      <div className="card p-6">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-lg font-bold">Itemized Civic Issue Resolutions & Projects</h3>
          
          <div className="flex gap-3">
            <div style={{ position: 'relative' }}>
              <input 
                id="budget-search"
                type="text" 
                className="form-input text-xs" 
                placeholder="Search projects..." 
                style={{ paddingLeft: '2.5rem', width: '220px', paddingTop: '0.5rem', paddingBottom: '0.5rem' }}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              <Search size={14} className="text-gray-400" style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)' }} />
            </div>

            <div>
              <select 
                id="budget-category-filter"
                className="form-input text-xs" 
                style={{ padding: '0.5rem 2rem 0.5rem 0.75rem' }}
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value)}
              >
                <option value="All">All Categories</option>
                <option value="Roads">Roads</option>
                <option value="Water">Water</option>
                <option value="Sanitation">Sanitation</option>
                <option value="Electricity">Electricity</option>
              </select>
            </div>
          </div>
        </div>

        {/* Table container */}
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.875rem' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid var(--gray-200)', color: 'var(--gray-500)' }}>
                <th style={{ padding: '0.75rem 1rem', fontWeight: '600' }}>ID</th>
                <th style={{ padding: '0.75rem 1rem', fontWeight: '600' }}>Project/Issue</th>
                <th style={{ padding: '0.75rem 1rem', fontWeight: '600' }}>Category</th>
                <th style={{ padding: '0.75rem 1rem', fontWeight: '600' }}>Status</th>
                <th style={{ padding: '0.75rem 1rem', fontWeight: '600', textAlign: 'right' }}>Allocated</th>
                <th style={{ padding: '0.75rem 1rem', fontWeight: '600', textAlign: 'right' }}>Spent</th>
                <th style={{ padding: '0.75rem 1rem', fontWeight: '600', textAlign: 'right' }}>Remaining</th>
                <th style={{ padding: '0.75rem 1rem', fontWeight: '600', width: '120px' }}>Usage</th>
              </tr>
            </thead>
            <tbody>
              {filteredProjects.length === 0 ? (
                <tr>
                  <td colSpan="8" style={{ padding: '2rem', textAlign: 'center', color: 'var(--gray-400)' }}>
                    No projects found matching the criteria.
                  </td>
                </tr>
              ) : (
                filteredProjects.map((proj, idx) => (
                  <tr key={proj.id} style={{ borderBottom: '1px solid var(--gray-100)', backgroundColor: idx % 2 === 0 ? 'transparent' : 'var(--gray-50)' }}>
                    <td style={{ padding: '1rem', fontWeight: 'bold', color: 'var(--gray-600)' }}>{proj.id}</td>
                    <td style={{ padding: '1rem' }}>
                      <div className="font-semibold text-gray-900">{proj.title}</div>
                    </td>
                    <td style={{ padding: '1rem' }}>
                      <span style={{ fontSize: '0.75rem', backgroundColor: 'var(--gray-100)', padding: '0.25rem 0.5rem', borderRadius: '4px', fontWeight: '500' }}>
                        {proj.category}
                      </span>
                    </td>
                    <td style={{ padding: '1rem' }}>
                      <span className={`badge`} style={{
                        fontSize: '0.75rem',
                        backgroundColor: proj.status === 'Completed' ? 'var(--success-50)' : (proj.status === 'In Progress' ? 'var(--warning-50)' : 'var(--danger-50)'),
                        color: proj.status === 'Completed' ? 'var(--success-600)' : (proj.status === 'In Progress' ? 'var(--warning-600)' : 'var(--danger-600)'),
                        border: 'none',
                        padding: '0.25rem 0.5rem'
                      }}>
                        {proj.status}
                      </span>
                    </td>
                    <td style={{ padding: '1rem', textAlign: 'right', fontWeight: '500' }}>{formatCurrency(proj.allocated)}</td>
                    <td style={{ padding: '1rem', textAlign: 'right', fontWeight: '500', color: 'var(--success-600)' }}>{formatCurrency(proj.spent)}</td>
                    <td style={{ padding: '1rem', textAlign: 'right', fontWeight: '500', color: proj.remaining < 0 ? 'var(--danger-600)' : 'var(--gray-700)' }}>
                      {formatCurrency(proj.remaining)}
                    </td>
                    <td style={{ padding: '1rem' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <div style={{ flex: 1, height: '6px', backgroundColor: 'var(--gray-200)', borderRadius: '3px', overflow: 'hidden' }}>
                          <div style={{ 
                            width: `${Math.min(proj.progress, 100)}%`, 
                            height: '100%', 
                            backgroundColor: proj.progress > 90 ? 'var(--danger-500)' : (proj.progress > 50 ? 'var(--warning-500)' : 'var(--primary-500)'),
                            borderRadius: '3px' 
                          }}></div>
                        </div>
                        <span className="text-xs font-semibold text-gray-500">{proj.progress}%</span>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Audit Notice */}
        <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center', padding: '1rem', backgroundColor: 'var(--primary-50)', borderRadius: 'var(--radius-md)', marginTop: '1.5rem', color: 'var(--primary-900)' }}>
          <AlertCircle size={20} className="text-primary-500" style={{ flexShrink: 0 }} />
          <p style={{ fontSize: '0.75rem', margin: 0, fontWeight: '500' }}>
            <strong>Public Audit Notice:</strong> All project cost estimates and spent budgets are generated from contractor service invoices verified by municipal response controllers. Discrepancies can be flagged by any community member via the Help portal.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Budget;
