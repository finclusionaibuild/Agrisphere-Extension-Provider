import React, { useState } from 'react';
import { BarChart3, TrendingUp, Users, Target, Calendar, Download, Filter, Award, CheckCircle } from 'lucide-react';

const Analytics = () => {
  const [timeRange, setTimeRange] = useState('6months');
  const [selectedProject, setSelectedProject] = useState('all');

  const overviewMetrics = {
    totalProjects: 8,
    activeFarmers: 156,
    averageQualityScore: 87,
    complianceRate: 94,
    projectSuccessRate: 92,
    farmerSatisfaction: 4.6
  };

  const projectPerformance = [
    {
      project: 'Kaduna Maize Improvement Program',
      farmers: 45,
      qualityScore: 92,
      complianceRate: 94,
      progress: 78,
      budget: '₦15M',
      utilization: 78
    },
    {
      project: 'Lagos Rice Quality Enhancement',
      farmers: 32,
      qualityScore: 88,
      complianceRate: 91,
      progress: 45,
      budget: '₦12M',
      utilization: 45
    },
    {
      project: 'Ogun Vegetable Farmers Support',
      farmers: 28,
      qualityScore: 96,
      complianceRate: 98,
      progress: 95,
      budget: '₦8.5M',
      utilization: 95
    }
  ];

  const monthlyTrends = [
    { month: 'Jul', qualityScore: 82, compliance: 89, farmers: 120 },
    { month: 'Aug', qualityScore: 84, compliance: 91, farmers: 128 },
    { month: 'Sep', qualityScore: 86, compliance: 92, farmers: 135 },
    { month: 'Oct', qualityScore: 88, compliance: 93, farmers: 142 },
    { month: 'Nov', qualityScore: 87, compliance: 94, farmers: 148 },
    { month: 'Dec', qualityScore: 89, compliance: 95, farmers: 152 },
    { month: 'Jan', qualityScore: 87, compliance: 94, farmers: 156 }
  ];

  const farmerSegmentation = [
    { segment: 'High Performers (90%+)', count: 45, percentage: 29 },
    { segment: 'Good Performers (80-89%)', count: 67, percentage: 43 },
    { segment: 'Average Performers (70-79%)', count: 32, percentage: 20 },
    { segment: 'Needs Improvement (<70%)', count: 12, percentage: 8 }
  ];

  const impactMetrics = [
    { metric: 'Yield Improvement', value: '35%', target: '30%', status: 'exceeded' },
    { metric: 'Quality Standards Adoption', value: '94%', target: '90%', status: 'exceeded' },
    { metric: 'Farmer Retention Rate', value: '88%', target: '85%', status: 'exceeded' },
    { metric: 'Project Completion Rate', value: '92%', target: '90%', status: 'exceeded' }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'exceeded':
        return 'bg-green-100 text-green-700';
      case 'met':
        return 'bg-blue-100 text-blue-700';
      case 'below':
        return 'bg-yellow-100 text-yellow-700';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-xl p-6 shadow-sm border">
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold text-gray-900 mb-2">Analytics Dashboard</h1>
            <p className="text-gray-600">Track performance metrics and project analytics</p>
          </div>
          <div className="flex items-center space-x-3 mt-4 md:mt-0">
            <select
              value={timeRange}
              onChange={(e) => setTimeRange(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
            >
              <option value="3months">Last 3 Months</option>
              <option value="6months">Last 6 Months</option>
              <option value="1year">Last Year</option>
            </select>
            <button className="flex items-center space-x-2 bg-emerald-600 text-white px-4 py-2 rounded-lg hover:bg-emerald-700 transition-colors">
              <Download className="w-4 h-4" />
              <span>Export</span>
            </button>
          </div>
        </div>

        {/* Overview Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-4">
          <div className="bg-emerald-50 p-4 rounded-lg">
            <p className="text-sm text-emerald-600">Total Projects</p>
            <p className="text-2xl font-bold text-emerald-700">{overviewMetrics.totalProjects}</p>
          </div>
          <div className="bg-blue-50 p-4 rounded-lg">
            <p className="text-sm text-blue-600">Active Farmers</p>
            <p className="text-2xl font-bold text-blue-700">{overviewMetrics.activeFarmers}</p>
          </div>
          <div className="bg-green-50 p-4 rounded-lg">
            <p className="text-sm text-green-600">Avg Quality Score</p>
            <p className="text-2xl font-bold text-green-700">{overviewMetrics.averageQualityScore}%</p>
          </div>
          <div className="bg-purple-50 p-4 rounded-lg">
            <p className="text-sm text-purple-600">Compliance Rate</p>
            <p className="text-2xl font-bold text-purple-700">{overviewMetrics.complianceRate}%</p>
          </div>
          <div className="bg-yellow-50 p-4 rounded-lg">
            <p className="text-sm text-yellow-600">Success Rate</p>
            <p className="text-2xl font-bold text-yellow-700">{overviewMetrics.projectSuccessRate}%</p>
          </div>
          <div className="bg-indigo-50 p-4 rounded-lg">
            <p className="text-sm text-indigo-600">Satisfaction</p>
            <p className="text-2xl font-bold text-indigo-700">{overviewMetrics.farmerSatisfaction}/5</p>
          </div>
        </div>
      </div>

      {/* Project Performance and Monthly Trends */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Project Performance */}
        <div className="bg-white rounded-xl p-6 shadow-sm border">
          <h3 className="text-lg font-semibold mb-4">Project Performance</h3>
          <div className="space-y-4">
            {projectPerformance.map((project, index) => (
              <div key={index} className="border border-gray-200 rounded-lg p-4">
                <h4 className="font-medium text-gray-900 mb-3">{project.project}</h4>
                <div className="grid grid-cols-3 gap-4 text-sm">
                  <div>
                    <p className="text-gray-600">Farmers</p>
                    <p className="font-medium">{project.farmers}</p>
                  </div>
                  <div>
                    <p className="text-gray-600">Quality Score</p>
                    <p className={`font-bold ${getScoreColor(project.qualityScore)}`}>{project.qualityScore}%</p>
                  </div>
                  <div>
                    <p className="text-gray-600">Compliance</p>
                    <p className="font-medium text-green-600">{project.complianceRate}%</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Monthly Trends */}
        <div className="bg-white rounded-xl p-6 shadow-sm border">
          <h3 className="text-lg font-semibold mb-4">Monthly Performance Trends</h3>
          <div className="space-y-4">
            {monthlyTrends.map((data, index) => (
              <div key={index} className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="font-medium">{data.month}</span>
                  <div className="flex space-x-4">
                    <span className="text-green-600">Quality: {data.qualityScore}%</span>
                    <span className="text-blue-600">Compliance: {data.compliance}%</span>
                  </div>
                </div>
                <div className="flex space-x-1 h-4">
                  <div 
                    className="bg-green-500 rounded-l" 
                    style={{ width: `${data.qualityScore}%` }}
                  ></div>
                  <div 
                    className="bg-blue-500 rounded-r" 
                    style={{ width: `${data.compliance}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Farmer Segmentation and Impact Metrics */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Farmer Performance Segmentation */}
        <div className="bg-white rounded-xl p-6 shadow-sm border">
          <h3 className="text-lg font-semibold mb-4">Farmer Performance Segmentation</h3>
          <div className="space-y-4">
            {farmerSegmentation.map((segment, index) => (
              <div key={index} className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="font-medium text-gray-900">{segment.segment}</span>
                  <span className="text-sm text-gray-500">{segment.count} farmers</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-3">
                  <div 
                    className="bg-emerald-500 h-3 rounded-full transition-all duration-300" 
                    style={{ width: `${segment.percentage}%` }}
                  ></div>
                </div>
                <p className="text-xs text-gray-500">{segment.percentage}% of total farmers</p>
              </div>
            ))}
          </div>
        </div>

        {/* Impact Metrics */}
        <div className="bg-white rounded-xl p-6 shadow-sm border">
          <h3 className="text-lg font-semibold mb-4">Impact Metrics</h3>
          <div className="space-y-4">
            {impactMetrics.map((metric, index) => (
              <div key={index} className="border border-gray-200 rounded-lg p-4">
                <div className="flex justify-between items-center mb-2">
                  <h4 className="font-medium text-gray-900">{metric.metric}</h4>
                  <span className={`px-2 py-1 rounded text-xs font-medium ${getStatusColor(metric.status)}`}>
                    {metric.status}
                  </span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Current: {metric.value}</span>
                  <span className="text-gray-600">Target: {metric.target}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Analytics;