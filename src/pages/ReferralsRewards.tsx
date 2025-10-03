import React, { useState } from 'react';
import { Gift, Users, Share2, Trophy, Copy, Check, Star, TrendingUp, Award, DollarSign } from 'lucide-react';

const ReferralsRewards = () => {
  const [activeTab, setActiveTab] = useState('overview');
  const [copied, setCopied] = useState(false);

  const referralCode = 'SARAH2024EXT';
  const referralLink = `https://greentrade.com/join?ref=${referralCode}`;

  const stats = {
    totalReferrals: 18,
    activeReferrals: 14,
    totalEarnings: '₦125,000',
    pendingRewards: '₦35,000',
    currentRank: 'Gold',
    nextRank: 'Platinum'
  };

  const myReferrals = [
    {
      id: 'REF-001',
      name: 'Michael Okonkwo',
      email: 'michael@extension.com',
      joinDate: '2024-01-12',
      status: 'active',
      earnings: '₦15,000',
      level: 'Premium',
      activities: 28
    },
    {
      id: 'REF-002',
      name: 'Grace Adeyemi',
      email: 'grace@extension.com',
      joinDate: '2024-01-10',
      status: 'active',
      earnings: '₦12,000',
      level: 'Premium',
      activities: 22
    },
    {
      id: 'REF-003',
      name: 'Ibrahim Musa',
      email: 'ibrahim@extension.com',
      joinDate: '2024-01-08',
      status: 'inactive',
      earnings: '₦5,000',
      level: 'Basic',
      activities: 6
    }
  ];

  const leaderboard = [
    {
      rank: 1,
      name: 'Dr. James Okoro',
      referrals: 52,
      earnings: '₦285,000',
      badge: 'Diamond'
    },
    {
      rank: 2,
      name: 'Patricia Adeola',
      referrals: 38,
      earnings: '₦198,000',
      badge: 'Platinum'
    },
    {
      rank: 3,
      name: 'Dr. Sarah Okonkwo',
      referrals: 18,
      earnings: '₦125,000',
      badge: 'Gold'
    },
    {
      rank: 4,
      name: 'Emmanuel Bello',
      referrals: 14,
      earnings: '₦88,000',
      badge: 'Silver'
    },
    {
      rank: 5,
      name: 'Victoria Nnamdi',
      referrals: 10,
      earnings: '₦62,000',
      badge: 'Silver'
    }
  ];

  const rewards = [
    {
      id: 'RWD-001',
      type: 'referral_bonus',
      description: 'Referral bonus for Michael Okonkwo',
      amount: '₦15,000',
      date: '2024-01-18',
      status: 'paid'
    },
    {
      id: 'RWD-002',
      type: 'milestone_bonus',
      description: '15 referrals milestone bonus',
      amount: '₦25,000',
      date: '2024-01-15',
      status: 'paid'
    },
    {
      id: 'RWD-003',
      type: 'referral_bonus',
      description: 'Referral bonus for Grace Adeyemi',
      amount: '₦12,000',
      date: '2024-01-12',
      status: 'pending'
    }
  ];

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active':
        return 'bg-green-100 text-green-700';
      case 'inactive':
        return 'bg-gray-100 text-gray-700';
      case 'pending':
        return 'bg-yellow-100 text-yellow-700';
      case 'paid':
        return 'bg-green-100 text-green-700';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  const getBadgeColor = (badge: string) => {
    switch (badge) {
      case 'Diamond':
        return 'bg-purple-100 text-purple-700';
      case 'Platinum':
        return 'bg-gray-100 text-gray-700';
      case 'Gold':
        return 'bg-yellow-100 text-yellow-700';
      case 'Silver':
        return 'bg-gray-100 text-gray-600';
      case 'Bronze':
        return 'bg-orange-100 text-orange-700';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  const getRankProgress = () => {
    const rankRequirements = {
      Bronze: 5,
      Silver: 10,
      Gold: 25,
      Platinum: 50,
      Diamond: 100
    };

    const currentRequirement = rankRequirements[stats.nextRank as keyof typeof rankRequirements];
    return (stats.totalReferrals / currentRequirement) * 100;
  };

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-xl p-6 shadow-sm border">
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold text-gray-900 mb-2">Referrals & Rewards</h1>
            <p className="text-gray-600">Invite fellow extension providers and earn rewards</p>
          </div>
          <button className="bg-emerald-600 text-white px-4 py-2 rounded-lg hover:bg-emerald-700 transition-colors mt-4 md:mt-0">
            Invite Providers
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          <div className="bg-blue-50 p-4 rounded-lg">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-blue-600">Total Referrals</p>
                <p className="text-2xl font-bold text-blue-700">{stats.totalReferrals}</p>
              </div>
              <Users className="w-8 h-8 text-blue-500" />
            </div>
          </div>
          <div className="bg-green-50 p-4 rounded-lg">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-green-600">Total Earnings</p>
                <p className="text-2xl font-bold text-green-700">{stats.totalEarnings}</p>
              </div>
              <DollarSign className="w-8 h-8 text-green-500" />
            </div>
          </div>
          <div className="bg-purple-50 p-4 rounded-lg">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-purple-600">Current Rank</p>
                <p className="text-2xl font-bold text-purple-700">{stats.currentRank}</p>
              </div>
              <Trophy className="w-8 h-8 text-purple-500" />
            </div>
          </div>
          <div className="bg-yellow-50 p-4 rounded-lg">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-yellow-600">Pending Rewards</p>
                <p className="text-2xl font-bold text-yellow-700">{stats.pendingRewards}</p>
              </div>
              <Gift className="w-8 h-8 text-yellow-500" />
            </div>
          </div>
        </div>

        <div className="flex space-x-1 bg-gray-100 p-1 rounded-lg">
          <button
            onClick={() => setActiveTab('overview')}
            className={`flex-1 py-2 px-4 rounded-md text-sm font-medium transition-colors ${
              activeTab === 'overview'
                ? 'bg-white text-gray-900 shadow-sm'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            Overview
          </button>
          <button
            onClick={() => setActiveTab('referrals')}
            className={`flex-1 py-2 px-4 rounded-md text-sm font-medium transition-colors ${
              activeTab === 'referrals'
                ? 'bg-white text-gray-900 shadow-sm'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            My Referrals
          </button>
          <button
            onClick={() => setActiveTab('leaderboard')}
            className={`flex-1 py-2 px-4 rounded-md text-sm font-medium transition-colors ${
              activeTab === 'leaderboard'
                ? 'bg-white text-gray-900 shadow-sm'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            Leaderboard
          </button>
          <button
            onClick={() => setActiveTab('rewards')}
            className={`flex-1 py-2 px-4 rounded-md text-sm font-medium transition-colors ${
              activeTab === 'rewards'
                ? 'bg-white text-gray-900 shadow-sm'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            Rewards History
          </button>
        </div>
      </div>

      {activeTab === 'overview' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white rounded-xl p-6 shadow-sm border">
            <h3 className="text-lg font-semibold mb-4 flex items-center">
              <Share2 className="w-5 h-5 mr-2 text-emerald-500" />
              Your Referral Link
            </h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Referral Code</label>
                <div className="flex items-center space-x-2">
                  <input
                    type="text"
                    value={referralCode}
                    readOnly
                    className="flex-1 px-3 py-2 border border-gray-300 rounded-lg bg-gray-50"
                  />
                  <button
                    onClick={() => copyToClipboard(referralCode)}
                    className="px-3 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition-colors"
                  >
                    {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                  </button>
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Referral Link</label>
                <div className="flex items-center space-x-2">
                  <input
                    type="text"
                    value={referralLink}
                    readOnly
                    className="flex-1 px-3 py-2 border border-gray-300 rounded-lg bg-gray-50 text-sm"
                  />
                  <button
                    onClick={() => copyToClipboard(referralLink)}
                    className="px-3 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition-colors"
                  >
                    {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                  </button>
                </div>
              </div>
              <div className="flex space-x-2">
                <button className="flex-1 bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors text-sm">
                  Share on WhatsApp
                </button>
                <button className="flex-1 bg-emerald-600 text-white py-2 px-4 rounded-lg hover:bg-emerald-700 transition-colors text-sm">
                  Share via Email
                </button>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-sm border">
            <h3 className="text-lg font-semibold mb-4 flex items-center">
              <Trophy className="w-5 h-5 mr-2 text-purple-500" />
              Rank Progress
            </h3>
            <div className="space-y-4">
              <div className="text-center">
                <div className="inline-flex items-center space-x-2 mb-2">
                  <Award className="w-6 h-6 text-yellow-500" />
                  <span className="text-lg font-bold text-gray-900">{stats.currentRank}</span>
                </div>
                <p className="text-sm text-gray-600">Current Rank</p>
              </div>

              <div className="mb-4">
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-gray-600">Progress to {stats.nextRank}</span>
                  <span className="font-medium">{stats.totalReferrals} / 50 referrals</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-3">
                  <div
                    className="bg-purple-500 h-3 rounded-full transition-all duration-300"
                    style={{ width: `${getRankProgress()}%` }}
                  ></div>
                </div>
              </div>

              <div className="bg-purple-50 p-4 rounded-lg">
                <h4 className="font-medium text-purple-900 mb-2">Next Rank Benefits:</h4>
                <ul className="text-sm text-purple-700 space-y-1">
                  <li>• Higher commission rates (20%)</li>
                  <li>• Exclusive Platinum events</li>
                  <li>• Premium customer support</li>
                  <li>• Special recognition badge</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="lg:col-span-2 bg-white rounded-xl p-6 shadow-sm border">
            <h3 className="text-lg font-semibold mb-4">How the Referral Program Works</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Share2 className="w-6 h-6 text-blue-600" />
                </div>
                <h4 className="font-medium text-gray-900 mb-2">1. Share Your Link</h4>
                <p className="text-sm text-gray-600">Share your unique referral link with fellow extension providers</p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Users className="w-6 h-6 text-emerald-600" />
                </div>
                <h4 className="font-medium text-gray-900 mb-2">2. They Join</h4>
                <p className="text-sm text-gray-600">When they sign up and become active providers, you both benefit</p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Gift className="w-6 h-6 text-purple-600" />
                </div>
                <h4 className="font-medium text-gray-900 mb-2">3. Earn Rewards</h4>
                <p className="text-sm text-gray-600">Get cash rewards and climb the leaderboard for more benefits</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'referrals' && (
        <div className="bg-white rounded-xl shadow-sm border">
          <div className="p-6 border-b border-gray-200">
            <h3 className="text-lg font-semibold">My Referrals</h3>
            <p className="text-gray-600 text-sm">Extension providers who joined using your referral link</p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="text-left py-3 px-6 font-medium text-gray-900">Name</th>
                  <th className="text-left py-3 px-6 font-medium text-gray-900">Email</th>
                  <th className="text-left py-3 px-6 font-medium text-gray-900">Join Date</th>
                  <th className="text-left py-3 px-6 font-medium text-gray-900">Status</th>
                  <th className="text-left py-3 px-6 font-medium text-gray-900">Level</th>
                  <th className="text-left py-3 px-6 font-medium text-gray-900">Earnings</th>
                  <th className="text-left py-3 px-6 font-medium text-gray-900">Activities</th>
                </tr>
              </thead>
              <tbody>
                {myReferrals.map(referral => (
                  <tr key={referral.id} className="border-b border-gray-100 hover:bg-gray-50">
                    <td className="py-4 px-6 font-medium text-gray-900">{referral.name}</td>
                    <td className="py-4 px-6 text-gray-700">{referral.email}</td>
                    <td className="py-4 px-6 text-gray-700">{referral.joinDate}</td>
                    <td className="py-4 px-6">
                      <span className={`px-2 py-1 rounded text-xs font-medium ${getStatusColor(referral.status)}`}>
                        {referral.status.charAt(0).toUpperCase() + referral.status.slice(1)}
                      </span>
                    </td>
                    <td className="py-4 px-6 text-gray-700">{referral.level}</td>
                    <td className="py-4 px-6 font-bold text-emerald-600">{referral.earnings}</td>
                    <td className="py-4 px-6 text-gray-700">{referral.activities}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {activeTab === 'leaderboard' && (
        <div className="bg-white rounded-xl shadow-sm border">
          <div className="p-6 border-b border-gray-200">
            <h3 className="text-lg font-semibold flex items-center">
              <Trophy className="w-5 h-5 mr-2 text-yellow-500" />
              Referral Leaderboard
            </h3>
            <p className="text-gray-600 text-sm">Top performers in the referral program</p>
          </div>
          <div className="p-6">
            <div className="space-y-4">
              {leaderboard.map(user => (
                <div
                  key={user.rank}
                  className={`flex items-center justify-between p-4 rounded-lg border ${
                    user.name === 'Dr. Sarah Okonkwo' ? 'bg-emerald-50 border-emerald-200' : 'bg-gray-50 border-gray-200'
                  }`}
                >
                  <div className="flex items-center space-x-4">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-white ${
                      user.rank === 1 ? 'bg-yellow-500' :
                      user.rank === 2 ? 'bg-gray-400' :
                      user.rank === 3 ? 'bg-orange-500' : 'bg-gray-300'
                    }`}>
                      {user.rank}
                    </div>
                    <div>
                      <p className="font-medium text-gray-900">{user.name}</p>
                      <div className="flex items-center space-x-2">
                        <span className={`px-2 py-1 rounded text-xs font-medium ${getBadgeColor(user.badge)}`}>
                          {user.badge}
                        </span>
                        {user.name === 'Dr. Sarah Okonkwo' && (
                          <span className="text-xs text-emerald-600 font-medium">(You)</span>
                        )}
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-gray-900">{user.referrals} referrals</p>
                    <p className="text-sm text-emerald-600 font-medium">{user.earnings}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {activeTab === 'rewards' && (
        <div className="bg-white rounded-xl shadow-sm border">
          <div className="p-6 border-b border-gray-200">
            <h3 className="text-lg font-semibold">Rewards History</h3>
            <p className="text-gray-600 text-sm">Track your earnings and reward payments</p>
          </div>
          <div className="divide-y divide-gray-100">
            {rewards.map(reward => (
              <div key={reward.id} className="p-6 hover:bg-gray-50">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <div className={`p-2 rounded-full ${
                      reward.type === 'referral_bonus' ? 'bg-emerald-100' : 'bg-purple-100'
                    }`}>
                      {reward.type === 'referral_bonus' ?
                        <Users className="w-5 h-5 text-emerald-600" /> :
                        <Award className="w-5 h-5 text-purple-600" />
                      }
                    </div>
                    <div>
                      <p className="font-medium text-gray-900">{reward.description}</p>
                      <p className="text-sm text-gray-500">{reward.date}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-emerald-600">{reward.amount}</p>
                    <span className={`px-2 py-1 rounded text-xs font-medium ${getStatusColor(reward.status)}`}>
                      {reward.status.charAt(0).toUpperCase() + reward.status.slice(1)}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default ReferralsRewards;
