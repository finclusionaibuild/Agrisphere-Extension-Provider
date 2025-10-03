import React from 'react';
import { Star, TrendingUp, Shield, CheckCircle, AlertCircle, Clock, Award } from 'lucide-react';

const CreditRatings = () => {
  const creditScore = {
    score: 742,
    rating: 'Good',
    maxScore: 850,
    lastUpdated: '2024-01-15',
    change: '+23',
    trend: 'up'
  };

  const scoreFactors = [
    {
      factor: 'Payment History',
      impact: 'High',
      score: 85,
      status: 'good',
      description: 'Consistent on-time payments'
    },
    {
      factor: 'Credit Utilization',
      impact: 'High',
      score: 72,
      status: 'fair',
      description: 'Using 72% of available credit'
    },
    {
      factor: 'Length of Credit History',
      impact: 'Medium',
      score: 68,
      status: 'fair',
      description: '2.5 years average account age'
    },
    {
      factor: 'Credit Mix',
      impact: 'Low',
      score: 78,
      status: 'good',
      description: 'Good variety of credit types'
    },
    {
      factor: 'New Credit',
      impact: 'Low',
      score: 82,
      status: 'good',
      description: 'Responsible new credit applications'
    }
  ];

  const creditHistory = [
    {
      date: '2024-01-15',
      score: 742,
      change: '+23',
      event: 'Loan payment recorded'
    },
    {
      date: '2023-12-15',
      score: 719,
      change: '+12',
      event: 'Credit utilization improved'
    },
    {
      date: '2023-11-15',
      score: 707,
      change: '-8',
      event: 'New loan application'
    },
    {
      date: '2023-10-15',
      score: 715,
      change: '+15',
      event: 'On-time payment streak'
    },
    {
      date: '2023-09-15',
      score: 700,
      change: '+5',
      event: 'Account age milestone'
    }
  ];

  const recommendations = [
    {
      title: 'Reduce Credit Utilization',
      description: 'Pay down existing balances to below 30% of credit limits',
      impact: 'High',
      timeframe: '1-2 months',
      potentialIncrease: '+25 points'
    },
    {
      title: 'Set Up Automatic Payments',
      description: 'Ensure all payments are made on time to maintain payment history',
      impact: 'High',
      timeframe: 'Immediate',
      potentialIncrease: '+15 points'
    },
    {
      title: 'Keep Old Accounts Open',
      description: 'Maintain older credit accounts to improve credit history length',
      impact: 'Medium',
      timeframe: '6+ months',
      potentialIncrease: '+10 points'
    }
  ];

  const lenderOffers = [
    {
      lender: 'AgriBank Nigeria',
      product: 'Farm Equipment Loan',
      amount: '₦2,000,000',
      rate: '10.5%',
      term: '24 months',
      preApproved: true,
      requirements: 'Minimal documentation required'
    },
    {
      lender: 'Microfinance Plus',
      product: 'Working Capital Loan',
      amount: '₦500,000',
      rate: '12%',
      term: '12 months',
      preApproved: true,
      requirements: 'Income verification needed'
    },
    {
      lender: 'Rural Development Bank',
      product: 'Land Purchase Loan',
      amount: '₦5,000,000',
      rate: '9.5%',
      term: '60 months',
      preApproved: false,
      requirements: 'Collateral and guarantor required'
    }
  ];

  const getScoreColor = (score: number) => {
    if (score >= 750) return 'text-green-600';
    if (score >= 650) return 'text-blue-600';
    if (score >= 550) return 'text-yellow-600';
    return 'text-red-600';
  };

  const getScoreBgColor = (score: number) => {
    if (score >= 750) return 'bg-green-500';
    if (score >= 650) return 'bg-blue-500';
    if (score >= 550) return 'bg-yellow-500';
    return 'bg-red-500';
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'good':
        return <CheckCircle className="w-4 h-4 text-green-500" />;
      case 'fair':
        return <AlertCircle className="w-4 h-4 text-yellow-500" />;
      case 'poor':
        return <AlertCircle className="w-4 h-4 text-red-500" />;
      default:
        return <Clock className="w-4 h-4 text-gray-500" />;
    }
  };

  const getImpactColor = (impact: string) => {
    switch (impact) {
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
      {/* Header */}
      <div className="bg-white rounded-xl p-6 shadow-sm border">
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold text-gray-900 mb-2">Credit Ratings</h1>
            <p className="text-gray-600">Monitor your credit score and financial health</p>
          </div>
          <button className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors mt-4 md:mt-0">
            Request Credit Report
          </button>
        </div>

        {/* Credit Score Display */}
        <div className="bg-gradient-to-r from-blue-50 to-green-50 rounded-xl p-6 mb-6">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <div className="text-center md:text-left mb-4 md:mb-0">
              <div className="flex items-center justify-center md:justify-start space-x-2 mb-2">
                <Star className="w-6 h-6 text-yellow-500 fill-current" />
                <h2 className="text-2xl font-bold text-gray-900">Your Credit Score</h2>
              </div>
              <div className="flex items-center justify-center md:justify-start space-x-4">
                <span className={`text-5xl font-bold ${getScoreColor(creditScore.score)}`}>
                  {creditScore.score}
                </span>
                <div>
                  <p className="text-lg font-semibold text-gray-700">{creditScore.rating}</p>
                  <p className="text-sm text-gray-500">out of {creditScore.maxScore}</p>
                </div>
              </div>
              <div className="flex items-center justify-center md:justify-start space-x-2 mt-2">
                <TrendingUp className="w-4 h-4 text-green-500" />
                <span className="text-green-600 font-medium">{creditScore.change} points</span>
                <span className="text-gray-500 text-sm">since last month</span>
              </div>
            </div>
            
            <div className="text-center">
              <div className="relative w-32 h-32">
                <svg className="w-32 h-32 transform -rotate-90" viewBox="0 0 36 36">
                  <path
                    d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                    fill="none"
                    stroke="#e5e7eb"
                    strokeWidth="2"
                  />
                  <path
                    d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeDasharray={`${(creditScore.score / creditScore.maxScore) * 100}, 100`}
                    className={getScoreColor(creditScore.score)}
                  />
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-sm font-medium text-gray-600">
                    {Math.round((creditScore.score / creditScore.maxScore) * 100)}%
                  </span>
                </div>
              </div>
              <p className="text-xs text-gray-500 mt-2">Last updated: {creditScore.lastUpdated}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Score Factors */}
      <div className="bg-white rounded-xl p-6 shadow-sm border">
        <h3 className="text-lg font-semibold mb-4 flex items-center">
          <Shield className="w-5 h-5 mr-2 text-blue-500" />
          Credit Score Factors
        </h3>
        <div className="space-y-4">
          {scoreFactors.map((factor, index) => (
            <div key={index} className="border border-gray-200 rounded-lg p-4">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center space-x-3">
                  {getStatusIcon(factor.status)}
                  <span className="font-medium text-gray-900">{factor.factor}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <span className={`px-2 py-1 rounded text-xs font-medium ${getImpactColor(factor.impact)}`}>
                    {factor.impact} Impact
                  </span>
                  <span className="font-bold text-gray-900">{factor.score}%</span>
                </div>
              </div>
              <p className="text-sm text-gray-600 mb-2">{factor.description}</p>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div 
                  className={`h-2 rounded-full transition-all duration-300 ${getScoreBgColor(factor.score * 10)}`}
                  style={{ width: `${factor.score}%` }}
                ></div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Credit History and Recommendations */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Credit History */}
        <div className="bg-white rounded-xl p-6 shadow-sm border">
          <h3 className="text-lg font-semibold mb-4 flex items-center">
            <TrendingUp className="w-5 h-5 mr-2 text-green-500" />
            Credit History
          </h3>
          <div className="space-y-3">
            {creditHistory.map((entry, index) => (
              <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div>
                  <p className="font-medium text-gray-900">{entry.score}</p>
                  <p className="text-sm text-gray-600">{entry.date}</p>
                </div>
                <div className="text-right">
                  <p className={`font-medium ${
                    entry.change.startsWith('+') ? 'text-green-600' : 'text-red-600'
                  }`}>
                    {entry.change}
                  </p>
                  <p className="text-xs text-gray-500">{entry.event}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recommendations */}
        <div className="bg-white rounded-xl p-6 shadow-sm border">
          <h3 className="text-lg font-semibold mb-4 flex items-center">
            <Award className="w-5 h-5 mr-2 text-purple-500" />
            Improvement Recommendations
          </h3>
          <div className="space-y-4">
            {recommendations.map((rec, index) => (
              <div key={index} className="border border-gray-200 rounded-lg p-4">
                <div className="flex items-start justify-between mb-2">
                  <h4 className="font-medium text-gray-900">{rec.title}</h4>
                  <span className={`px-2 py-1 rounded text-xs font-medium ${getImpactColor(rec.impact)}`}>
                    {rec.impact}
                  </span>
                </div>
                <p className="text-sm text-gray-600 mb-3">{rec.description}</p>
                <div className="flex justify-between text-xs text-gray-500">
                  <span>Timeframe: {rec.timeframe}</span>
                  <span className="font-medium text-green-600">{rec.potentialIncrease}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Lender Offers */}
      <div className="bg-white rounded-xl p-6 shadow-sm border">
        <h3 className="text-lg font-semibold mb-4">Pre-Qualified Loan Offers</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {lenderOffers.map((offer, index) => (
            <div key={index} className="border border-gray-200 rounded-lg p-4">
              <div className="flex items-center justify-between mb-3">
                <h4 className="font-medium text-gray-900">{offer.lender}</h4>
                {offer.preApproved && (
                  <span className="px-2 py-1 bg-green-100 text-green-700 rounded text-xs font-medium">
                    Pre-Approved
                  </span>
                )}
              </div>
              
              <div className="space-y-2 mb-4">
                <p className="font-semibold text-gray-900">{offer.product}</p>
                <div className="grid grid-cols-2 gap-2 text-sm">
                  <div>
                    <span className="text-gray-600">Amount:</span>
                    <p className="font-medium">{offer.amount}</p>
                  </div>
                  <div>
                    <span className="text-gray-600">Rate:</span>
                    <p className="font-medium">{offer.rate}</p>
                  </div>
                  <div>
                    <span className="text-gray-600">Term:</span>
                    <p className="font-medium">{offer.term}</p>
                  </div>
                </div>
              </div>
              
              <p className="text-xs text-gray-500 mb-3">{offer.requirements}</p>
              
              <button className={`w-full py-2 px-3 rounded-lg font-medium transition-colors text-sm ${
                offer.preApproved
                  ? 'bg-green-600 text-white hover:bg-green-700'
                  : 'border border-gray-300 text-gray-700 hover:bg-gray-50'
              }`}>
                {offer.preApproved ? 'Apply Now' : 'Learn More'}
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CreditRatings;