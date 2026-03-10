'use client';

import { useMemo } from 'react';
import { collection } from 'firebase/firestore';
import { useFirestore, useCollection, useMemoFirebase } from '@/firebase';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Users, Briefcase, Layers, ArrowUpRight, TrendingUp, Calendar, Loader2 } from "lucide-react"
import Link from 'next/link';
import { Badge } from '@/components/ui/badge';
import { formatDistanceToNow } from 'date-fns';

export default function AdminDashboard() {
  const firestore = useFirestore();

  const leadsRef = useMemoFirebase(() => collection(firestore, 'leads'), [firestore]);
  const projectsRef = useMemoFirebase(() => collection(firestore, 'portfolio_projects'), [firestore]);
  const servicesRef = useMemoFirebase(() => collection(firestore, 'services'), [firestore]);

  const { data: leads, isLoading: leadsLoading } = useCollection(leadsRef);
  const { data: projects, isLoading: projectsLoading } = useCollection(projectsRef);
  const { data: services, isLoading: servicesLoading } = useCollection(servicesRef);

  const stats = [
    { 
      title: "Total Leads", 
      value: leadsLoading ? "..." : (leads?.length || 0).toString(), 
      icon: Users, 
      trend: "Live", 
      color: "text-blue-500" 
    },
    { 
      title: "Portfolio Items", 
      value: projectsLoading ? "..." : (projects?.length || 0).toString(), 
      icon: Briefcase, 
      trend: "Active", 
      color: "text-green-500" 
    },
    { 
      title: "Services Offered", 
      value: servicesLoading ? "..." : (services?.length || 0).toString(), 
      icon: Layers, 
      trend: "Pillars", 
      color: "text-purple-500" 
    },
  ]

  const recentLeads = useMemo(() => {
    if (!leads) return [];
    return [...leads]
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
      .slice(0, 5);
  }, [leads]);

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Dashboard Overview</h1>
        <p className="text-muted-foreground">Welcome back. Monitoring Koncepts performance in real-time.</p>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {stats.map((stat) => (
          <Card key={stat.title} className="rounded-none">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
              <stat.icon className={`h-4 w-4 ${stat.color}`} />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {stat.value}
              </div>
              <p className="text-xs text-muted-foreground flex items-center gap-1 mt-1">
                <span className="text-green-500 font-medium">{stat.trend}</span> status
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-7">
        <Card className="col-span-4 rounded-none">
          <CardHeader>
            <CardTitle>Recent Leads</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {leadsLoading ? (
                <div className="flex items-center justify-center py-12">
                   <Loader2 className="animate-spin text-muted-foreground" />
                </div>
              ) : recentLeads.length > 0 ? (
                recentLeads.map((lead) => (
                  <Link key={lead.id} href={`/admin/crm/${lead.id}`} className="flex items-center gap-4 rounded-none border p-4 hover:bg-accent transition-colors">
                    <div className="h-10 w-10 rounded-none bg-secondary/20 text-secondary flex items-center justify-center font-bold">
                      {lead.name.substring(0, 2).toUpperCase()}
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-bold">{lead.name}</p>
                      <p className="text-xs text-muted-foreground">{lead.projectType}</p>
                    </div>
                    <div className="text-right">
                      <Badge variant="outline" className="text-[10px] font-bold uppercase rounded-none border-blue-500 text-blue-500">
                        {lead.status}
                      </Badge>
                      <p className="text-[10px] text-muted-foreground mt-1">
                        {formatDistanceToNow(new Date(lead.createdAt))} ago
                      </p>
                    </div>
                  </Link>
                ))
              ) : (
                <div className="text-center py-12 text-muted-foreground">No leads found yet.</div>
              )}
            </div>
          </CardContent>
        </Card>

        <Card className="col-span-3 rounded-none">
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
          </CardHeader>
          <CardContent className="grid grid-cols-1 gap-4">
            <Link href="/admin/portfolio/new" className="flex items-center justify-between rounded-none border p-4 text-left transition-colors hover:bg-accent">
              <div className="flex items-center gap-3">
                <div className="h-8 w-8 rounded-none bg-primary/10 text-primary flex items-center justify-center">
                  <Briefcase size={16} />
                </div>
                <div>
                  <p className="text-sm font-bold">Add New Project</p>
                  <p className="text-xs text-muted-foreground">Update the agency portfolio</p>
                </div>
              </div>
              <ArrowUpRight size={16} className="text-muted-foreground" />
            </Link>
            <Link href="/admin/crm" className="flex items-center justify-between rounded-none border p-4 text-left transition-colors hover:bg-accent">
              <div className="flex items-center gap-3">
                <div className="h-8 w-8 rounded-none bg-secondary/10 text-secondary flex items-center justify-center">
                  <TrendingUp size={16} />
                </div>
                <div>
                  <p className="text-sm font-bold">Manage CRM</p>
                  <p className="text-xs text-muted-foreground">View all business inquiries</p>
                </div>
              </div>
              <ArrowUpRight size={16} className="text-muted-foreground" />
            </Link>
            <Link href="/admin/services" className="flex items-center justify-between rounded-none border p-4 text-left transition-colors hover:bg-accent">
              <div className="flex items-center gap-3">
                <div className="h-8 w-8 rounded-none bg-purple-500/10 text-purple-500 flex items-center justify-center">
                  <Layers size={16} />
                </div>
                <div>
                  <p className="text-sm font-bold">Edit Services</p>
                  <p className="text-xs text-muted-foreground">Modify core agency pillars</p>
                </div>
              </div>
              <ArrowUpRight size={16} className="text-muted-foreground" />
            </Link>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
