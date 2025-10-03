import React, { useState } from 'react';
import { MapPin, Camera, Calendar, TrendingUp, AlertTriangle, CheckCircle, Eye, Plus, Filter, Thermometer, Droplets, Wind } from 'lucide-react';

const FieldMonitoring = () => {
  const [activeTab, setActiveTab] = useState('field_visits');
  const [selectedField, setSelectedField] = useState('FIELD-001');

  const fieldVisits = [
    {
      id: 'VISIT-001',
      farmerId: 'FARM-001',
      farmerName: 'John Adebayo',
      fieldId: 'FIELD-001',
      fieldName: 'Plot A2 - Maize Field',
      visitDate: '2024-01-18',
      visitType: 'Routine Monitoring',
      findings: 'Crop development on track, good weed management',
      recommendations: ['Continue current irrigation schedule', 'Monitor for fall armyworm'],
      photos: 3,
      gpsCoordinates: '10.5264° N, 7.4388° E',
      weatherConditions: 'Sunny, 28°C',
      cropStage: 'Vegetative Growth',
      healthScore: 92,
      nextVisit: '2024-02-15'
    },
    {
      id: 'VISIT-002',
      farmerId: 'FARM-002',
      farmerName: 'Fatima Hassan',
      fieldId: 'FIELD-002',
      fieldName: 'Rice Paddies - Section B',
      visitDate: '2024-01-16',
      visitType: 'Problem Investigation',
      findings: 'Yellowing leaves detected, possible nitrogen deficiency',
      recommendations: ['Apply nitrogen fertilizer', 'Improve drainage', 'Soil test recommended'],
      photos: 5,
      gpsCoordinates: '10.4264° N, 7.3388° E',
      weatherConditions: 'Cloudy, 26°C',
      cropStage: 'Tillering',
      healthScore: 78,
      nextVisit: '2024-01-30'
    },
    {
      id: 'VISIT-003',
      farmerId: 'FARM-003',
      farmerName: 'Chidi Okwu',
      fieldId: 'FIELD-003',
      fieldName: 'Tomato Greenhouse',
      visitDate: '2024-01-15',
      visitType: 'Quality Assessment',
      findings: 'Excellent fruit development, good disease management',
      recommendations: ['Maintain current practices', 'Harvest timing optimization'],
      photos: 4,
      gpsCoordinates: '6.5244° N, 3.3792° E',
      weatherConditions: 'Controlled Environment',
      cropStage: 'Fruiting',
      healthScore: 96,
      nextVisit: '2024-02-12'
    }
  ];

  const cropHealth = [
    {
      fieldId: 'FIELD-001',
      fieldName: 'Plot A2 - Maize Field',
      farmer: 'John Adebayo',
      crop: 'Maize',
      plantingDate: '2024-01-15',
      currentStage: 'Vegetative Growth',
      healthScore: 92,
      issues: [],
      lastMonitored: '2024-01-18',
      expectedHarvest: '2024-06-15',
      yieldForecast: '4.2 tons/ha'
    },
    {
      fieldId: 'FIELD-002',
      fieldName: 'Rice Paddies - Section B',
      farmer: 'Fatima Hassan',
      crop: 'Rice',
      plantingDate: '2024-01-10',
      currentStage: 'Tillering',
      healthScore: 78,
      issues: ['Nitrogen deficiency', 'Poor drainage'],
      lastMonitored: '2024-01-16',
      expectedHarvest: '2024-07-01',
      yieldForecast: '3.8 tons/ha'
    },
    {
      fieldId: 'FIELD-003',
      fieldName: 'Tomato Greenhouse',
      farmer: 'Chidi Okwu',
      crop: 'Tomatoes',
      plantingDate: '2023-12-01',
      currentStage: 'Fruiting',
      healthScore: 96,
      issues: [],
      lastMonitored: '2024-01-15',
      expectedHarvest: '2024-02-15',
      yieldForecast: '25 tons/ha'
    }
  ];

  const weatherData = [
    {
      location: 'Kaduna North',
      temperature: '28°C',
      humidity: '65%',
      rainfall: '12mm',
      windSpeed: '8 km/h',
      forecast: 'Partly Cloudy',
      alerts: ['High temperature warning']
    },
    {
      location: 'Lagos East',
      temperature: '31°C',
      humidity: '78%',
      rainfall: '5mm',
      windSpeed: '12 km/h',
      forecast: 'Sunny',
      alerts: []
    },
    {
      location: 'Ogun Central',
      temperature: '29°C',
      humidity: '72%',
      rainfall: '8mm',
      windSpeed: '6 km/h',
      forecast: 'Light Rain',
      alerts: ['Flooding risk in low areas']
    }
  ];

  const getHealthScoreColor = (score: number) => {
    if (score >= 90) return 'text-green-600';
    if (score >= 80) return 'text-blue-600';
    if (score >= 70) return 'text-yellow-600';
    return 'text-red-600';
  };

  const getVisitTypeColor = (type: string) => {
    switch (type) {
      case 'Routine Monitoring':
        return 'bg-blue-100 text-blue-700';
      case 'Problem Investigation':
        return 'bg-red-100 text-red-700';
      case 'Quality Assessment':
        return 'bg-green-100 text-green-700';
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
            <h1 className="text-2xl font-bold text-gray-900 mb-2">Field Monitoring</h1>
            <p className="text-gray-600">Monitor crop health, conduct field visits, and track progress</p>
          </div>
          <button className="flex items-center space-x-2 bg-emerald-600 text-white px-4 py-2 rounded-lg hover:bg-emerald-700 transition-colors mt-4 md:mt-0">
            <Plus className="w-4 h-4" />
            <span>Schedule Visit</span>
          </button>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          <div className="bg-green-50 p-4 rounded-lg">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-green-600">Fields Monitored</p>
                <p className="text-2xl font-bold text-green-700">{cropHealth.length}</p>
              </div>
              <MapPin className="w-8 h-8 text-green-500" />
            </div>
          </div>
          <div className="bg-blue-50 p-4 rounded-lg">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-blue-600">Avg Health Score</p>
                <p className="text-2xl font-bold text-blue-700">{Math.round(cropHealth.reduce((sum, c) => sum + c.healthScore, 0) / cropHealth.length)}%</p>
              </div>
              <TrendingUp className="w-8 h-8 text-blue-500" />
            </div>
          </div>
          <div className="bg-yellow-50 p-4 rounded-lg">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-yellow-600">Fields with Issues</p>
                <p className="text-2xl font-bold text-yellow-700">{cropHealth.filter(c => c.issues.length > 0).length}</p>
              </div>
              <AlertTriangle className="w-8 h-8 text-yellow-500" />
            </div>
          </div>
          <div className="bg-purple-50 p-4 rounded-lg">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-purple-600">Recent Visits</p>
                <p className="text-2xl font-bold text-purple-700">{fieldVisits.length}</p>
              </div>
              <Calendar className="w-8 h-8 text-purple-500" />
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex space-x-1 bg-gray-100 p-1 rounded-lg">
          <button
            onClick={() => setActiveTab('field_visits')}
            className={`flex-1 py-2 px-4 rounded-md text-sm font-medium transition-colors ${
              activeTab === 'field_visits'
                ? 'bg-white text-gray-900 shadow-sm'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            Field Visits
          </button>
          <button
            onClick={() => setActiveTab('crop_health')}
            className={`flex-1 py-2 px-4 rounded-md text-sm font-medium transition-colors ${
              activeTab === 'crop_health'
                ? 'bg-white text-gray-900 shadow-sm'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            Crop Health
          </button>
          <button
            onClick={() => setActiveTab('weather')}
            className={`flex-1 py-2 px-4 rounded-md text-sm font-medium transition-colors ${
              activeTab === 'weather'
                ? 'bg-white text-gray-900 shadow-sm'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            Weather Data
          </button>
        </div>
      </div>

      {/* Content */}
      {activeTab === 'field_visits' && (
        <div className="space-y-4">
          {fieldVisits.map(visit => (
            <div key={visit.id} className="bg-white rounded-xl shadow-sm border p-6">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between mb-4">
                <div className="flex items-center space-x-4">
                  <div>
                    <h3 className="font-semibold text-gray-900">{visit.fieldName}</h3>
                    <p className="text-sm text-gray-600">Farmer: {visit.farmerName}</p>
                  </div>
                  <span className={`px-2 py-1 rounded text-xs font-medium ${getVisitTypeColor(visit.visitType)}`}>
                    {visit.visitType}
                  </span>
                </div>
                <div className="flex items-center space-x-4 mt-4 lg:mt-0">
                  <span className={`text-lg font-bold ${getHealthScoreColor(visit.healthScore)}`}>
                    {visit.healthScore}%
                  </span>
                  <button className="text-emerald-600 hover:text-emerald-700 text-sm font-medium">
                    View Photos ({visit.photos})
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
                <div>
                  <p className="text-sm text-gray-600">Visit Date</p>
                  <p className="font-medium">{visit.visitDate}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Crop Stage</p>
                  <p className="font-medium">{visit.cropStage}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Weather</p>
                  <p className="font-medium">{visit.weatherConditions}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Next Visit</p>
                  <p className="font-medium">{visit.nextVisit}</p>
                </div>
              </div>

              <div className="mb-4">
                <p className="text-sm text-gray-600 mb-2">Findings:</p>
                <p className="text-sm text-gray-800 bg-gray-50 p-3 rounded-lg">{visit.findings}</p>
              </div>

              <div>
                <p className="text-sm text-gray-600 mb-2">Recommendations:</p>
                <div className="space-y-1">
                  {visit.recommendations.map((rec, index) => (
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

      {activeTab === 'crop_health' && (
        <div className="space-y-4">
          {cropHealth.map(field => (
            <div key={field.fieldId} className="bg-white rounded-xl shadow-sm border p-6">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between mb-4">
                <div className="flex items-center space-x-4">
                  <div>
                    <h3 className="font-semibold text-gray-900">{field.fieldName}</h3>
                    <p className="text-sm text-gray-600">Farmer: {field.farmer} | Crop: {field.crop}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-4 mt-4 lg:mt-0">
                  <span className={`text-lg font-bold ${getHealthScoreColor(field.healthScore)}`}>
                    {field.healthScore}% Health
                  </span>
                  <button className="text-emerald-600 hover:text-emerald-700 text-sm font-medium">
                    View Details
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
                <div>
                  <p className="text-sm text-gray-600">Planting Date</p>
                  <p className="font-medium">{field.plantingDate}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Current Stage</p>
                  <p className="font-medium">{field.currentStage}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Expected Harvest</p>
                  <p className="font-medium">{field.expectedHarvest}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Yield Forecast</p>
                  <p className="font-bold text-green-600">{field.yieldForecast}</p>
                </div>
              </div>

              {field.issues.length > 0 && (
                <div className="mb-4">
                  <p className="text-sm text-gray-600 mb-2">Current Issues:</p>
                  <div className="space-y-1">
                    {field.issues.map((issue, index) => (
                      <div key={index} className="flex items-center space-x-2 text-sm text-red-700">
                        <AlertTriangle className="w-3 h-3" />
                        <span>{issue}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div className="bg-emerald-50 p-3 rounded-lg">
                <p className="text-sm text-emerald-600 mb-1">Last Monitored:</p>
                <p className="text-sm text-emerald-800">{field.lastMonitored}</p>
              </div>
            </div>
          ))}
        </div>
      )}

      {activeTab === 'weather' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {weatherData.map((weather, index) => (
            <div key={index} className="bg-white rounded-xl shadow-sm border p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center space-x-2">
                  <MapPin className="w-5 h-5 text-emerald-500" />
                  <h3 className="font-semibold text-gray-900">{weather.location}</h3>
                </div>
                <span className="text-sm text-gray-500">{weather.forecast}</span>
              </div>

              <div className="space-y-3 mb-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <Thermometer className="w-4 h-4 text-red-500" />
                    <span className="text-sm text-gray-600">Temperature</span>
                  </div>
                  <span className="font-medium">{weather.temperature}</span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <Droplets className="w-4 h-4 text-blue-500" />
                    <span className="text-sm text-gray-600">Humidity</span>
                  </div>
                  <span className="font-medium">{weather.humidity}</span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <Droplets className="w-4 h-4 text-blue-500" />
                    <span className="text-sm text-gray-600">Rainfall</span>
                  </div>
                  <span className="font-medium">{weather.rainfall}</span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <Wind className="w-4 h-4 text-gray-500" />
                    <span className="text-sm text-gray-600">Wind Speed</span>
                  </div>
                  <span className="font-medium">{weather.windSpeed}</span>
                </div>
              </div>

              {weather.alerts.length > 0 && (
                <div className="bg-yellow-50 p-3 rounded-lg">
                  <p className="text-sm text-yellow-600 mb-1">Weather Alerts:</p>
                  <div className="space-y-1">
                    {weather.alerts.map((alert, alertIndex) => (
                      <div key={alertIndex} className="flex items-center space-x-2 text-sm text-yellow-700">
                        <AlertTriangle className="w-3 h-3" />
                        <span>{alert}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default FieldMonitoring;