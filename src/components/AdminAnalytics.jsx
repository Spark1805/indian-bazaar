import { useState, useEffect } from 'react';
import { 
  TrendingUp, 
  Users, 
  ShoppingCart, 
  DollarSign, 
  Package, 
  Eye,
  BarChart3,
  PieChart,
  Calendar
} from 'lucide-react';

const AdminAnalytics = () => {
  const [analytics, setAnalytics] = useState({
    totalRevenue: 0,
    totalOrders: 0,
    totalCustomers: 0,
    totalProducts: 0,
    conversionRate: 0,
    averageOrderValue: 0,
    topProducts: [],
    revenueChart: [],
    categoryDistribution: [],
    recentActivity: []
  });

  const [timeRange, setTimeRange] = useState('7d');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAnalytics();
  }, [timeRange]);

  const fetchAnalytics = async () => {
    setLoading(true);
    
    // Simulate API call - replace with actual API
    setTimeout(() => {
      const mockData = {
        totalRevenue: 1250000,
        totalOrders: 3456,
        totalCustomers: 1234,
        totalProducts: 156,
        conversionRate: 3.2,
        averageOrderValue: 2850,
        topProducts: [
          { name: 'iPhone 15 Pro Max', sales: 145, revenue: 14499855 },
          { name: 'MacBook Pro 16"', sales: 89, revenue: 18689911 },
          { name: 'Samsung Galaxy S24 Ultra', sales: 123, revenue: 13529877 },
          { name: 'AirPods Pro 2nd Gen', sales: 234, revenue: 4911766 },
          { name: 'iPad Pro 12.9"', sales: 67, revenue: 6230933 }
        ],
        revenueChart: [
          { date: '2024-01-01', revenue: 45000 },
          { date: '2024-01-02', revenue: 52000 },
          { date: '2024-01-03', revenue: 48000 },
          { date: '2024-01-04', revenue: 61000 },
          { date: '2024-01-05', revenue: 55000 },
          { date: '2024-01-06', revenue: 67000 },
          { date: '2024-01-07', revenue: 72000 }
        ],
        categoryDistribution: [
          { category: 'Electronics', percentage: 65, value: 812500 },
          { category: 'Books', percentage: 15, value: 187500 },
          { category: 'Home & Garden', percentage: 12, value: 150000 },
          { category: 'Stationery', percentage: 5, value: 62500 },
          { category: 'Groceries', percentage: 3, value: 37500 }
        ],
        recentActivity: [
          { type: 'order', message: 'New order #12345 placed', time: '2 minutes ago' },
          { type: 'user', message: 'New user registered: john@example.com', time: '5 minutes ago' },
          { type: 'product', message: 'iPhone 15 Pro Max stock updated', time: '10 minutes ago' },
          { type: 'order', message: 'Order #12344 shipped', time: '15 minutes ago' },
          { type: 'review', message: 'New review for MacBook Pro 16"', time: '20 minutes ago' }
        ]
      };
      
      setAnalytics(mockData);
      setLoading(false);
    }, 1000);
  };

  const StatCard = ({ title, value, icon: Icon, change, color = 'text-gray-600' }) => (
    <div className="bg-white rounded-lg shadow-md p-6">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-gray-600">{title}</p>
          <p className="text-2xl font-bold text-gray-900">{value}</p>
          {change && (
            <p className={`text-sm ${change > 0 ? 'text-green-600' : 'text-red-600'} flex items-center mt-1`}>
              <TrendingUp className="h-4 w-4 mr-1" />
              {change > 0 ? '+' : ''}{change}%
            </p>
          )}
        </div>
        <div className={`p-3 rounded-full bg-gray-100 ${color}`}>
          <Icon className="h-6 w-6" />
        </div>
      </div>
    </div>
  );

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-orange-600"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-gray-900">Analytics Dashboard</h2>
        <div className="flex items-center space-x-3">
          <select
            value={timeRange}
            onChange={(e) => setTimeRange(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
          >
            <option value="7d">Last 7 days</option>
            <option value="30d">Last 30 days</option>
            <option value="90d">Last 90 days</option>
            <option value="1y">Last year</option>
          </select>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Total Revenue"
          value={`₹${analytics.totalRevenue.toLocaleString()}`}
          icon={DollarSign}
          change={12.5}
          color="text-green-600"
        />
        <StatCard
          title="Total Orders"
          value={analytics.totalOrders.toLocaleString()}
          icon={ShoppingCart}
          change={8.2}
          color="text-blue-600"
        />
        <StatCard
          title="Total Customers"
          value={analytics.totalCustomers.toLocaleString()}
          icon={Users}
          change={15.3}
          color="text-purple-600"
        />
        <StatCard
          title="Total Products"
          value={analytics.totalProducts}
          icon={Package}
          change={5.1}
          color="text-orange-600"
        />
      </div>

      {/* Secondary Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <StatCard
          title="Conversion Rate"
          value={`${analytics.conversionRate}%`}
          icon={TrendingUp}
          change={0.8}
          color="text-green-600"
        />
        <StatCard
          title="Average Order Value"
          value={`₹${analytics.averageOrderValue.toLocaleString()}`}
          icon={BarChart3}
          change={-2.1}
          color="text-red-600"
        />
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Revenue Chart */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">Revenue Trend</h3>
            <BarChart3 className="h-5 w-5 text-gray-500" />
          </div>
          <div className="h-64 flex items-end justify-between space-x-2">
            {analytics.revenueChart.map((data, index) => (
              <div key={index} className="flex flex-col items-center flex-1">
                <div
                  className="bg-orange-500 rounded-t w-full transition-all duration-300 hover:bg-orange-600"
                  style={{
                    height: `${(data.revenue / Math.max(...analytics.revenueChart.map(d => d.revenue))) * 200}px`
                  }}
                ></div>
                <span className="text-xs text-gray-500 mt-2">
                  {new Date(data.date).getDate()}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Category Distribution */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">Sales by Category</h3>
            <PieChart className="h-5 w-5 text-gray-500" />
          </div>
          <div className="space-y-3">
            {analytics.categoryDistribution.map((category, index) => (
              <div key={index} className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div
                    className="w-4 h-4 rounded-full"
                    style={{
                      backgroundColor: [
                        '#f97316', '#3b82f6', '#10b981', '#8b5cf6', '#f59e0b'
                      ][index]
                    }}
                  ></div>
                  <span className="text-sm text-gray-700">{category.category}</span>
                </div>
                <div className="text-right">
                  <span className="text-sm font-medium text-gray-900">
                    {category.percentage}%
                  </span>
                  <p className="text-xs text-gray-500">
                    ₹{category.value.toLocaleString()}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Top Products and Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Top Products */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Top Products</h3>
          <div className="space-y-4">
            {analytics.topProducts.map((product, index) => (
              <div key={index} className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <span className="text-sm font-medium text-gray-500 w-6">
                    #{index + 1}
                  </span>
                  <div>
                    <p className="text-sm font-medium text-gray-900">{product.name}</p>
                    <p className="text-xs text-gray-500">{product.sales} sales</p>
                  </div>
                </div>
                <span className="text-sm font-medium text-green-600">
                  ₹{product.revenue.toLocaleString()}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Activity */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Activity</h3>
          <div className="space-y-4">
            {analytics.recentActivity.map((activity, index) => (
              <div key={index} className="flex items-start space-x-3">
                <div className={`p-2 rounded-full ${
                  activity.type === 'order' ? 'bg-blue-100 text-blue-600' :
                  activity.type === 'user' ? 'bg-green-100 text-green-600' :
                  activity.type === 'product' ? 'bg-orange-100 text-orange-600' :
                  'bg-purple-100 text-purple-600'
                }`}>
                  {activity.type === 'order' && <ShoppingCart className="h-4 w-4" />}
                  {activity.type === 'user' && <Users className="h-4 w-4" />}
                  {activity.type === 'product' && <Package className="h-4 w-4" />}
                  {activity.type === 'review' && <Eye className="h-4 w-4" />}
                </div>
                <div className="flex-1">
                  <p className="text-sm text-gray-900">{activity.message}</p>
                  <p className="text-xs text-gray-500">{activity.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminAnalytics;