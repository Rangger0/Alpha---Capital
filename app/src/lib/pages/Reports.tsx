import React, { useState } from 'react';
import { Download, FileText, Calendar, TrendingUp, TrendingDown } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useTransactions } from '@/hooks/useTransactions';
import { useDashboard } from '@/hooks/useDashboard';
import { formatRupiah, formatDate, exportToCSV, getMonthName } from '@/utils/formatters';
import { BarChart } from '@/components/charts/BarChart';
import { PieChart } from '@/components/charts/PieChart';

export const Reports: React.FC = () => {
  const [selectedMonth, setSelectedMonth] = useState(new Date().getMonth() + 1);
  const [selectedYear, setSelectedYear] = useState(new Date().getFullYear());

  const { stats, isLoading: statsLoading } = useDashboard();
  
  const startDate = new Date(selectedYear, selectedMonth - 1, 1);
  const endDate = new Date(selectedYear, selectedMonth, 0);
  
  const { transactions, isLoading: transactionsLoading } = useTransactions({
    startDate: startDate.toISOString().split('T')[0],
    endDate: endDate.toISOString().split('T')[0],
    limit: 1000,
  });

  const handleExportCSV = () => {
    if (transactions.length === 0) {
      return;
    }

    const exportData = transactions.map((t) => ({
      Tanggal: t.date,
      Jenis: t.type === 'income' ? 'Pemasukan' : 'Pengeluaran',
      Kategori: t.category,
      Deskripsi: t.description || '',
      Nominal: t.amount,
    }));

    const filename = `laporan-keuangan-${selectedYear}-${String(selectedMonth).padStart(2, '0')}.csv`;
    exportToCSV(exportData, filename);
  };

  const monthlyData = stats?.monthlyChart.map((item) => ({
    name: getMonthName(parseInt(item.month.split('-')[1])),
    value: item.income - item.expense,
    color: item.income >= item.expense ? '#22C55E' : '#EF4444',
  })) || [];

  const categoryData = stats?.categoryBreakdown.map((item) => ({
    name: item.category,
    value: item.total,
    color: item.type === 'income' ? '#22C55E' : '#EF4444',
  })) || [];

  const totalIncome = transactions
    .filter((t) => t.type === 'income')
    .reduce((sum, t) => sum + t.amount, 0);

  const totalExpense = transactions
    .filter((t) => t.type === 'expense')
    .reduce((sum, t) => sum + t.amount, 0);

  const isLoading = statsLoading || transactionsLoading;

  const years = Array.from({ length: 5 }, (_, i) => new Date().getFullYear() - i);
  const months = Array.from({ length: 12 }, (_, i) => i + 1);

  return (
    <div className="container py-6 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Laporan</h1>
          <p className="text-muted-foreground">
            Analisis dan ekspor data keuangan
          </p>
        </div>
        <Button
          variant="outline"
          onClick={handleExportCSV}
          disabled={transactions.length === 0}
        >
          <Download className="mr-2 h-4 w-4" />
          Export CSV
        </Button>
      </div>

      {/* Period Filter */}
      <Card>
        <CardContent className="p-4">
          <div className="flex flex-col sm:flex-row gap-4">
            <Select value={String(selectedMonth)} onValueChange={(v) => setSelectedMonth(Number(v))}>
              <SelectTrigger className="w-full sm:w-[180px]">
                <Calendar className="mr-2 h-4 w-4" />
                <SelectValue placeholder="Pilih Bulan" />
              </SelectTrigger>
              <SelectContent>
                {months.map((m) => (
                  <SelectItem key={m} value={String(m)}>
                    {getMonthName(m)}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select value={String(selectedYear)} onValueChange={(v) => setSelectedYear(Number(v))}>
              <SelectTrigger className="w-full sm:w-[140px]">
                <SelectValue placeholder="Pilih Tahun" />
              </SelectTrigger>
              <SelectContent>
                {years.map((y) => (
                  <SelectItem key={y} value={String(y)}>
                    {y}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Summary Cards */}
      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Total Pemasukan
            </CardTitle>
            <div className="p-2 rounded-lg bg-green-100 text-green-600">
              <TrendingUp className="h-4 w-4" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">
              {isLoading ? <Skeleton className="h-8 w-32" /> : formatRupiah(totalIncome)}
            </div>
            <p className="text-xs text-muted-foreground mt-1">
              {getMonthName(selectedMonth)} {selectedYear}
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Total Pengeluaran
            </CardTitle>
            <div className="p-2 rounded-lg bg-red-100 text-red-600">
              <TrendingDown className="h-4 w-4" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">
              {isLoading ? <Skeleton className="h-8 w-32" /> : formatRupiah(totalExpense)}
            </div>
            <p className="text-xs text-muted-foreground mt-1">
              {getMonthName(selectedMonth)} {selectedYear}
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Selisih
            </CardTitle>
            <div className={`p-2 rounded-lg ${
              totalIncome - totalExpense >= 0 
                ? 'bg-green-100 text-green-600' 
                : 'bg-red-100 text-red-600'
            }`}>
              <FileText className="h-4 w-4" />
            </div>
          </CardHeader>
          <CardContent>
            <div className={`text-2xl font-bold ${
              totalIncome - totalExpense >= 0 ? 'text-green-600' : 'text-red-600'
            }`}>
              {isLoading ? <Skeleton className="h-8 w-32" /> : formatRupiah(totalIncome - totalExpense)}
            </div>
            <p className="text-xs text-muted-foreground mt-1">
              {getMonthName(selectedMonth)} {selectedYear}
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Charts */}
      <Tabs defaultValue="trend" className="space-y-4">
        <TabsList>
          <TabsTrigger value="trend">Tren Bulanan</TabsTrigger>
          <TabsTrigger value="category">Kategori</TabsTrigger>
          <TabsTrigger value="transactions">Daftar Transaksi</TabsTrigger>
        </TabsList>

        <TabsContent value="trend">
          <Card>
            <CardHeader>
              <CardTitle>Tren Keuangan 6 Bulan Terakhir</CardTitle>
            </CardHeader>
            <CardContent>
              {isLoading ? (
                <Skeleton className="h-64" />
              ) : monthlyData.length > 0 ? (
                <BarChart data={monthlyData} />
              ) : (
                <div className="h-64 flex items-center justify-center text-muted-foreground">
                  Belum ada data
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="category">
          <Card>
            <CardHeader>
              <CardTitle>Breakdown Kategori</CardTitle>
            </CardHeader>
            <CardContent>
              {isLoading ? (
                <Skeleton className="h-64" />
              ) : categoryData.length > 0 ? (
                <PieChart data={categoryData} />
              ) : (
                <div className="h-64 flex items-center justify-center text-muted-foreground">
                  Belum ada data
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="transactions">
          <Card>
            <CardHeader>
              <CardTitle>Daftar Transaksi {getMonthName(selectedMonth)} {selectedYear}</CardTitle>
            </CardHeader>
            <CardContent>
              {isLoading ? (
                <div className="space-y-4">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <Skeleton key={i} className="h-16" />
                  ))}
                </div>
              ) : transactions.length === 0 ? (
                <div className="text-center py-12 text-muted-foreground">
                  Tidak ada transaksi pada periode ini
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b">
                        <th className="text-left py-3 px-4 font-medium text-muted-foreground">Tanggal</th>
                        <th className="text-left py-3 px-4 font-medium text-muted-foreground">Kategori</th>
                        <th className="text-left py-3 px-4 font-medium text-muted-foreground">Deskripsi</th>
                        <th className="text-right py-3 px-4 font-medium text-muted-foreground">Nominal</th>
                      </tr>
                    </thead>
                    <tbody>
                      {transactions.map((transaction) => (
                        <tr key={transaction.id} className="border-b hover:bg-muted/50">
                          <td className="py-3 px-4">
                            {formatDate(transaction.date)}
                          </td>
                          <td className="py-3 px-4">
                            <Badge 
                              variant={transaction.type === 'income' ? 'default' : 'destructive'}
                              className={transaction.type === 'income' ? 'bg-green-600' : ''}
                            >
                              {transaction.category}
                            </Badge>
                          </td>
                          <td className="py-3 px-4 text-muted-foreground">
                            {transaction.description || '-'}
                          </td>
                          <td className={`py-3 px-4 text-right font-medium ${
                            transaction.type === 'income' ? 'text-green-600' : 'text-red-600'
                          }`}>
                            {transaction.type === 'income' ? '+' : '-'}
                            {formatRupiah(transaction.amount)}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default Reports;
