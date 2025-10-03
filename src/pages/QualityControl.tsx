import React, { useState } from 'react';
import { Shield, CheckCircle, AlertTriangle, FileText, BarChart3, Award, Eye, Plus, Filter } from 'lucide-react';

const QualityControl = () => {
  const [activeTab, setActiveTab] = useState('quality_assessments');

  const qualityAssessments = [
    {
      id: 'QA-001',
      farmerId: 'FARM-001',
      farmerName: 'John Adebayo',
      project: 'Kaduna Maize Improvement Program',
      assessmentDate: '2024-01-18',
      crop: 'Maize',
      overallScore: 92,
      categories: {
        'Crop Management': 95,
        'Input Usage': 90,
        'Record Keeping': 88,
        'Safety Compliance': 94
      },
      status: 'passed',
      inspector: 'Dr. Sarah Adebayo',
      nextAssessment: '2024-02-15'
    },
    {
      id: 'QA-002',
      farmerId: 'FARM-002',
      farmerName: 'Fatima Hassan',
      project: 'Lagos Rice Quality Enhancement',
      assessmentDate: '2024-01-16',
      crop: 'Rice',
      overallScore: 78,
      categories: {
        'Crop Management': 82,
        'Input Usage': 75,
        'Record Keeping': 70,
        'Safety Compliance': 85
      },
      status: 'conditional',
      inspector: 'Dr. Sarah Adebayo',
      nextAssessment: '2024-01-30'
    }
  ];

  const complianceStandards = [
    {
      id: 'STD-001',
      category: 'Crop Management',
      standards: [
        'Proper planting density and spacing',
        'Timely fertilizer application',
        'Adequate pest and disease control',
        'Proper irrigation management'
      ],
      weight: 30,
      description: 'Standards for crop cultivation and management practices'
    },
    {
      id: 'STD-002',
      category: 'Input Usage',
      standards: [
        'Approved seed varieties only',
        'Correct fertilizer types and quantities',
        'Safe pesticide application',
        'Proper storage of inputs'
      ],
      weight: 25,
      description: 'Guidelines for agricultural input usage and storage'
    },
    {
      id: 'STD-003',
      category: 'Record Keeping',
      standards: [
        'Daily activity logs',
        'Input usage records',
        'Expense tracking',
        'Yield documentation'
      ],
      weight: 20,
      description: 'Requirements for maintaining accurate farm records'
    },
    {
      id: 'STD-004',
      category: 'Safety Compliance',
      standards: [
        'Personal protective equipment usage',
        'Safe chemical handling',
        'Emergency procedures knowledge',
        'First aid preparedness'
      ],
      weight: 25,
      description: 'Safety protocols and compliance requirements'
    }
  ];

  const qualityReports = [
    {
      id: 'REP-001',
      title: 'Monthly Quality Assessment Report - January 2024',
      project: 'Kaduna Maize Improvement Program',
      reportDate: '2024-01-20',
      farmersAssessed: 15,
      averageScore: 87,
      passRate: 93,
      status: 'submitted',
      findings: 'Overall good compliance with minor improvements needed in record keeping'
    },
    {
      id: 'REP-002',
      title: 'Quality Compliance Review - Lagos Rice Project',
      project: 'Lagos Rice Quality Enhancement',
      reportDate: '2024-01-18',
      farmersAssessed: 12,
      averageScore: 82,
      passRate: 83,
      status: 'approved',
      findings: 'Satisfactory progress with focus needed on input usage optimization'
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'passed':
        return 'bg-green-100 text-green-700';
      case 'conditional':
        return 'bg-yellow-100 text-yellow-700';
      case 'failed':
        return 'bg-red-100 text-red-700';
      case 'submitted':
        return 'bg-blue-100 text-blue-700';
      case 'approved':
        return 'bg-green-100 text-green-700';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  const getScoreColor = (score: number) => {
    if (score >= 90) return 'text-green-600';
    if (score >= 80) return 'text-blue-600';
    if (score >= 70) return 'text-yellow-600';
    return 'text-red-600';
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-xl p-6 shadow-sm border">
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold text-gray-900 mb-2">Quality Control</h1>
            <p className="text-gray-600">Monitor quality standards and ensure compliance across projects</p>
          </div>
          <button className="flex items-center space-x-2 bg-emerald-600 text-white px-4 py-2 rounded-lg hover:bg-emerald-700 transition-colors mt-4 md:mt-0">
            <Plus className="w-4 h-4" />
            <span>New Assessment</span>
          </button>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          <div className="bg-green-50 p-4 rounded-lg">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-green-600">Pass Rate</p>
                <p className="text-2xl font-bold text-green-700">88%</p>
              </div>
              <CheckCircle className="w-8 h-8 text-green-500" />
            </div>
          </div>
          <div className="bg-blue-50 p-4 rounded-lg">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-blue-600">Avg Score</p>
                <p className="text-2xl font-bold text-blue-700">85</p>
              </div>
              <BarChart3 className="w-8 h-8 text-blue-500" />
            </div>
          </div>
          <div className="bg-purple-50 p-4 rounded-lg">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-purple-600">Assessments</p>
                <p className="text-2xl font-bold text-purple-700">{qualityAssessments.length}</p>
              </div>
              <Shield className="w-8 h-8 text-purple-500" />
            </div>
          </div>
          <div className="bg-yellow-50 p-4 rounded-lg">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-yellow-600">Reports</p>
                <p className="text-2xl font-bold text-yellow-700">{qualityReports.length}</p>
              </div>
              <FileText className="w-8 h-8 text-yellow-500" />
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex space-x-1 bg-gray-100 p-1 rounded-lg">
          <button
            onClick={() => setActiveTab('quality_assessments')}
            className={`flex-1 py-2 px-4 rounded-md text-sm font-medium transition-colors ${
              activeTab === 'quality_assessments'
                ? 'bg-white text-gray-900 shadow-sm'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            Quality Assessments
          </button>
          <button
            onClick={() => setActiveTab('standards')}
            className={`flex-1 py-2 px-4 rounded-md text-sm font-medium transition-colors ${
              activeTab === 'standards'
                ? 'bg-white text-gray-900 shadow-sm'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            Compliance Standards
          </button>
          <button
            onClick={() => setActiveTab('reports')}
            className={`flex-1 py-2 px-4 rounded-md text-sm font-medium transition-colors ${
              activeTab === 'reports'
                ? 'bg-white text-gray-900 shadow-sm'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            Quality Reports
          </button>
        </div>
      </div>

      {/* Content */}
      {activeTab === 'quality_assessments' && (
        <div className="space-y-4">
          {qualityAssessments.map(assessment => (
            <div key={assessment.id} className="bg-white rounded-xl shadow-sm border p-6">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between mb-4">
                <div className="flex items-center space-x-4">
                  <div>
                    <h3 className="font-semibold text-gray-900">{assessment.farmerName}</h3>
                    <p className="text-sm text-gray-600">{assessment.project}</p>
                  </div>
                  <span className={`px-2 py-1 rounded text-xs font-medium ${getStatusColor(assessment.status)}`}>
                    {assessment.status.charAt(0).toUpperCase() + assessment.status.slice(1)}
                  </span>
                </div>
                <div className="flex items-center space-x-4 mt-4 lg:mt-0">
                  <span className={`text-lg font-bold ${getScoreColor(assessment.overallScore)}`}>
                    {assessment.overallScore}/100
                  </span>
                  <button className="text-emerald-600 hover:text-emerald-700 text-sm font-medium">
                    View Report
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
                {Object.entries(assessment.categories).map(([category, score]) => (
                  <div key={category} className="border border-gray-200 rounded-lg p-3">
                    <p className="text-sm text-gray-600">{category}</p>
                    <p className={`text-lg font-bold ${getScoreColor(score)}`}>{score}/100</p>
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <p className="text-sm text-gray-600">Assessment Date</p>
                  <p className="font-medium">{assessment.assessmentDate}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Inspector</p>
                  <p className="font-medium">{assessment.inspector}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Next Assessment</p>
                  <p className="font-medium">{assessment.nextAssessment}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {activeTab === 'standards' && (
        <div className="space-y-4">
          {complianceStandards.map(standard => (
            <div key={standard.id} className="bg-white rounded-xl shadow-sm border p-6">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="font-semibold text-gray-900">{standard.category}</h3>
                  <p className="text-sm text-gray-600">{standard.description}</p>
                </div>
                <span className="px-3 py-1 bg-emerald-100 text-emerald-700 rounded-full text-sm font-medium">
                  {standard.weight}% Weight
                </span>
              </div>

              <div className="space-y-2">
                <p className="text-sm text-gray-600 mb-3">Standards Checklist:</p>
                {standard.standards.map((item, index) => (
                  <div key={index} className="flex items-center space-x-2 text-sm">
                    <CheckCircle className="w-4 h-4 text-green-500" />
                    <span className="text-gray-700">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      {activeTab === 'reports' && (
        <div className="space-y-4">
          {qualityReports.map(report => (
            <div key={report.id} className="bg-white rounded-xl shadow-sm border p-6">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between mb-4">
                <div>
                  <h3 className="font-semibold text-gray-900">{report.title}</h3>
                  <p className="text-sm text-gray-600">{report.project}</p>
                </div>
                <div className="flex items-center space-x-4 mt-4 lg:mt-0">
                  <span className={`px-2 py-1 rounded text-xs font-medium ${getStatusColor(report.status)}`}>
                    {report.status.charAt(0).toUpperCase() + report.status.slice(1)}
                  </span>
                  <button className="text-emerald-600 hover:text-emerald-700 text-sm font-medium">
                    Download
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
                <div>
                  <p className="text-sm text-gray-600">Report Date</p>
                  <p className="font-medium">{report.reportDate}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Farmers Assessed</p>
                  <p className="font-medium">{report.farmersAssessed}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Average Score</p>
                  <p className={`font-bold ${getScoreColor(report.averageScore)}`}>{report.averageScore}/100</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Pass Rate</p>
                  <p className="font-bold text-green-600">{report.passRate}%</p>
                </div>
              </div>

              <div className="bg-gray-50 p-3 rounded-lg">
                <p className="text-sm text-gray-600 mb-1">Key Findings:</p>
                <p className="text-sm text-gray-800">{report.findings}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default QualityControl;