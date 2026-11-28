'use client';

import { useState } from 'react';
import { DashboardLayout } from '@/components/layout/dashboard-layout';
import { StatCard } from '@/components/dashboard/stat-card';
import { CostTrendChart } from '@/components/dashboard/cost-trend-chart';
import { ServiceFrequencyChart } from '@/components/dashboard/service-frequency-chart';
import { AlertsPanel } from '@/components/dashboard/alerts-panel';
import { Gauge, Wrench, DollarSign } from 'lucide-react';

export default function DashboardPage() {
  const [stats] = useState({
    total_users: 12,
    total_vehicles: 4,
    total_revenue: 18500,
    partReliabilityData: [],
  });

  const serviceFrequencyData = [
    { type: 'Oil Change', count: 5, fill: '#14b8a6' },
    { type: 'Brake Service', count: 3, fill: '#06b6d4' },
    { type: 'General Inspection', count: 4, fill: '#0891b2' },
  ];

  const costTrendData = [
    { month: 'Sep 2026', y: 2026, m: 8, cost: 4200, services: 2 },
    { month: 'Oct 2026', y: 2026, m: 9, cost: 6800, services: 3 },
    { month: 'Nov 2026', y: 2026, m: 10, cost: 7500, services: 4 },
  ];

  return (
    <DashboardLayout>
      <div className="mb-8 fade-in">
        <h1 className="text-4xl font-bold text-foreground mb-2">Dashboard</h1>
        <p className="text-muted-foreground">
          Welcome back, <strong className="text-accent">Nandan U</strong>!
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8 slide-in">
        <StatCard title="Total Vehicles" value={stats.total_vehicles} description="Active in fleet" icon={Gauge} />
        <StatCard title="Total Services" value={12} description="Records logged" icon={Wrench} />
        <StatCard title="Total Spending" value={`₹${stats.total_revenue.toLocaleString()}`} description="Cumulative cost" icon={DollarSign} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8 slide-in">
        <CostTrendChart data={costTrendData} />
        <ServiceFrequencyChart data={serviceFrequencyData} />
      </div>

      <AlertsPanel />
    </DashboardLayout>
  );
}