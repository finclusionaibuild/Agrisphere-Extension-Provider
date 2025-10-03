import React from 'react';
import {
  Wallet as WalletIcon,
  DollarSign,
  TrendingUp,
  Calendar,
  Download,
  Upload,
  CreditCard,
  ArrowUpRight,
  ArrowDownLeft,
  CheckCircle,
  Clock,
  Eye,
  FileText
} from 'lucide-react';

const Wallet = () => {
  const walletBalance = {
    total: '�1,245,000',
    available: '�985,000',
    pending: '�260,000',
    currency: 'NGN'
  };

  const recentTransactions = [
    {
      id: 'TXN-001',
      type: 'credit',
      description: 'Payment for Quality Assessment - Kaduna Project',
      amount: '�85,000',
      status: 'completed',
      date: '2024-01-18',
      time: '10:30 AM'
    },
    {
      id: 'TXN-002',
      type: 'credit',
      description: 'Field Monitoring Fee - Lagos Rice Project',
      amount: '�65,000',
      status: 'completed',
      date: '2024-01-16',
      time: '2:15 PM'
    },
    {
      id: 'TXN-003',
      type: 'debit',
      description: 'Withdrawal to Bank Account',
      amount: '�150,000',
      status: 'pending',
      date: '2024-01-15',
      time: '9:00 AM'
    },
    {
      id: 'TXN-004',
      type: 'credit',
      description: 'FUP Oversight Payment - Multiple Projects',
      amount: '�120,000',
      status: 'completed',
      date: '2024-01-14',
      time: '3:45 PM'
    }
  ];

  const earningsBreakdown = [
    { category: 'Quality Assessments', amount: '�485,000', percentage: 42 },
    { category: 'Field Monitoring', amount: '�350,000', percentage: 30 },
    { category: 'FUP Oversight', amount: '�220,000', percentage: 19 },
    { category: 'Compliance Reports', amount: '�105,000', percentage: 9 }
  ];

  const upcomingPayments = [
    {
      project: 'Kaduna Maize Improvement',
      type: 'Monthly Assessment Fee',
      amount: '�95,000',
      dueDate: '2024-01-25',
      status: 'scheduled'
    },
    {
      project: 'Lagos Rice Quality Enhancement',
      type: 'Field Inspection Fee',
      amount: '�75,000',
      dueDate: '2024-01-28',
      status: 'scheduled'
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'bg-green-100 text-green-700';
      case 'pending':
        return 'bg-yellow-100 text-yellow-700';
      case 'scheduled':
        return 'bg-blue-100 text-blue-700';
      case 'failed':
        return 'bg-red-100 text-red-700';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-emerald-500 to-emerald-600 rounded-xl p-6 text-white">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold mb-2">Wallet & Earnings</h2>
            <p className="opacity-90">Manage your payments and track your earnings</p>
          </div>
          <WalletIcon className="w-12 h-12 opacity-80" />
        </div>
      </div>

      {/* Wallet Balance Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-xl p-6 shadow-sm border border-emerald-200">
          <div className="flex items-center justify-between mb-2">
            <span className="text-gray-600 text-sm">Total Balance</span>
            <DollarSign className="w-5 h-5 text-emerald-500" />
          </div>
          <p className="text-3xl font-bold text-gray-900">{walletBalance.total}</p>
          <p className="text-sm text-emerald-600 mt-2">+18% from last month</p>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm border">
          <div className="flex items-center justify-between mb-2">
            <span className="text-gray-600 text-sm">Available</span>
            <CheckCircle className="w-5 h-5 text-green-500" />
          </div>
          <p className="text-3xl font-bold text-gray-900">{walletBalance.available}</p>
          <p className="text-sm text-gray-600 mt-2">Ready to withdraw</p>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm border">
          <div className="flex items-center justify-between mb-2">
            <span className="text-gray-600 text-sm">Pending</span>
            <Clock className="w-5 h-5 text-yellow-500" />
          </div>
          <p className="text-3xl font-bold text-gray-900">{walletBalance.pending}</p>
          <p className="text-sm text-gray-600 mt-2">Processing payments</p>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <button className="bg-emerald-500 hover:bg-emerald-600 text-white rounded-lg p-4 flex items-center justify-center space-x-2 transition-colors">
          <Upload className="w-5 h-5" />
          <span className="font-medium">Withdraw Funds</span>
        </button>
        <button className="bg-white hover:bg-gray-50 text-gray-700 border border-gray-300 rounded-lg p-4 flex items-center justify-center space-x-2 transition-colors">
          <Download className="w-5 h-5" />
          <span className="font-medium">Download Statement</span>
        </button>
        <button className="bg-white hover:bg-gray-50 text-gray-700 border border-gray-300 rounded-lg p-4 flex items-center justify-center space-x-2 transition-colors">
          <CreditCard className="w-5 h-5" />
          <span className="font-medium">Bank Details</span>
        </button>
        <button className="bg-white hover:bg-gray-50 text-gray-700 border border-gray-300 rounded-lg p-4 flex items-center justify-center space-x-2 transition-colors">
          <FileText className="w-5 h-5" />
          <span className="font-medium">Invoice History</span>
        </button>
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Transactions */}
        <div className="lg:col-span-2 bg-white rounded-xl p-6 shadow-sm border">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold">Recent Transactions</h3>
            <button className="text-emerald-600 hover:text-emerald-700 text-sm font-medium">
              View All
            </button>
          </div>
          <div className="space-y-3">
            {recentTransactions.map((transaction, index) => (
              <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                <div className="flex items-center space-x-3">
                  <div className={`p-2 rounded-full ${transaction.type === 'credit' ? 'bg-green-100' : 'bg-red-100'}`}>
                    {transaction.type === 'credit' ? (
                      <ArrowDownLeft className="w-5 h-5 text-green-600" />
                    ) : (
                      <ArrowUpRight className="w-5 h-5 text-red-600" />
                    )}
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">{transaction.description}</p>
                    <p className="text-sm text-gray-600">{transaction.date} at {transaction.time}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className={`font-semibold ${transaction.type === 'credit' ? 'text-green-600' : 'text-red-600'}`}>
                    {transaction.type === 'credit' ? '+' : '-'}{transaction.amount}
                  </p>
                  <span className={`px-2 py-1 rounded text-xs font-medium ${getStatusColor(transaction.status)}`}>
                    {transaction.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Earnings Breakdown */}
        <div className="bg-white rounded-xl p-6 shadow-sm border">
          <h3 className="text-lg font-semibold mb-4">Earnings Breakdown</h3>
          <div className="space-y-4">
            {earningsBreakdown.map((item, index) => (
              <div key={index}>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-gray-600">{item.category}</span>
                  <span className="text-sm font-medium text-gray-900">{item.amount}</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className="bg-emerald-500 h-2 rounded-full"
                    style={{ width: `${item.percentage}%` }}
                  ></div>
                </div>
                <p className="text-xs text-gray-500 mt-1">{item.percentage}% of total</p>
              </div>
            ))}
          </div>

          <div className="mt-6 pt-6 border-t">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-gray-600">Total Earnings</span>
              <span className="text-lg font-bold text-emerald-600">�1,160,000</span>
            </div>
          </div>
        </div>
      </div>

      {/* Upcoming Payments and Payment Methods */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Upcoming Payments */}
        <div className="bg-white rounded-xl p-6 shadow-sm border">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold">Upcoming Payments</h3>
            <Calendar className="w-5 h-5 text-gray-400" />
          </div>
          <div className="space-y-3">
            {upcomingPayments.map((payment, index) => (
              <div key={index} className="border border-gray-200 rounded-lg p-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-medium text-gray-900">{payment.project}</span>
                  <span className={`px-2 py-1 rounded text-xs font-medium ${getStatusColor(payment.status)}`}>
                    {payment.status}
                  </span>
                </div>
                <div className="text-sm text-gray-600 space-y-1">
                  <p>{payment.type}</p>
                  <p className="text-emerald-600 font-semibold">{payment.amount}</p>
                  <p className="text-xs">Due: {payment.dueDate}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Payment Methods */}
        <div className="bg-white rounded-xl p-6 shadow-sm border">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold">Payment Methods</h3>
            <button className="text-emerald-600 hover:text-emerald-700 text-sm font-medium">
              Add New
            </button>
          </div>

          <div className="space-y-3">
            <div className="border-2 border-emerald-200 bg-emerald-50 rounded-lg p-4">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center space-x-3">
                  <CreditCard className="w-5 h-5 text-emerald-600" />
                  <span className="font-medium text-gray-900">GTBank Account</span>
                </div>
                <span className="px-2 py-1 bg-emerald-100 text-emerald-700 rounded text-xs font-medium">
                  Primary
                </span>
              </div>
              <p className="text-sm text-gray-600">Account: **** 4523</p>
            </div>

            <div className="border border-gray-200 rounded-lg p-4">
              <div className="flex items-center space-x-3 mb-2">
                <CreditCard className="w-5 h-5 text-gray-400" />
                <span className="font-medium text-gray-900">Access Bank Account</span>
              </div>
              <p className="text-sm text-gray-600">Account: **** 7891</p>
            </div>
          </div>

          <div className="mt-6 p-4 bg-blue-50 rounded-lg">
            <div className="flex items-start space-x-3">
              <Eye className="w-5 h-5 text-blue-500 mt-0.5" />
              <div>
                <p className="text-sm font-medium text-blue-800">Withdrawal Info</p>
                <p className="text-xs text-blue-600 mt-1">
                  Withdrawals are processed within 24-48 hours to your selected bank account
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Performance Stats */}
      <div className="bg-white rounded-xl p-6 shadow-sm border">
        <h3 className="text-lg font-semibold mb-4">Monthly Performance</h3>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="flex items-center space-x-3">
            <div className="p-3 bg-emerald-100 rounded-lg">
              <TrendingUp className="w-6 h-6 text-emerald-600" />
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-900">24</p>
              <p className="text-sm text-gray-600">Projects Completed</p>
            </div>
          </div>

          <div className="flex items-center space-x-3">
            <div className="p-3 bg-blue-100 rounded-lg">
              <DollarSign className="w-6 h-6 text-blue-600" />
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-900">�485K</p>
              <p className="text-sm text-gray-600">This Month</p>
            </div>
          </div>

          <div className="flex items-center space-x-3">
            <div className="p-3 bg-green-100 rounded-lg">
              <CheckCircle className="w-6 h-6 text-green-600" />
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-900">94%</p>
              <p className="text-sm text-gray-600">Success Rate</p>
            </div>
          </div>

          <div className="flex items-center space-x-3">
            <div className="p-3 bg-yellow-100 rounded-lg">
              <Calendar className="w-6 h-6 text-yellow-600" />
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-900">18</p>
              <p className="text-sm text-gray-600">Days Active</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Wallet;