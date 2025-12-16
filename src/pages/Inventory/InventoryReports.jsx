import { Link } from 'react-router-dom';
import { ArrowLeft, Download, FileText, TrendingUp, AlertCircle } from 'lucide-react';
import { useInventoryStore } from '../../store/store';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import Card from '../../components/UI/Card';
import Button from '../../components/UI/Button';
import jsPDF from 'jspdf';
import toast from 'react-hot-toast';

const InventoryReports = () => {
  const { items, getLowStockItems } = useInventoryStore();

  // Calculate analytics
  const totalValue = items.reduce((sum, item) => sum + item.quantity * item.cost, 0);
  const potentialRevenue = items.reduce((sum, item) => sum + item.quantity * item.price, 0);
  const potentialProfit = potentialRevenue - totalValue;
  const lowStockItems = getLowStockItems();

  // Top items by value
  const topItemsByValue = [...items]
    .sort((a, b) => (b.quantity * b.price) - (a.quantity * a.price))
    .slice(0, 5);

  // Category distribution
  const categoryData = items.reduce((acc, item) => {
    const category = item.category || 'Uncategorized';
    if (!acc[category]) {
      acc[category] = { name: category, value: 0, count: 0 };
    }
    acc[category].value += item.quantity * item.price;
    acc[category].count += item.quantity;
    return acc;
  }, {});

  const categoryChartData = Object.values(categoryData);

  const COLORS = ['#0ea5e9', '#f59e0b', '#10b981', '#ef4444', '#8b5cf6', '#ec4899'];

  // Export to PDF
  const exportToPDF = () => {
    const doc = new jsPDF();
    
    doc.setFontSize(20);
    doc.text('Inventory Report', 20, 20);
    
    doc.setFontSize(12);
    doc.text(`Generated on: ${new Date().toLocaleDateString()}`, 20, 30);
    
    doc.setFontSize(14);
    doc.text('Summary', 20, 45);
    doc.setFontSize(11);
    doc.text(`Total Items: ${items.length}`, 20, 55);
    doc.text(`Total Inventory Value: ₹${totalValue.toLocaleString()}`, 20, 65);
    doc.text(`Potential Revenue: ₹${potentialRevenue.toLocaleString()}`, 20, 75);
    doc.text(`Low Stock Items: ${lowStockItems.length}`, 20, 85);
    
    doc.save('inventory-report.pdf');
    toast.success('PDF report downloaded!');
  };

  // Export to CSV
  const exportToCSV = () => {
    const headers = ['Name', 'SKU', 'Category', 'Quantity', 'Cost Price', 'Sale Price', 'Total Value'];
    const rows = items.map(item => [
      item.name,
      item.sku || '-',
      item.category || '-',
      item.quantity,
      item.cost,
      item.price,
      item.quantity * item.price
    ]);

    const csvContent = [
      headers.join(','),
      ...rows.map(row => row.join(','))
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'inventory-report.csv';
    a.click();
    
    toast.success('CSV report downloaded!');
  };

  return (
    <div className="space-y-6 fade-in">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Link to="/inventory">
            <Button variant="outline" icon={ArrowLeft}>
              Back
            </Button>
          </Link>
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Inventory Reports</h1>
            <p className="text-gray-600 mt-1">Detailed analytics and insights</p>
          </div>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" icon={Download} onClick={exportToCSV}>
            Export CSV
          </Button>
          <Button variant="outline" icon={FileText} onClick={exportToPDF}>
            Export PDF
          </Button>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <div className="text-center">
            <p className="text-gray-600 text-sm mb-2">Total Value</p>
            <p className="text-3xl font-bold text-gray-900">₹{totalValue.toLocaleString()}</p>
            <p className="text-xs text-gray-500 mt-1">At cost price</p>
          </div>
        </Card>
        <Card>
          <div className="text-center">
            <p className="text-gray-600 text-sm mb-2">Potential Revenue</p>
            <p className="text-3xl font-bold text-primary-600">₹{potentialRevenue.toLocaleString()}</p>
            <p className="text-xs text-gray-500 mt-1">At sale price</p>
          </div>
        </Card>
        <Card>
          <div className="text-center">
            <p className="text-gray-600 text-sm mb-2">Potential Profit</p>
            <p className="text-3xl font-bold text-green-600">₹{potentialProfit.toLocaleString()}</p>
            <p className="text-xs text-gray-500 mt-1">{((potentialProfit / totalValue) * 100).toFixed(1)}% margin</p>
          </div>
        </Card>
        <Card>
          <div className="text-center">
            <p className="text-gray-600 text-sm mb-2">Low Stock Items</p>
            <p className="text-3xl font-bold text-red-600">{lowStockItems.length}</p>
            <p className="text-xs text-gray-500 mt-1">Need attention</p>
          </div>
        </Card>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Top Items */}
        <Card title="Top 5 Items by Value" icon={TrendingUp}>
          {topItemsByValue.length > 0 ? (
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={topItemsByValue}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" angle={-45} textAnchor="end" height={100} />
                <YAxis />
                <Tooltip formatter={(value) => `₹${value.toLocaleString()}`} />
                <Bar dataKey={(item) => item.quantity * item.price} fill="#0ea5e9" name="Value" />
              </BarChart>
            </ResponsiveContainer>
          ) : (
            <p className="text-center py-12 text-gray-600">No data available</p>
          )}
        </Card>

        {/* Category Distribution */}
        <Card title="Category Distribution">
          {categoryChartData.length > 0 ? (
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={categoryChartData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={(entry) => entry.name}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {categoryChartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip formatter={(value) => `₹${value.toLocaleString()}`} />
              </PieChart>
            </ResponsiveContainer>
          ) : (
            <p className="text-center py-12 text-gray-600">No data available</p>
          )}
        </Card>
      </div>

      {/* Low Stock Alert */}
      {lowStockItems.length > 0 && (
        <Card title="Items Needing Restock" icon={AlertCircle} className="bg-red-50 border-red-200">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-red-200">
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Product</th>
                  <th className="text-center py-3 px-4 font-semibold text-gray-700">Current Stock</th>
                  <th className="text-center py-3 px-4 font-semibold text-gray-700">Reorder Level</th>
                  <th className="text-right py-3 px-4 font-semibold text-gray-700">Suggested Order</th>
                </tr>
              </thead>
              <tbody>
                {lowStockItems.map((item) => (
                  <tr key={item.id} className="border-b border-red-100">
                    <td className="py-3 px-4 font-medium">{item.name}</td>
                    <td className="py-3 px-4 text-center text-red-600 font-bold">{item.quantity}</td>
                    <td className="py-3 px-4 text-center">{item.reorderLevel || 10}</td>
                    <td className="py-3 px-4 text-right font-semibold">
                      {Math.max(50, (item.reorderLevel || 10) * 2)} units
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      )}
    </div>
  );
};

export default InventoryReports;

