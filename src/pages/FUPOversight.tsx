import React, { useState } from 'react';
import { UserCheck, Eye, CheckCircle, AlertTriangle, Clock, Users, MapPin, Calendar, FileText, Star, Filter, Search } from 'lucide-react';

const FUPOversight = () => {
  const [activeTab, setActiveTab] = useState('active_projects');
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');

  const activeProjects = [
    {
      id: 'PROJ-001',
      name: 'Kaduna Maize Improvement Program',
      sponsor: 'Agricultural Development Foundation',
      totalFarmers: 45,
      monitoredFarmers: 42,
      startDate: '2024-01-15',
      endDate: '2024-06-15',
      status: 'active',
      progress: 78,
      budget: '₦15,000,000',
      disbursed: '₦11,700,000',
      qualityScore: 92,
      complianceRate: 94,
      lastInspection: '2024-01-18'
    },
    {
      id: 'PROJ-002',
      name: 'Lagos Rice Quality Enhancement',
      sponsor: 'Rice Development Initiative',
      totalFarmers: 32,
      monitoredFarmers: 28,
      startDate: '2024-02-01',
      endDate: '2024-07-01',
      status: 'active',
      progress: 45,
      budget: '₦12,000,000',
      disbursed: '₦5,400,000',
      qualityScore: 88,
      complianceRate: 91,
      lastInspection: '2024-01-16'
    },
    {
      id: 'PROJ-003',
      name: 'Ogun Vegetable Farmers Support',
      sponsor: 'Vegetable Growers Association',
      totalFarmers: 28,
      monitoredFarmers: 25,
      startDate: '2023-12-01',
      endDate: '2024-05-01',
      status: 'completing',
      progress: 95,
      budget: '₦8,500,000',
      disbursed: '₦8,075,000',
      qualityScore: 96,
      complianceRate: 98,
      lastInspection: '2024-01-15'
    }
  ];

  const farmerCompliance = [
    {
      farmerId: 'FARM-001',
      farmerName: 'John Adebayo',
      project: 'Kaduna Maize Improvement Program',
      complianceScore: 95,
      lastInspection: '2024-01-18',
      status: 'compliant',
      issues: [],
      recommendations: ['Continue current practices', 'Monitor soil moisture levels']
    },
    {
      farmerId: 'FARM-002',
      farmerName: 'Fatima Hassan',
      project: 'Lagos Rice Quality Enhancement',
      complianceScore: 88,
      lastInspection: '2024-01-16',
      status: 'minor_issues',
      issues: ['Fertilizer application timing', 'Record keeping gaps'],
      recommendations: ['Adjust fertilizer schedule', 'Improve documentation', 'Weekly check-ins']
    },
    {
      farmerId: 'FARM-003',
      farmerName: 'Chidi Okwu',
      project: 'Ogun Vegetable Farmers Support',
      complianceScore: 72,
      lastInspection: '2024-01-15',
      status: 'needs_attention',
      issues: ['Pest management protocol not followed', 'Quality standards below threshold'],
      recommendations: ['Immediate pest control training', 'Quality improvement plan', 'Daily monitoring']
    }
  ];

  const recentInspections = [
    {
      id: 'INS-001',
      farmerId: 'FARM-001',
      farmerName: 'John Adebayo',
      project: 'Kaduna Maize Improvement Program',
      inspectionDate: '2024-01-18',
      inspectionType: 'Routine Monitoring',
      findings: 'Excellent crop management and adherence to guidelines',
      score: 95,
      status: 'completed',
      nextInspection: '2024-02-15'
    },
    {
      id: 'INS-002',
      farmerId: 'FARM-002',
      farmerName: 'Fatima Hassan',
      project: 'Lagos Rice Quality Enhancement',
      inspectionDate: '2024-01-16',
      inspectionType: 'Quality Assessment',
      findings: 'Good progress with minor areas for improvement',
      score: 88,
      status: 'completed',
      nextInspection: '2024-02-13'
    },
    {
      id: 'INS-003',
      farmerId: 'FARM-003',
      farmerName: 'Chidi Okwu',
      project: 'Ogun Vegetable Farmers Support',
      inspectionDate: '2024-01-15',
      inspectionType: 'Compliance Check',
      findings: 'Several compliance issues identified requiring immediate attention',
      score: 72,
      status: 'action_required',
      nextInspection: '2024-01-29'
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active':
        return 'bg-green-100 text-green-700';
      case 'completing':
        return 'bg-blue-100 text-blue-700';
      case 'completed':
        return 'bg-gray-100 text-gray-700';
      case 'compliant':
        return 'bg-green-100 text-green-700';
      case 'minor_issues':
        return 'bg-yellow-100 text-yellow-700';
      case 'needs_attention':
        return 'bg-red-100 text-red-700';
      case 'action_required':
        return 'bg-red-100 text-red-700';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'compliant':
        return <CheckCircle className="w-4 h-4 text-green-500" />;
      case 'minor_issues':
        return <AlertTriangle className="w-4 h-4 text-yellow-500" />;
      case 'needs_attention':
        return <AlertTriangle className="w-4 h-4 text-red-500" />;
      case 'action_required':
        return <AlertTriangle className="w-4 h-4 text-red-500" />;
      case 'completed':
        return <CheckCircle className="w-4 h-4 text-green-500" />;
      default:
        return <Clock className="w-4 h-4 text-gray-500" />;
    }
  };

  const getScoreColor = (score: number) => {
    if (score >= 90) return 'text-green-600';
    if (score >= 80) return 'text-blue-600';
    if (score >= 70) return 'text-yellow-600';
    return 'text-red-600';
  };

  const filteredProjects = activeProjects.filter(project => {
    const matchesSearch = project.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         project.sponsor.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = filterStatus === 'all' || project.status === filterStatus;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-xl p-6 shadow-sm border">
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold text-gray-900 mb-2">FUP Oversight</h1>
            <p className="text-gray-600">Monitor Follow-Up Programs and ensure farmer compliance</p>
          </div>
          <button className="bg-emerald-600 text-white px-4 py-2 rounded-lg hover:bg-emerald-700 transition-colors mt-4 md:mt-0">
            Generate Report
          </button>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          <div className="bg-emerald-50 p-4 rounded-lg">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-emerald-600">Active Projects</p>
                <p className="text-2xl font-bold text-emerald-700">{activeProjects.filter(p => p.status === 'active').length}</p>
              </div>
              <UserCheck className="w-8 h-8 text-emerald-500" />
            </div>
          </div>
          <div className="bg-blue-50 p-4 rounded-lg">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-blue-600">Farmers Monitored</p>
                <p className="text-2xl font-bold text-blue-700">{activeProjects.reduce((sum, p) => sum + p.monitoredFarmers, 0)}</p>
              </div>
              <Users className="w-8 h-8 text-blue-500" />
            </div>
          </div>
          <div className="bg-green-50 p-4 rounded-lg">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-green-600">Avg Compliance</p>
                <p className="text-2xl font-bold text-green-700">94%</p>
              </div>
              <CheckCircle className="w-8 h-8 text-green-500" />
            </div>
          </div>
          <div className="bg-yellow-50 p-4 rounded-lg">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-yellow-600">Pending Inspections</p>
                <p className="text-2xl font-bold text-yellow-700">8</p>
              </div>
              <Calendar className="w-8 h-8 text-yellow-500" />
            </div>
          </div>
        </div>

        {/* Search and Filters */}
        <div className="flex flex-col md:flex-row gap-4 mb-6">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search projects..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
            />
          </div>
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
          >
            <option value="all">All Status</option>
            <option value="active">Active</option>
            <option value="completing">Completing</option>
            <option value="completed">Completed</option>
          </select>
        </div>

        {/* Tabs */}
        <div className="flex space-x-1 bg-gray-100 p-1 rounded-lg">
          <button
            onClick={() => setActiveTab('active_projects')}
            className={`flex-1 py-2 px-4 rounded-md text-sm font-medium transition-colors ${
              activeTab === 'active_projects'
                ? 'bg-white text-gray-900 shadow-sm'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            Active Projects
          </button>
          <button
            onClick={() => setActiveTab('farmer_compliance')}
            className={`flex-1 py-2 px-4 rounded-md text-sm font-medium transition-colors ${
              activeTab === 'farmer_compliance'
                ? 'bg-white text-gray-900 shadow-sm'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            Farmer Compliance
          </button>
          <button
            onClick={() => setActiveTab('inspections')}
            className={`flex-1 py-2 px-4 rounded-md text-sm font-medium transition-colors ${
              activeTab === 'inspections'
                ? 'bg-white text-gray-900 shadow-sm'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            Recent Inspections
          </button>
        </div>
      </div>

      {/* Content */}
      {activeTab === 'active_projects' && (
        <div className="space-y-4">
          {filteredProjects.map(project => (
            <div key={project.id} className="bg-white rounded-xl shadow-sm border p-6">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between mb-4">
                <div className="flex items-center space-x-4">
                  <div>
                    <h3 className="font-semibold text-gray-900">{project.name}</h3>
                    <p className="text-sm text-gray-600">Sponsor: {project.sponsor}</p>
                  </div>
                  <span className={`px-2 py-1 rounded text-xs font-medium ${getStatusColor(project.status)}`}>
                    {project.status.charAt(0).toUpperCase() + project.status.slice(1)}
                  </span>
                </div>
                <div className="flex space-x-2 mt-4 lg:mt-0">
                  <button className="flex items-center space-x-1 px-3 py-1 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition-colors text-sm">
                    <Eye className="w-4 h-4" />
                    <span>View Details</span>
                  </button>
                  <button className="flex items-center space-x-1 px-3 py-1 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors text-sm">
                    <FileText className="w-4 h-4" />
                    <span>Report</span>
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
                <div>
                  <p className="text-sm text-gray-600">Farmers Monitored</p>
                  <p className="font-medium">{project.monitoredFarmers} / {project.totalFarmers}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Budget Utilization</p>
                  <p className="font-medium">{Math.round((parseInt(project.disbursed.replace('₦', '').replace(',', '')) / parseInt(project.budget.replace('₦', '').replace(',', ''))) * 100)}%</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Quality Score</p>
                  <p className={`font-bold ${getScoreColor(project.qualityScore)}`}>{project.qualityScore}%</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Compliance Rate</p>
                  <p className={`font-bold ${getScoreColor(project.complianceRate)}`}>{project.complianceRate}%</p>
                </div>
              </div>

              <div className="mb-4">
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-gray-600">Project Progress</span>
                  <span className="font-medium">{project.progress}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div 
                    className="bg-emerald-500 h-2 rounded-full transition-all duration-300" 
                    style={{ width: `${project.progress}%` }}
                  ></div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-gray-600">Project Duration</p>
                  <p className="font-medium">{project.startDate} - {project.endDate}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Last Inspection</p>
                  <p className="font-medium">{project.lastInspection}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {activeTab === 'farmer_compliance' && (
        <div className="space-y-4">
          {farmerCompliance.map(farmer => (
            <div key={farmer.farmerId} className="bg-white rounded-xl shadow-sm border p-6">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between mb-4">
                <div className="flex items-center space-x-4">
                  <div className="flex items-center space-x-2">
                    {getStatusIcon(farmer.status)}
                    <span className="font-medium text-gray-900">{farmer.farmerName}</span>
                  </div>
                  <span className={`px-2 py-1 rounded text-xs font-medium ${getStatusColor(farmer.status)}`}>
                    {farmer.status.replace('_', ' ').charAt(0).toUpperCase() + farmer.status.replace('_', ' ').slice(1)}
                  </span>
                </div>
                <div className="flex items-center space-x-4 mt-4 lg:mt-0">
                  <span className={`text-lg font-bold ${getScoreColor(farmer.complianceScore)}`}>
                    {farmer.complianceScore}%
                  </span>
                  <button className="text-emerald-600 hover:text-emerald-700 text-sm font-medium">
                    View Profile
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                <div>
                  <p className="text-sm text-gray-600">Project</p>
                  <p className="font-medium">{farmer.project}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Last Inspection</p>
                  <p className="font-medium">{farmer.lastInspection}</p>
                </div>
              </div>

              {farmer.issues.length > 0 && (
                <div className="mb-4">
                  <p className="text-sm text-gray-600 mb-2">Compliance Issues:</p>
                  <div className="space-y-1">
                    {farmer.issues.map((issue, index) => (
                      <div key={index} className="flex items-center space-x-2 text-sm text-red-700">
                        <AlertTriangle className="w-3 h-3" />
                        <span>{issue}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div>
                <p className="text-sm text-gray-600 mb-2">Recommendations:</p>
                <div className="space-y-1">
                  {farmer.recommendations.map((rec, index) => (
                    <div key={index} className="flex items-center space-x-2 text-sm text-gray-700">
                      <CheckCircle className="w-3 h-3 text-green-500" />
                      <span>{rec}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {activeTab === 'inspections' && (
        <div className="space-y-4">
          {recentInspections.map(inspection => (
            <div key={inspection.id} className="bg-white rounded-xl shadow-sm border p-6">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between mb-4">
                <div className="flex items-center space-x-4">
                  <div className="flex items-center space-x-2">
                    {getStatusIcon(inspection.status)}
                    <span className="font-medium text-gray-900">{inspection.farmerName}</span>
                  </div>
                  <span className={`px-2 py-1 rounded text-xs font-medium ${getStatusColor(inspection.status)}`}>
                    {inspection.status.replace('_', ' ').charAt(0).toUpperCase() + inspection.status.replace('_', ' ').slice(1)}
                  </span>
                </div>
                <div className="flex items-center space-x-4 mt-4 lg:mt-0">
                  <span className={`text-lg font-bold ${getScoreColor(inspection.score)}`}>
                    {inspection.score}/100
                  </span>
                  <button className="text-emerald-600 hover:text-emerald-700 text-sm font-medium">
                    View Report
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-4">
                <div>
                  <p className="text-sm text-gray-600">Project</p>
                  <p className="font-medium">{inspection.project}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Inspection Type</p>
                  <p className="font-medium">{inspection.inspectionType}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Next Inspection</p>
                  <p className="font-medium">{inspection.nextInspection}</p>
                </div>
              </div>

              <div className="bg-gray-50 p-3 rounded-lg">
                <p className="text-sm text-gray-600 mb-1">Findings:</p>
                <p className="text-sm text-gray-800">{inspection.findings}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default FUPOversight;