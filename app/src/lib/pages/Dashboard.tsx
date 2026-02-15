import React from 'react';
import { TrendingUp, TrendingDown, Wallet, Calendar } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { useDashboard } from '@/hooks/useDashboard';
import { formatRupiah, formatShortDate, getShortMonthName } from '@/utils/formatters';
import { LineChart } from '@/components/charts/LineChart';
import { BarChart } from '@/components/charts/BarChart';
import { PieChart } from '@/components/charts/PieChart';
import { Link } from 'react-router-dom';

const StatCard: React.FC<{
  title: string;
  value: string;
  icon: React.ReactNode;
  trend?: 'up' | 'down' | 'neutral';
  subtitle?: string;
}> = ({ title, value, icon, trend = 'neutral', subtitle }) => (
  <Card>
    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
      <CardTitle className="text-sm font-medium text-muted-foreground">
        {title}
      </CardTitle>
      <div className={`p-2 rounded-lg ${
        trend === 'up' ? 'bg-green-100 text-green-600' :
        trend === 'down' ? 'bg-red-100 text-red-600' :
        'bg-[#A67C52]/10 text-[#A67C52]'
      }`}>
        {icon}
      </div>
    </CardHeader>
    <CardContent>
      <div className="text-2xl font-bold">{value}</div>
      {subtitle && (
        <p className="text-xs text-muted-foreground mt-1">{subtitle}</p>
      )}
    </CardContent>
  </Card>
);

export const Dashboard: React.FC = () => {
  const { stats, isLoading, error } = useDashboard();

  if (isLoading) {
    return (
      <div className="container py-6 space-y-6">
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3].map((i) => (
            <Skeleton key={i} className="h-32" />
          ))}
        </div>
        <Skeleton className="h-80" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="container py-6">
        <Card className="p-8 text-center">
          <p className="text-red-500">{error}</p>
          <Button 
            onClick={() => window.location.reload()} 
            className="mt-4 bg-[#A67C52] hover:bg-[#8B6914]"
          >
            Coba Lagi
          </Button>
        </Card>
      </div>
    );
  }

  const monthlyChartData = stats?.monthlyChart.map((item) => ({
    name: getShortMonthName(parseInt(item.month.split('-')[1])),
    income: item.income,
    expense: item.expense,
  })) || [];

  const last7DaysData = stats?.last7Days.map((item) => ({
    name: formatShortDate(item.date),
    income: item.income,
    expense: item.expense,
  })) || [];

  const categoryData = stats?.categoryBreakdown.map((item) => ({
    name: item.category,
    value: item.total,
    color: item.type === 'income' ? '#22C55E' : '#EF4444',
  })) || [];

  return (
    <div className="container py-6 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Dashboard</h1>
          <p className="text-muted-foreground">
            Ringkasan keuangan Anda
          </p>
        </div>
        <div className="flex gap-2">
          <Button asChild variant="outline">
            <Link to="/calendar">
              <Calendar className="mr-2 h-4 w-4" />
              Kalender
            </Link>
          </Button>
          <Button asChild className="bg-[#A67C52] hover:bg-[#8B6914]">
            <Link to="/transactions">
              <Wallet className="mr-2 h-4 w-4" />
              Transaksi
            </Link>
          </Button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        <StatCard
          title="Total Saldo"
          value={formatRupiah(stats?.balance || 0)}
          icon={<Wallet className="h-4 w-4" />}
          subtitle="Saldo keseluruhan"
        />
        <StatCard
          title="Pemasukan Bulan Ini"
          value={formatRupiah(stats?.monthlyIncome || 0)}
          icon={<TrendingUp className="h-4 w-4" />}
          trend="up"
          subtitle="Bulan berjalan"
        />
        <StatCard
          title="Pengeluaran Bulan Ini"
          value={formatRupiah(stats?.monthlyExpense || 0)}
          icon={<TrendingDown className="h-4 w-4" />}
          trend="down"
          subtitle="Bulan berjalan"
        />
      </div>

      {/* Charts */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Monthly Chart */}
        <Card>
          <CardHeader>
            <CardTitle>Pemasukan vs Pengeluaran</CardTitle>
          </CardHeader>
          <CardContent>
            {monthlyChartData.length > 0 ? (
              <LineChart data={monthlyChartData} />
            ) : (
              <div className="h-[300px] flex items-center justify-center text-muted-foreground">
                Belum ada data
              </div>
            )}
          </CardContent>
        </Card>

        {/* Last 7 Days */}
        <Card>
          <CardHeader>
            <CardTitle>7 Hari Terakhir</CardTitle>
          </CardHeader>
          <CardContent>
            {last7DaysData.length > 0 ? (
              <BarChart 
                data={last7DaysData.map(d => ({
                  name: d.name,
                  value: d.income - d.expense,
                  color: d.income >= d.expense ? '#22C55E' : '#EF4444'
                }))} 
              />
            ) : (
              <div className="h-[250px] flex items-center justify-center text-muted-foreground">
                Belum ada data
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Category Breakdown */}
      <Card>
        <CardHeader>
          <CardTitle>Breakdown Kategori Bulan Ini</CardTitle>
        </CardHeader>
        <CardContent>
          {categoryData.length > 0 ? (
            <PieChart data={categoryData} />
          ) : (
            <div className="h-[250px] flex items-center justify-center text-muted-foreground">
              Belum ada data
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default Dashboard;
