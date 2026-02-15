import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Plus, Wallet } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { useCalendarData } from '@/hooks/useDashboard';
import { TransactionForm } from '@/components/forms/TransactionForm';
import { formatRupiah, formatDate, getMonthName } from '@/utils/formatters';
import api from '@/services/api';
import { toast } from 'sonner';
import type { Transaction } from '@/types';

export const CalendarPage: React.FC = () => {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [dateTransactions, setDateTransactions] = useState<Transaction[]>([]);
  const [isLoadingTransactions, setIsLoadingTransactions] = useState(false);

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth() + 1;

  const { data: calendarData, isLoading, refetch } = useCalendarData(year, month);

  const getDaysInMonth = (year: number, month: number) => {
    return new Date(year, month, 0).getDate();
  };

  const getFirstDayOfMonth = (year: number, month: number) => {
    return new Date(year, month - 1, 1).getDay();
  };

  const handlePrevMonth = () => {
    setCurrentDate(new Date(year, month - 2, 1));
  };

  const handleNextMonth = () => {
    setCurrentDate(new Date(year, month, 1));
  };

  const handleDateClick = async (day: number) => {
    const date = new Date(year, month - 1, day);
    setSelectedDate(date);
    setIsLoadingTransactions(true);
    try {
      const dateStr = date.toISOString().split('T')[0];
      const response = await api.getTransactionsByDate(dateStr);
      if (response.data) {
        setDateTransactions(response.data);
      }
    } catch (error) {
      console.error('Error fetching transactions:', error);
    } finally {
      setIsLoadingTransactions(false);
    }
    setIsDialogOpen(true);
  };

  const handleSubmit = async (data: any) => {
    setIsSubmitting(true);
    try {
      const response = await api.createTransaction(data);
      if (response.success) {
        toast.success('Transaksi berhasil ditambahkan');
        setIsDialogOpen(false);
        refetch();
      }
    } catch (error) {
      toast.error('Gagal menyimpan transaksi');
    } finally {
      setIsSubmitting(false);
    }
  };

  const getDayData = (day: number) => {
    const dateStr = `${year}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
    return calendarData.find(d => d.date === dateStr);
  };

  const daysInMonth = getDaysInMonth(year, month);
  const firstDay = getFirstDayOfMonth(year, month);
  const days = Array.from({ length: daysInMonth }, (_, i) => i + 1);
  const emptyDays = Array.from({ length: firstDay }, (_, i) => i);

  const weekDays = ['Min', 'Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab'];

  return (
    <div className="container py-6 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Kalender</h1>
          <p className="text-muted-foreground">
            Lihat transaksi berdasarkan tanggal
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="icon" onClick={handlePrevMonth}>
            <ChevronLeft className="h-4 w-4" />
          </Button>
          <span className="text-lg font-medium min-w-[150px] text-center">
            {getMonthName(month)} {year}
          </span>
          <Button variant="outline" size="icon" onClick={handleNextMonth}>
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* Calendar */}
      <Card>
        <CardContent className="p-6">
          {isLoading ? (
            <Skeleton className="h-96" />
          ) : (
            <div className="grid grid-cols-7 gap-1">
              {/* Week days header */}
              {weekDays.map((day) => (
                <div
                  key={day}
                  className="text-center py-2 font-medium text-muted-foreground text-sm"
                >
                  {day}
                </div>
              ))}

              {/* Empty days */}
              {emptyDays.map((_, index) => (
                <div key={`empty-${index}`} className="aspect-square" />
              ))}

              {/* Days */}
              {days.map((day) => {
                const dayData = getDayData(day);
                const hasIncome = dayData && dayData.income > 0;
                const hasExpense = dayData && dayData.expense > 0;
                const isToday = new Date().toDateString() === new Date(year, month - 1, day).toDateString();

                return (
                  <button
                    key={day}
                    onClick={() => handleDateClick(day)}
                    className={`
                      aspect-square p-2 rounded-lg border transition-all hover:bg-accent
                      flex flex-col items-center justify-start
                      ${isToday ? 'border-[#A67C52] bg-[#A67C52]/5' : 'border-transparent'}
                    `}
                  >
                    <span className={`text-sm font-medium ${isToday ? 'text-[#A67C52]' : ''}`}>
                      {day}
                    </span>
                    <div className="flex flex-col gap-0.5 mt-1 w-full">
                      {hasIncome && (
                        <div className="h-1.5 w-full bg-green-500 rounded-full" />
                      )}
                      {hasExpense && (
                        <div className="h-1.5 w-full bg-red-500 rounded-full" />
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          )}

          {/* Legend */}
          <div className="flex items-center justify-center gap-6 mt-6 pt-4 border-t">
            <div className="flex items-center gap-2">
              <div className="h-3 w-3 bg-green-500 rounded-full" />
              <span className="text-sm text-muted-foreground">Pemasukan</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="h-3 w-3 bg-red-500 rounded-full" />
              <span className="text-sm text-muted-foreground">Pengeluaran</span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Date Dialog */}
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="sm:max-w-[500px] max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>
              {selectedDate && formatDate(selectedDate)}
            </DialogTitle>
          </DialogHeader>

          {/* Transactions for selected date */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-medium">Transaksi</h3>
              <Button
                size="sm"
                className="bg-[#A67C52] hover:bg-[#8B6914]"
                onClick={() => {
                  setDateTransactions([]);
                }}
              >
                <Plus className="mr-1 h-4 w-4" />
                Baru
              </Button>
            </div>

            {isLoadingTransactions ? (
              <div className="space-y-2">
                {[1, 2].map((i) => (
                  <Skeleton key={i} className="h-16" />
                ))}
              </div>
            ) : dateTransactions.length > 0 ? (
              <div className="space-y-2 max-h-48 overflow-y-auto">
                {dateTransactions.map((t) => (
                  <div
                    key={t.id}
                    className="flex items-center justify-between p-3 bg-muted rounded-lg"
                  >
                    <div className="flex items-center gap-3">
                      <div className={`p-2 rounded-lg ${
                        t.type === 'income' ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-600'
                      }`}>
                        <Wallet className="h-4 w-4" />
                      </div>
                      <div>
                        <p className="font-medium">{t.category}</p>
                        <p className="text-sm text-muted-foreground">{t.description || '-'}</p>
                      </div>
                    </div>
                    <span className={`font-medium ${
                      t.type === 'income' ? 'text-green-600' : 'text-red-600'
                    }`}>
                      {t.type === 'income' ? '+' : '-'}
                      {formatRupiah(t.amount)}
                    </span>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-center text-muted-foreground py-4">
                Tidak ada transaksi
              </p>
            )}

            {/* Add new transaction form */}
            {dateTransactions.length === 0 && (
              <TransactionForm
                onSubmit={handleSubmit}
                onCancel={() => setIsDialogOpen(false)}
                isLoading={isSubmitting}
              />
            )}
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default CalendarPage;
