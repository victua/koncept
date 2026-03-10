
"use client"

import { useMemo } from "react"
import { collection } from "firebase/firestore"
import { useFirestore, useCollection, useMemoFirebase } from "@/firebase"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { 
  TrendingUp, 
  TrendingDown, 
  DollarSign, 
  Clock, 
  CheckCircle, 
  AlertCircle,
  FileText,
  Plus,
  Loader2
} from "lucide-react"
import Link from "next/link"
import { format } from "date-fns"
import { 
  Bar, 
  BarChart, 
  ResponsiveContainer, 
  XAxis, 
  YAxis, 
  Tooltip,
  Cell
} from "recharts"

export default function FinanceDashboard() {
  const firestore = useFirestore()
  const invoicesRef = useMemoFirebase(() => collection(firestore, 'invoices'), [firestore]);
  const { data: invoices, isLoading } = useCollection(invoicesRef);

  const stats = useMemo(() => {
    if (!invoices) return { total: 0, paid: 0, pending: 0, overdue: 0 };
    return invoices.reduce((acc, inv) => {
      acc.total += inv.amount;
      if (inv.status === 'paid') acc.paid += inv.amount;
      else if (inv.status === 'overdue') acc.overdue += inv.amount;
      else acc.pending += inv.amount;
      return acc;
    }, { total: 0, paid: 0, pending: 0, overdue: 0 });
  }, [invoices]);

  const chartData = useMemo(() => {
    if (!invoices) return [];
    // Simple mock grouping by month for current year
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    return months.map(m => ({
      name: m,
      revenue: invoices
        .filter(inv => inv.status === 'paid' && format(new Date(inv.createdAt), 'MMM') === m)
        .reduce((sum, inv) => sum + inv.amount, 0)
    }));
  }, [invoices]);

  const recentInvoices = useMemo(() => {
    if (!invoices) return [];
    return [...invoices]
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
      .slice(0, 5);
  }, [invoices]);

  if (isLoading) {
    return <div className="flex h-[60vh] items-center justify-center"><Loader2 className="animate-spin" /></div>
  }

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Financial Overview</h1>
          <p className="text-muted-foreground">Track revenue, manage billing, and monitor agency growth.</p>
        </div>
        <Button asChild className="rounded-none gap-2" variant="secondary">
          <Link href="/admin/finance/invoices">
            <Plus size={16} /> Create Invoice
          </Link>
        </Button>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card className="rounded-none">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Revenue</CardTitle>
            <DollarSign className="h-4 w-4 text-green-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${stats.total.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground flex items-center gap-1 mt-1">
              <TrendingUp className="h-3 w-3 text-green-500" /> +12% from last month
            </p>
          </CardContent>
        </Card>
        <Card className="rounded-none">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Collected</CardTitle>
            <CheckCircle className="h-4 w-4 text-blue-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${stats.paid.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground mt-1">
              {((stats.paid / stats.total) * 100).toFixed(1)}% of total billing
            </p>
          </CardContent>
        </Card>
        <Card className="rounded-none">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Pending</CardTitle>
            <Clock className="h-4 w-4 text-yellow-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${stats.pending.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground mt-1">
              Active accounts receivable
            </p>
          </CardContent>
        </Card>
        <Card className="rounded-none border-destructive/20 bg-destructive/5">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Overdue</CardTitle>
            <AlertCircle className="h-4 w-4 text-destructive" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-destructive">${stats.overdue.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground mt-1">
              Requires immediate action
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-7">
        <Card className="col-span-4 rounded-none">
          <CardHeader>
            <CardTitle>Revenue Growth</CardTitle>
            <CardDescription>Monthly realized revenue for the current year.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-[300px] w-full pt-4">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData}>
                  <XAxis 
                    dataKey="name" 
                    stroke="#888888" 
                    fontSize={12} 
                    tickLine={false} 
                    axisLine={false} 
                  />
                  <YAxis
                    stroke="#888888"
                    fontSize={12}
                    tickLine={false}
                    axisLine={false}
                    tickFormatter={(value) => `$${value}`}
                  />
                  <Tooltip 
                    cursor={{fill: 'rgba(255,255,255,0.05)'}}
                    content={({ active, payload }) => {
                      if (active && payload && payload.length) {
                        return (
                          <div className="bg-background border p-2 text-xs font-bold">
                            {payload[0].value?.toLocaleString()}
                          </div>
                        );
                      }
                      return null;
                    }}
                  />
                  <Bar dataKey="revenue" radius={[0, 0, 0, 0]}>
                    {chartData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill="hsl(var(--secondary))" />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card className="col-span-3 rounded-none">
          <CardHeader>
            <div className="flex items-center justify-between">
               <div>
                 <CardTitle>Recent Billing</CardTitle>
                 <CardDescription>Latest agency invoices.</CardDescription>
               </div>
               <Button variant="ghost" size="sm" asChild className="rounded-none">
                 <Link href="/admin/finance/invoices">View All</Link>
               </Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentInvoices.map((inv) => (
                <div key={inv.id} className="flex items-center gap-4 border p-4">
                  <div className="h-10 w-10 bg-secondary/10 text-secondary flex items-center justify-center">
                    <FileText size={18} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-bold truncate">{inv.clientName}</p>
                    <p className="text-xs text-muted-foreground">{format(new Date(inv.createdAt), 'MMM d, yyyy')}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-bold">${inv.amount.toLocaleString()}</p>
                    <Badge variant="outline" className={`text-[10px] uppercase rounded-none border-none p-0 ${
                      inv.status === 'paid' ? 'text-green-500' : 
                      inv.status === 'overdue' ? 'text-destructive' : 'text-yellow-500'
                    }`}>
                      {inv.status}
                    </Badge>
                  </div>
                </div>
              ))}
              {recentInvoices.length === 0 && (
                <div className="text-center py-12 text-muted-foreground">No billing data found.</div>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
