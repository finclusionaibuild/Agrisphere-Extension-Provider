import React, { useState } from 'react';
import { Receipt, ArrowUpRight, ArrowDownLeft, Filter, Download, Search, Calendar, DollarSign, TrendingUp, CreditCard } from 'lucide-react';

const Transactions = () => {
  const [filter, setFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [dateRange, setDateRange] = useState('30days');

  const transactions = [
    {
      id: 'TXN-001',
      type: 'credit',
      category: 'sale',
      description: 'Payment from FreshMart Stores',
      amount: 45000,
      balance: 1245680,
      date: '2024-01-16',
      time: '14:30',
      status: 'completed',
      reference: 'ORD-001',
      paymentMethod: 'Bank Transfer',
      counterparty: 'FreshMart Stores'
    },
    {
      id: 'TXN-002',
      type: 'debit',
      category: 'purchase',
      description: 'Purchase - NPK Fertilizer',
      amount: 17000,
      balance: 1200680,
      date: '2024-01-15',
      time: '11:20',
      status: 'completed',
      reference: 'PUR-002',
      paymentMethod: 'Mobile Money',
      counterparty: 'FarmNutrients Co'
    },
    {
      id: 'TXN-003',
      type: 'credit',
      category: 'loan',
      description: 'Loan Disbursement - AgriBank',
      amount: 500000,
      balance: 1217680,
      date: '2024-01-14',
      time: '09:15',
      status: 'completed',
      reference: 'LOAN-001',
      paymentMethod: 'Bank Transfer',
      counterparty: 'AgriBank Nigeria'
    },
    {
      id: 'TXN-004',
      type: 'debit',
      category: 'insurance',
      description: 'Insurance Premium Payment',
      amount: 25000,
      balance: 717680,
      date: '2024-01-12',
      time: '16:45',
      status: 'completed',
      reference: 'INS-001',
      paymentMethod: 'Bank Transfer',
      counterparty: 'NAIC Insurance'
    },
    {
      id: 'TXN-005',
      type: 'credit',
      category: 'sale',
      description: 'Payment from Local Restaurant',
      amount: 16000,
      balance: 742680,
      date: '2024-01-10',
      time: '13:20',
      status: 'completed',
      reference: 'ORD-002',
      paymentMethod: 'Cash',
      counterparty: 'Local Restaurant'
    },
    {
      id: 'TXN-006',
      type: 'debit',
      category: 'service',
      description: 'Pesticide Application Service',
      amount: 8500,
      balance: 726680,
      date: '2024-01-08',
      time: '10:30',
      status: 'completed',
      reference: 'SRV-003',
      paymentMethod: 'Mobile Money',
      counterparty: 'AgriCare Services'
    },
    {
      id: 'TXN-007',
      type: 'debit',
      category: 'transport',
      description: 'Transportation - Rice Delivery',
      amount: 5000,
      balance: 735180,
      date: '2024-01-06',
      time: '08:15',
      status: 'completed',
      reference: 'DEL-001',
      paymentMethod: 'Cash',
      counterparty: 'Ahmed Transport'
    },
    {
      id: 'TXN-008',
      type: 'credit',
      category: 'refund',
      description: 'Refund - Defective Seeds',
      amount: 3500,
      balance: 740180,
      date: '2024-01-05',
      time: '15:40',
      status: 'completed',
      reference: 'REF-001',
      paymentMethod: 'Bank Transfer',
      counterparty: 'AgriSeeds Ltd'
    }
  ];

  const summary = {
    totalIncome: transactions.filter(t => t.type === 'credit').reduce((sum, t) => sum + t.amount, 0),
    totalExpenses: transactions.filter(t => t.type === 'debit').reduce((sum, t) => sum + t.amount, 0),
    netFlow: 0,
    transactionCount: transactions.length
  };
  summary.netFlow = summary.totalIncome - summary.totalExpenses;

  const categoryBreakdown = [
    { category: 'Sales', amount: 61000, percentage: 65, color: 'bg-green-500' },
    { category: 'Purchases', amount: 17000, percentage: 18, color: 'bg-blue-500' },
    { category: 'Services', amount: 8500, percentage: 9, color: 'bg-purple-500' },
    { category: 'Transport', amount: 5000, percentage: 5, color: 'bg-yellow-500' },
    { category: 'Others', amount: 3500, percentage: 3, color: 'bg-gray-500' }
  ];

  const getTransactionIcon = (type: string) => {
    return type === 'credit' ? 
      <ArrowUpRight className="w-4 h-4 text-green-500" /> : 
      <ArrowDownLeft className="w-4 h-4 text-red-500" />;
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'bg-green-100 text-green-700';
      case 'pending':
        return 'bg-yellow-100 text-yellow-700';
      case 'failed':
        return 'bg-red-100 text-red-700';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'sale':
        return 'bg-green-100 text-green-700';
      case 'purchase':
        return 'bg-blue-100 text-blue-700';
      case 'loan':
        return 'bg-purple-100 text-purple-700';
      case 'insurance':
        return 'bg-yellow-100 text-yellow-700';
      case 'service':
        return 'bg-indigo-100 text-indigo-700';
      case 'transport':
        return 'bg-orange-100 text-orange-700';
      case 'refund':
        return 'bg-gray-100 text-gray-700';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  const filteredTransactions = transactions.filter(transaction => {
    const matchesFilter = filter === 'all' || transaction.type === filter || transaction.category === filter;
    const matchesSearch = transaction.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         transaction.counterparty.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         transaction.reference.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-xl p-6 shadow-sm border">
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold text-gray-900 mb-2">Transaction History</h1>
            <p className="text-gray-600">Track all your financial transactions and payments</p>
          </div>
          <div className="flex items-center space-x-3 mt-4 md:mt-0">
            <button className="flex items-center space-x-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">
              <Filter className="w-4 h-4" />
              <span>Filter</span>
            </button>
            <button className="flex items-center space-x-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700">
              <Download className="w-4 h-4" />
              <span>Export</span>
            </button>
          </div>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          <div className="bg-green-50 p-4 rounded-lg">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-green-600">Total Income</p>
                <p className="text-2xl font-bold text-green-700">₦{summary.totalIncome.toLocaleString()}</p>
              </div>
              <ArrowUpRight className="w-8 h-8 text-green-500" />
            </div>
          </div>
          <div className="bg-red-50 p-4 rounded-lg">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-red-600">Total Expenses</p>
                <p className="text-2xl font-bold text-red-700">₦{summary.totalExpenses.toLocaleString()}</p>
              </div>
              <ArrowDownLeft className="w-8 h-8 text-red-500" />
            </div>
          </div>
          <div className="bg-blue-50 p-4 rounded-lg">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-blue-600">Net Flow</p>
                <p className={`text-2xl font-bold ${summary.netFlow >= 0 ? 'text-green-700' : 'text-red-700'}`}>
                  ₦{summary.netFlow.toLocaleString()}
                </p>
              </div>
              <TrendingUp className="w-8 h-8 text-blue-500" />
            </div>
          </div>
          <div className="bg-purple-50 p-4 rounded-lg">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-purple-600">Transactions</p>
                <p className="text-2xl font-bold text-purple-700">{summary.transactionCount}</p>
              </div>
              <Receipt className="w-8 h-8 text-purple-500" />
            </div>
          </div>
        </div>

        {/* Search and Filters */}
        <div className="flex flex-col md:flex-row gap-4 mb-6">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search transactions..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
            />
          </div>
          <select
            value={dateRange}
            onChange={(e) => setDateRange(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
          >
            <option value="7days">Last 7 days</option>
            <option value="30days">Last 30 days</option>
            <option value="3months">Last 3 months</option>
            <option value="1year">Last year</option>
          </select>
        </div>

        {/* Filter Buttons */}
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setFilter('all')}
            className={`px-3 py-1 rounded-full text-sm font-medium transition-colors ${
              filter === 'all'
                ? 'bg-green-600 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            All
          </button>
          <button
            onClick={() => setFilter('credit')}
            className={`px-3 py-1 rounded-full text-sm font-medium transition-colors ${
              filter === 'credit'
                ? 'bg-green-600 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            Income
          </button>
          <button
            onClick={() => setFilter('debit')}
            className={`px-3 py-1 rounded-full text-sm font-medium transition-colors ${
              filter === 'debit'
                ? 'bg-green-600 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            Expenses
          </button>
          <button
            onClick={() => setFilter('sale')}
            className={`px-3 py-1 rounded-full text-sm font-medium transition-colors ${
              filter === 'sale'
                ? 'bg-green-600 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            Sales
          </button>
          <button
            onClick={() => setFilter('purchase')}
            className={`px-3 py-1 rounded-full text-sm font-medium transition-colors ${
              filter === 'purchase'
                ? 'bg-green-600 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            Purchases
          </button>
        </div>
      </div>

      {/* Category Breakdown */}
      <div className="bg-white rounded-xl p-6 shadow-sm border">
        <h3 className="text-lg font-semibold mb-4">Expense Breakdown</h3>
        <div className="space-y-3">
          {categoryBreakdown.map((category, index) => (
            <div key={index} className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className={`w-4 h-4 rounded-full ${category.color}`}></div>
                <span className="text-gray-700">{category.category}</span>
              </div>
              <div className="flex items-center space-x-4">
                <div className="w-32 bg-gray-200 rounded-full h-2">
                  <div 
                    className={`h-2 rounded-full ${category.color}`}
                    style={{ width: `${category.percentage}%` }}
                  ></div>
                </div>
                <span className="font-medium text-gray-900 w-20 text-right">
                  ₦{category.amount.toLocaleString()}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Transactions List */}
      <div className="bg-white rounded-xl shadow-sm border">
        <div className="p-6 border-b border-gray-200">
          <h3 className="text-lg font-semibold">Recent Transactions</h3>
          <p className="text-gray-600 text-sm">Showing {filteredTransactions.length} transactions</p>
        </div>
        <div className="divide-y divide-gray-100">
          {filteredTransactions.length === 0 ? (
            <div className="p-8 text-center">
              <Receipt className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">No transactions found</h3>
              <p className="text-gray-500">Try adjusting your search or filter criteria</p>
            </div>
          ) : (
            filteredTransactions.map(transaction => (
              <div key={transaction.id} className="p-6 hover:bg-gray-50">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <div className={`p-2 rounded-full ${
                      transaction.type === 'credit' ? 'bg-green-100' : 'bg-red-100'
                    }`}>
                      {getTransactionIcon(transaction.type)}
                    </div>
                    <div>
                      <div className="flex items-center space-x-2 mb-1">
                        <p className="font-medium text-gray-900">{transaction.description}</p>
                        <span className={`px-2 py-1 rounded text-xs font-medium ${getCategoryColor(transaction.category)}`}>
                          {transaction.category}
                        </span>
                      </div>
                      <div className="flex items-center space-x-4 text-sm text-gray-500">
                        <span>{transaction.counterparty}</span>
                        <span>•</span>
                        <span>{transaction.date} at {transaction.time}</span>
                        <span>•</span>
                        <span>{transaction.paymentMethod}</span>
                        <span>•</span>
                        <span>Ref: {transaction.reference}</span>
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className={`font-bold text-lg ${
                      transaction.type === 'credit' ? 'text-green-600' : 'text-red-600'
                    }`}>
                      {transaction.type === 'credit' ? '+' : '-'}₦{transaction.amount.toLocaleString()}
                    </p>
                    <div className="flex items-center space-x-2">
                      <span className={`px-2 py-1 rounded text-xs font-medium ${getStatusColor(transaction.status)}`}>
                        {transaction.status}
                      </span>
                      <span className="text-sm text-gray-500">
                        Balance: ₦{transaction.balance.toLocaleString()}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default Transactions;