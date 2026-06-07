import React, { useState } from 'react';
import { Card, CardContent, CardHeader } from './Card';
import { Button } from './Button';
import { Badge } from './Badge';
import { Input } from './Input';

interface Milestone {
  id: string;
  name: string;
  targetAmount: number;
  currentAmount: number;
  deadline: string;
  description: string;
  evidence: string;
  status: 'pending' | 'approved' | 'disputed';
}

interface Campaign {
  id: string;
  title: string;
  creator: string;
  description: string;
  targetAmount: number;
  currentAmount: number;
  category: string;
  status: 'active' | 'completed' | 'closed';
  daysLeft: number;
  milestones: Milestone[];
  supporters: number;
}

interface CircleBoostProps {
  campaigns?: Campaign[];
  onCreateCampaign?: (data: any) => void;
  onSupport?: (campaignId: string, amount: number) => void;
  onVote?: (campaignId: string, milestoneId: string, vote: 'approve' | 'dispute') => void;
}

export const CircleBoost: React.FC<CircleBoostProps> = ({
  campaigns = [
    {
      id: '1',
      title: 'Tech Hub Community Center',
      creator: 'John Tech',
      description: 'Building a community tech education center for underprivileged youth',
      targetAmount: 50000,
      currentAmount: 32500,
      category: 'Education',
      status: 'active',
      daysLeft: 45,
      milestones: [
        {
          id: '1-1',
          name: 'Venue Secured',
          targetAmount: 15000,
          currentAmount: 15000,
          deadline: '2024-06-30',
          description: 'Secure the physical venue',
          evidence: 'Lease agreement document',
          status: 'approved',
        },
        {
          id: '1-2',
          name: 'Equipment Purchased',
          targetAmount: 20000,
          currentAmount: 17500,
          deadline: '2024-07-31',
          description: 'Purchase computers and tech equipment',
          evidence: 'Invoices and proof of purchase',
          status: 'pending',
        },
      ],
      supporters: 87,
    },
  ],
  onCreateCampaign,
  onSupport,
}) => {
  const [activeTab, setActiveTab] = useState<'browse' | 'create' | 'my-campaigns'>('browse');
  const [supportAmount, setSupportAmount] = useState('');
  const [createData, setCreateData] = useState({
    title: '',
    description: '',
    targetAmount: '',
    category: '',
    duration: '',
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-start">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">CircleBoost Campaigns</h1>
          <p className="text-gray-400">Community-powered milestone-based crowdfunding</p>
        </div>
        <Button variant="primary" onClick={() => setActiveTab('create')}>
          Start Campaign
        </Button>
      </div>

      {/* Stats */}
      <div className="grid md:grid-cols-4 gap-4">
        <Card variant="default">
          <CardContent className="py-4">
            <p className="text-gray-400 text-sm">Active Campaigns</p>
            <h3 className="text-2xl font-bold text-primary-400">{campaigns.filter(c => c.status === 'active').length}</h3>
          </CardContent>
        </Card>
        <Card variant="default">
          <CardContent className="py-4">
            <p className="text-gray-400 text-sm">Total Funded</p>
            <h3 className="text-2xl font-bold text-accent-success">
              ${campaigns.reduce((sum, c) => sum + c.currentAmount, 0).toLocaleString()}
            </h3>
          </CardContent>
        </Card>
        <Card variant="default">
          <CardContent className="py-4">
            <p className="text-gray-400 text-sm">Total Supporters</p>
            <h3 className="text-2xl font-bold text-accent-mint">
              {campaigns.reduce((sum, c) => sum + c.supporters, 0)}
            </h3>
          </CardContent>
        </Card>
        <Card variant="default">
          <CardContent className="py-4">
            <p className="text-gray-400 text-sm">Success Rate</p>
            <h3 className="text-2xl font-bold text-primary-400">87%</h3>
          </CardContent>
        </Card>
      </div>

      {/* Tab Navigation */}
      <div className="flex gap-2 border-b border-primary-500 border-opacity-20">
        {['browse', 'my-campaigns', 'create'].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab as any)}
            className={`
              px-4 py-3 font-medium text-sm capitalize
              border-b-2 transition-colors
              ${activeTab === tab
                ? 'border-primary-500 text-primary-400'
                : 'border-transparent text-gray-400 hover:text-gray-300'
              }
            `}
          >
            {tab === 'browse' && 'Browse'}
            {tab === 'my-campaigns' && 'My Campaigns'}
            {tab === 'create' && 'Create'}
          </button>
        ))}
      </div>

      {/* Browse Campaigns */}
      {activeTab === 'browse' && (
        <div className="space-y-4">
          {campaigns.map((campaign) => (
            <Card key={campaign.id} hoverable>
              <CardContent className="py-4">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-xl font-semibold text-white">{campaign.title}</h3>
                    <p className="text-sm text-gray-400">by {campaign.creator}</p>
                    <p className="text-sm text-gray-500 mt-1">{campaign.description}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge variant="success">{campaign.status}</Badge>
                    <Badge variant="info">{campaign.daysLeft}d left</Badge>
                  </div>
                </div>

                {/* Funding Progress */}
                <div className="mb-4">
                  <div className="flex justify-between items-center mb-2">
                    <div>
                      <p className="text-2xl font-bold text-primary-400">
                        ${campaign.currentAmount.toLocaleString()}
                      </p>
                      <p className="text-sm text-gray-400">
                        of ${campaign.targetAmount.toLocaleString()} raised
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-lg font-semibold text-accent-mint">
                        {Math.round((campaign.currentAmount / campaign.targetAmount) * 100)}%
                      </p>
                      <p className="text-sm text-gray-400">{campaign.supporters} supporters</p>
                    </div>
                  </div>
                  <div className="h-3 bg-dark-700 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-green transition-all duration-300"
                      style={{ width: `${Math.min(100, (campaign.currentAmount / campaign.targetAmount) * 100)}%` }}
                    ></div>
                  </div>
                </div>

                {/* Milestones */}
                <div className="mb-4 space-y-2">
                  <h4 className="text-sm font-semibold text-gray-300">Milestones</h4>
                  {campaign.milestones.map((milestone) => (
                    <div key={milestone.id} className="bg-dark-800 bg-opacity-50 rounded-lg p-3">
                      <div className="flex justify-between items-start mb-2">
                        <div>
                          <p className="text-sm font-medium text-white">{milestone.name}</p>
                          <p className="text-xs text-gray-500">{milestone.description}</p>
                        </div>
                        <Badge
                          variant={
                            milestone.status === 'approved'
                              ? 'success'
                              : milestone.status === 'disputed'
                              ? 'danger'
                              : 'info'
                          }
                          size="sm"
                        >
                          {milestone.status}
                        </Badge>
                      </div>
                      <div className="text-xs text-gray-400">
                        ${milestone.currentAmount.toLocaleString()} / ${milestone.targetAmount.toLocaleString()}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Support */}
                <div className="flex gap-2">
                  <Input
                    type="number"
                    placeholder="Amount in $"
                    value={supportAmount}
                    onChange={(e) => setSupportAmount(e.target.value)}
                    className="flex-1"
                  />
                  <Button
                    variant="primary"
                    onClick={() => {
                      if (supportAmount) {
                        onSupport?.(campaign.id, parseFloat(supportAmount));
                        setSupportAmount('');
                      }
                    }}
                  >
                    Support
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {/* My Campaigns */}
      {activeTab === 'my-campaigns' && (
        <Card>
          <CardContent className="py-8 text-center">
            <p className="text-gray-400 mb-4">You haven't created any campaigns yet</p>
            <Button variant="secondary" onClick={() => setActiveTab('create')}>
              Create Your First Campaign
            </Button>
          </CardContent>
        </Card>
      )}

      {/* Create Campaign */}
      {activeTab === 'create' && (
        <Card>
          <CardHeader>
            <h2 className="text-xl font-semibold text-white">Launch Campaign</h2>
            <p className="text-gray-400 text-sm mt-1">Create a milestone-based funding campaign</p>
          </CardHeader>
          <CardContent className="space-y-4">
            <Input
              label="Campaign Title"
              placeholder="What are you raising funds for?"
              value={createData.title}
              onChange={(e) => setCreateData({ ...createData, title: e.target.value })}
            />

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Description</label>
              <textarea
                placeholder="Describe your campaign and its impact..."
                className="w-full px-4 py-2.5 rounded-lg bg-dark-700 bg-opacity-50 border-2 border-primary-500 border-opacity-30 text-white placeholder-gray-400 focus:outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-500 resize-none"
                rows={4}
                value={createData.description}
                onChange={(e) => setCreateData({ ...createData, description: e.target.value })}
              />
            </div>

            <Input
              label="Target Amount ($)"
              type="number"
              placeholder="50000"
              value={createData.targetAmount}
              onChange={(e) => setCreateData({ ...createData, targetAmount: e.target.value })}
            />

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Category</label>
              <select
                value={createData.category}
                onChange={(e) => setCreateData({ ...createData, category: e.target.value })}
                className="w-full px-4 py-2.5 rounded-lg bg-dark-700 bg-opacity-50 border-2 border-primary-500 border-opacity-30 text-white focus:border-primary-500"
              >
                <option value="">Select category</option>
                <option value="Education">Education</option>
                <option value="Healthcare">Healthcare</option>
                <option value="Infrastructure">Infrastructure</option>
                <option value="Business">Business</option>
                <option value="Technology">Technology</option>
              </select>
            </div>

            <Input
              label="Campaign Duration (days)"
              type="number"
              placeholder="60"
              value={createData.duration}
              onChange={(e) => setCreateData({ ...createData, duration: e.target.value })}
            />

            <Button variant="primary" size="lg" fullWidth onClick={() => onCreateCampaign?.(createData)}>
              Launch Campaign
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  );
};
