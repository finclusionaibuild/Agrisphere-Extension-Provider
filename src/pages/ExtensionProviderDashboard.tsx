import React from 'react';
import { 
  UserCheck, 
  MapPin, 
  Shield, 
  BarChart3, 
  Calendar, 
  DollarSign, 
  Users, 
  CheckCircle,
  Clock,
  AlertTriangle,
  Eye,
  MessageSquare,
  Star,
  Award,
  Package,
  TrendingUp,
  FileText,
  Wallet
} from 'lucide-react';
import DashboardCard from '@agrisphere/common';
import QuickActions from '@agrisphere/common';
import RecentActivities from '@agrisphere/common';
import { useNavigate } from 'react-router-dom';

const ExtensionProviderDashboard = () => {
  const navigate = useNavigate();

  const stats = [
    {
      title: 'Active Projects',
      value: '12',
      icon: Package,
      color: 'bg-emerald-500',
      change: '+3 new this month'
    },
    {
      title: 'Farmers Monitored',
      value: '156',
      icon: Users,
      color: 'bg-green-500',
      change: '+24 this quarter'
    },
    {
      title: 'Monthly Earnings',
      value: '₦485K',
      icon: DollarSign,
      color: 'bg-blue-500',
      change: '+18% from last month'
    },
    {
      title: 'Quality Score',
      value: '94%',
      icon: Shield,
      color: 'bg-purple-500',
      change: '+2% improvement'
    }
  ];

  const quickActions = [
    { label: 'FUP Oversight', icon: UserCheck, color: 'bg-emerald-500' },
    { label: 'Field Monitoring', icon: MapPin, color: 'bg-green-500' },
    { label: 'Quality Control', icon: Shield, color: 'bg-blue-500' },
    { label: 'View Analytics', icon: BarChart3, color: 'bg-purple-500' }
  ];

  const activities = [
    { title: 'Completed field inspection at Farm A', time: '2 hours ago', type: 'service' },
    { title: 'New quality compliance report submitted', time: '4 hours ago', type: 'harvest' },
    { title: 'Extension service payment received', time: '6 hours ago', type: 'market' },
    { title: 'Project milestone achieved - 95% completion', time: '1 day ago', type: 'connection' }
  ];

  // Extension Provider-specific data
  const activeProjects = [
    {
      id: 'PROJ-001',
      name: 'Kaduna Maize Improvement Program',
      farmers: 45,
      status: 'active',
      progress: 78,
      nextInspection: '2024-01-22',
      qualityScore: 92
    },
    {
      id: 'PROJ-002',
      name: 'Lagos Rice Quality Enhancement',
      farmers: 32,
      status: 'active',
      progress: 65,
      nextInspection: '2024-01-25',
      qualityScore: 88
    }
  ];

  const upcomingInspections = [
    {
      id: 'INS-001',
      farmer: 'John Adebayo',
      project: 'Kaduna Maize Improvement',
      date: '2024-01-22',
      time: '9:00 AM',
      type: 'Quality Assessment',
      location: 'Plot A2, Kaduna'
    },
    {
      id: 'INS-002',
      farmer: 'Fatima Hassan',
      project: 'Lagos Rice Quality Enhancement',
      date: '2024-01-25',
      time: '2:00 PM',
      type: 'Progress Review',
      location: 'Rice Farm, Lagos'
    }
  ];

  const recentReports = [
    {
      id: 'RPT-001',
      title: 'Monthly Quality Assessment Report',
      project: 'Kaduna Maize Improvement Program',
      submittedDate: '2024-01-18',
      status: 'submitted',
      findings: 'Excellent progress, 92% quality compliance'
    },
    {
      id: 'RPT-002',
      title: 'Field Monitoring Update',
      project: 'Lagos Rice Quality Enhancement',
      submittedDate: '2024-01-16',
      status: 'approved',
      findings: 'Good improvement in farming practices'
    }
  ];

  const pendingTasks = [
    {
      task: 'Submit quality report for Project A',
      dueDate: '2024-01-20',
      priority: 'High',
      project: 'Kaduna Maize Improvement'
    },
    {
      task: 'Conduct field inspection - Farm B',
      dueDate: '2024-01-22',
      priority: 'Medium',
      project: 'Lagos Rice Quality Enhancement'
    },
    {
      task: 'Review farmer compliance documents',
      dueDate: '2024-01-25',
      priority: 'Low',
      project: 'Multiple Projects'
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active':
        return 'bg-green-100 text-green-700';
      case 'submitted':
        return 'bg-blue-100 text-blue-700';
      case 'approved':
        return 'bg-green-100 text-green-700';
      case 'pending':
        return 'bg-yellow-100 text-yellow-700';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'High':
        return 'bg-red-100 text-red-700';
      case 'Medium':
        return 'bg-yellow-100 text-yellow-700';
      case 'Low':
        return 'bg-green-100 text-green-700';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-emerald-500 to-emerald-600 rounded-xl p-6 text-white">
        <h2 className="text-2xl font-bold mb-2">Welcome back, Dr. Sarah!</h2>
        <p className="opacity-90">Monitor projects, conduct inspections, and ensure quality compliance</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <DashboardCard key={index} {...stat} />
        ))}
      </div>

      {/* Main Dashboard Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Active Projects */}
        <div className="bg-white rounded-xl p-6 shadow-sm border">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold">Active Projects</h3>
            <button className="text-emerald-600 hover:text-emerald-700 text-sm font-medium">
              View All
            </button>
          </div>
          <div className="space-y-3">
            {activeProjects.map((project, index) => (
              <div key={index} className="border border-gray-200 rounded-lg p-3">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-medium text-gray-900 text-sm">{project.name}</span>
                  <span className={`px-2 py-1 rounded text-xs font-medium ${getStatusColor(project.status)}`}>
                    {project.status}
                  </span>
                </div>
                <div className="text-xs text-gray-600 space-y-1">
                  <p>Farmers: {project.farmers} | Progress: {project.progress}%</p>
                  <p>Quality Score: {project.qualityScore}%</p>
                  <p>Next Inspection: {project.nextInspection}</p>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
                  <div 
                    className="bg-emerald-500 h-2 rounded-full" 
                    style={{ width: `${project.progress}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Upcoming Inspections */}
        <div className="bg-white rounded-xl p-6 shadow-sm border">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold">Upcoming Inspections</h3>
            <button className="text-emerald-600 hover:text-emerald-700 text-sm font-medium">
              View Schedule
            </button>
          </div>
          <div className="space-y-3">
            {upcomingInspections.map((inspection, index) => (
              <div key={index} className="border border-gray-200 rounded-lg p-3">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-medium text-gray-900 text-sm">{inspection.farmer}</span>
                  <span className="text-xs text-gray-500">{inspection.type}</span>
                </div>
                <div className="text-xs text-gray-600 space-y-1">
                  <p>Project: {inspection.project}</p>
                  <p>Date: {inspection.date} at {inspection.time}</p>
                  <p>Location: {inspection.location}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Pending Tasks */}
        <div className="bg-white rounded-xl p-6 shadow-sm border">
          <h3 className="text-lg font-semibold mb-4">Pending Tasks</h3>
          <div className="space-y-3">
            {pendingTasks.map((task, index) => (
              <div key={index} className="border border-gray-200 rounded-lg p-3">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-medium text-gray-900 text-sm">{task.task}</span>
                  <span className={`px-2 py-1 rounded text-xs font-medium ${getPriorityColor(task.priority)}`}>
                    {task.priority}
                  </span>
                </div>
                <div className="text-xs text-gray-600 space-y-1">
                  <p>Due: {task.dueDate}</p>
                  <p>Project: {task.project}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recent Reports and Performance */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Reports */}
        <div className="bg-white rounded-xl p-6 shadow-sm border">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold">Recent Reports</h3>
            <button className="text-emerald-600 hover:text-emerald-700 text-sm font-medium">
              View All
            </button>
          </div>
          <div className="space-y-3">
            {recentReports.map((report, index) => (
              <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div>
                  <p className="font-medium text-gray-900 text-sm">{report.title}</p>
                  <p className="text-xs text-gray-600">{report.project}</p>
                  <p className="text-xs text-gray-500">{report.findings}</p>
                </div>
                <div className="text-right">
                  <span className={`px-2 py-1 rounded text-xs font-medium ${getStatusColor(report.status)}`}>
                    {report.status}
                  </span>
                  <p className="text-xs text-gray-500 mt-1">{report.submittedDate}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Performance Overview */}
        <div className="bg-white rounded-xl p-6 shadow-sm border">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold">Performance Overview</h3>
            <button className="text-emerald-600 hover:text-emerald-700 text-sm font-medium">
              View Details
            </button>
          </div>
          <div className="space-y-4">
            <div className="flex justify-between items-center p-3 bg-green-50 rounded-lg">
              <div>
                <p className="font-medium text-green-800">Project Success Rate</p>
                <p className="text-sm text-green-600">Completed projects</p>
              </div>
              <span className="text-2xl font-bold text-green-700">94%</span>
            </div>
            
            <div className="flex justify-between items-center p-3 bg-blue-50 rounded-lg">
              <div>
                <p className="font-medium text-blue-800">Average Quality Score</p>
                <p className="text-sm text-blue-600">Across all projects</p>
              </div>
              <span className="text-2xl font-bold text-blue-700">90%</span>
            </div>
            
            <div className="flex justify-between items-center p-3 bg-purple-50 rounded-lg">
              <div>
                <p className="font-medium text-purple-800">Farmer Satisfaction</p>
                <p className="text-sm text-purple-600">Based on feedback</p>
              </div>
              <span className="text-2xl font-bold text-purple-700">4.8/5</span>
            </div>
          </div>
        </div>
      </div>

      {/* Notifications Summary */}
      <div className="bg-white rounded-xl p-6 shadow-sm border">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold">Recent Notifications</h3>
          <button 
            onClick={() => navigate('/extension_provider/notifications')}
            className="text-emerald-600 hover:text-emerald-700 text-sm font-medium"
          >
            View All
          </button>
        </div>
        <div className="space-y-3">
          <div className="flex items-start space-x-3 p-3 bg-blue-50 rounded-lg">
            <Calendar className="w-5 h-5 text-blue-500 mt-0.5" />
            <div>
              <p className="font-medium text-blue-800">Inspection Scheduled</p>
              <p className="text-sm text-blue-600">Field inspection at John Adebayo's farm tomorrow at 9:00 AM</p>
              <p className="text-xs text-blue-500">2 hours ago</p>
            </div>
          </div>
          
          <div className="flex items-start space-x-3 p-3 bg-green-50 rounded-lg">
            <CheckCircle className="w-5 h-5 text-green-500 mt-0.5" />
            <div>
              <p className="font-medium text-green-800">Report Approved</p>
              <p className="text-sm text-green-600">Monthly quality assessment report has been approved</p>
              <p className="text-xs text-green-500">4 hours ago</p>
            </div>
          </div>
          
          <div className="flex items-start space-x-3 p-3 bg-yellow-50 rounded-lg">
            <AlertTriangle className="w-5 h-5 text-yellow-500 mt-0.5" />
            <div>
              <p className="font-medium text-yellow-800">Quality Alert</p>
              <p className="text-sm text-yellow-600">Quality score dropped below threshold for Project B</p>
              <p className="text-xs text-yellow-500">6 hours ago</p>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Actions and Recent Activities */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <QuickActions actions={quickActions} />
        <RecentActivities activities={activities} />
      </div>
    </div>
  );
};

export default ExtensionProviderDashboard;