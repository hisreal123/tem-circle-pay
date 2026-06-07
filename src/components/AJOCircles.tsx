import React, { useState } from 'react';
import { Card, CardContent, CardHeader } from './Card';
import { Button } from './Button';
import { Badge } from './Badge';
import { Input } from './Input';

interface CircleMember {
  address: string;
  name: string;
  status: 'active' | 'pending' | 'inactive';
  contributionAmount: number;
  payoutReceived: boolean;
}

interface AJOCircle {
  id: string;
  name: string;
  description: string;
  contributionAmount: number;
  cycle: number;
  totalRounds: number;
  members: CircleMember[];
  nextPayoutDate: string;
  status: 'active' | 'completed' | 'pending';
}

interface AJOCirclesProps {
  circles?: AJOCircle[];
  onCreateCircle?: (data: any) => void;
  onJoinCircle?: (circleId: string) => void;
}

export const AJOCircles: React.FC<AJOCirclesProps> = ({
  circles = [
    {
      id: '1',
      name: 'Community Fund',
      description: 'Monthly savings circle for community development',
      contributionAmount: 100,
      cycle: 2,
      totalRounds: 5,
      members: [
        { address: '9eoG...KpmX', name: 'You', status: 'active', contributionAmount: 100, payoutReceived: true },
        { address: '7xkL...QwYZ', name: 'John', status: 'active', contributionAmount: 100, payoutReceived: false },
        { address: '4mNb...RsTu', name: 'Alice', status: 'active', contributionAmount: 100, payoutReceived: false },
      ],
      nextPayoutDate: '2024-07-15',
      status: 'active',
    },
  ],
  onCreateCircle,
  onJoinCircle,
}) => {
  const [activeTab, setActiveTab] = useState<'browse' | 'manage' | 'create'>('browse');
  const [createData, setCreateData] = useState({
    name: '',
    description: '',
    contributionAmount: '',
    totalRounds: '',
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-start">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">AJO Circles</h1>
          <p className="text-gray-400">Participate in rotational savings circles</p>
        </div>
        <Button variant="primary" onClick={() => setActiveTab('create')}>
          Create Circle
        </Button>
      </div>

      {/* Tab Navigation */}
      <div className="flex gap-2 border-b border-primary-500 border-opacity-20">
        {['browse', 'manage', 'create'].map((tab) => (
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
            {tab === 'browse' && 'Browse Circles'}
            {tab === 'manage' && 'My Circles'}
            {tab === 'create' && 'Create New'}
          </button>
        ))}
      </div>

      {/* Browse Circles */}
      {activeTab === 'browse' && (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {circles.map((circle) => (
            <Card key={circle.id} hoverable>
              <CardHeader className="pb-3">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="text-lg font-semibold text-white">{circle.name}</h3>
                    <p className="text-sm text-gray-400 mt-1">{circle.description}</p>
                  </div>
                  <Badge variant="success">{circle.status}</Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-xs text-gray-500 uppercase tracking-wider">Contribution</p>
                    <p className="text-lg font-semibold text-primary-400">${circle.contributionAmount}</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 uppercase tracking-wider">Members</p>
                    <p className="text-lg font-semibold text-white">{circle.members.length}</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 uppercase tracking-wider">Round</p>
                    <p className="text-lg font-semibold text-white">{circle.cycle}/{circle.totalRounds}</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 uppercase tracking-wider">Next Payout</p>
                    <p className="text-sm font-semibold text-primary-400">{circle.nextPayoutDate}</p>
                  </div>
                </div>

                {/* Members Preview */}
                <div>
                  <p className="text-xs text-gray-500 uppercase tracking-wider mb-2">Members</p>
                  <div className="flex -space-x-2">
                    {circle.members.slice(0, 3).map((member, idx) => (
                      <div
                        key={idx}
                        className="w-8 h-8 rounded-full bg-gradient-green flex items-center justify-center text-xs font-bold text-white border-2 border-dark-800"
                        title={member.name}
                      >
                        {member.name[0]}
                      </div>
                    ))}
                    {circle.members.length > 3 && (
                      <div className="w-8 h-8 rounded-full bg-gray-700 flex items-center justify-center text-xs font-bold text-white border-2 border-dark-800">
                        +{circle.members.length - 3}
                      </div>
                    )}
                  </div>
                </div>

                <Button variant="secondary" size="md" fullWidth onClick={() => onJoinCircle?.(circle.id)}>
                  Join Circle
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {/* Manage Circles */}
      {activeTab === 'manage' && (
        <div className="space-y-4">
          {circles.map((circle) => (
            <Card key={circle.id}>
              <CardContent className="py-4">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-lg font-semibold text-white">{circle.name}</h3>
                    <p className="text-sm text-gray-400">{circle.members.length} members</p>
                  </div>
                  <Badge variant="success">Round {circle.cycle}/{circle.totalRounds}</Badge>
                </div>

                {/* Progress */}
                <div className="mb-4">
                  <div className="flex justify-between mb-2">
                    <p className="text-xs text-gray-400">Progress</p>
                    <p className="text-xs text-gray-400">{Math.round((circle.cycle / circle.totalRounds) * 100)}%</p>
                  </div>
                  <div className="h-2 bg-dark-700 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-green transition-all duration-300"
                      style={{ width: `${(circle.cycle / circle.totalRounds) * 100}%` }}
                    ></div>
                  </div>
                </div>

                {/* Members List */}
                <div className="space-y-2 mb-4">
                  {circle.members.map((member) => (
                    <div key={member.address} className="flex items-center justify-between text-sm">
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-full bg-primary-500 bg-opacity-20 flex items-center justify-center text-xs font-bold text-primary-400">
                          {member.name[0]}
                        </div>
                        <span className="text-white">{member.name}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-primary-400 font-mono">${member.contributionAmount}</span>
                        {member.payoutReceived && (
                          <Badge variant="success" size="sm">
                            ✓ Paid
                          </Badge>
                        )}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <Button variant="secondary" size="sm">
                    View Details
                  </Button>
                  <Button variant="primary" size="sm">
                    Contribute
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {/* Create Circle */}
      {activeTab === 'create' && (
        <Card>
          <CardHeader>
            <h2 className="text-xl font-semibold text-white">Create New Circle</h2>
          </CardHeader>
          <CardContent className="space-y-4">
            <Input
              label="Circle Name"
              placeholder="e.g., Community Fund"
              value={createData.name}
              onChange={(e) => setCreateData({ ...createData, name: e.target.value })}
            />

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Description</label>
              <textarea
                placeholder="Describe the purpose of this circle..."
                className="w-full px-4 py-2.5 rounded-lg bg-dark-700 bg-opacity-50 border-2 border-primary-500 border-opacity-30 text-white placeholder-gray-400 focus:outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-500 resize-none"
                rows={3}
                value={createData.description}
                onChange={(e) => setCreateData({ ...createData, description: e.target.value })}
              />
            </div>

            <Input
              label="Contribution Amount ($)"
              type="number"
              placeholder="100.00"
              value={createData.contributionAmount}
              onChange={(e) => setCreateData({ ...createData, contributionAmount: e.target.value })}
            />

            <Input
              label="Total Rounds"
              type="number"
              placeholder="5"
              value={createData.totalRounds}
              onChange={(e) => setCreateData({ ...createData, totalRounds: e.target.value })}
            />

            <div className="bg-primary-500 bg-opacity-10 border border-primary-500 border-opacity-30 rounded-lg p-4">
              <p className="text-sm text-gray-300">
                <span className="font-medium">Total Cycle Duration:</span>{' '}
                <span className="text-primary-400">{createData.totalRounds} months</span>
              </p>
            </div>

            <Button variant="primary" size="lg" fullWidth onClick={() => onCreateCircle?.(createData)}>
              Create Circle
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  );
};
