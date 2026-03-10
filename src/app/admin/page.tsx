import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Users, Briefcase, Layers, ArrowUpRight, TrendingUp, Calendar } from "lucide-react"

export default function AdminDashboard() {
  const stats = [
    { title: "Total Leads", value: "124", icon: Users, trend: "+12%", color: "text-blue-500" },
    { title: "Active Projects", value: "48", icon: Briefcase, trend: "+5%", color: "text-green-500" },
    { title: "Services Active", value: "6", icon: Layers, trend: "Stable", color: "text-purple-500" },
  ]

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Dashboard Overview</h1>
        <p className="text-muted-foreground">Welcome back. Here's what's happening with Koncepts today.</p>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {stats.map((stat) => (
          <Card key={stat.title}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
              <stat.icon className={`h-4 w-4 ${stat.color}`} />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
              <p className="text-xs text-muted-foreground flex items-center gap-1 mt-1">
                <span className="text-green-500 font-medium">{stat.trend}</span> from last month
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-7">
        <Card className="col-span-4">
          <CardHeader>
            <CardTitle>Recent Leads</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="flex items-center gap-4 rounded-lg border p-4">
                  <div className="h-10 w-10 rounded-full bg-secondary/20 text-secondary flex items-center justify-center font-bold">
                    JD
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-bold">John Doe</p>
                    <p className="text-xs text-muted-foreground">Digital Solutions Inquiry</p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs font-medium bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400 px-2 py-0.5 rounded-full">New</p>
                    <p className="text-[10px] text-muted-foreground mt-1">2 hours ago</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="col-span-3">
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
          </CardHeader>
          <CardContent className="grid grid-cols-1 gap-4">
            <button className="flex items-center justify-between rounded-lg border p-4 text-left transition-colors hover:bg-accent">
              <div className="flex items-center gap-3">
                <div className="h-8 w-8 rounded bg-primary/10 text-primary flex items-center justify-center">
                  <Briefcase size={16} />
                </div>
                <div>
                  <p className="text-sm font-bold">Add New Project</p>
                  <p className="text-xs text-muted-foreground">Update the agency portfolio</p>
                </div>
              </div>
              <ArrowUpRight size={16} className="text-muted-foreground" />
            </button>
            <button className="flex items-center justify-between rounded-lg border p-4 text-left transition-colors hover:bg-accent">
              <div className="flex items-center gap-3">
                <div className="h-8 w-8 rounded bg-secondary/10 text-secondary flex items-center justify-center">
                  <TrendingUp size={16} />
                </div>
                <div>
                  <p className="text-sm font-bold">View Analytics</p>
                  <p className="text-xs text-muted-foreground">Check site performance</p>
                </div>
              </div>
              <ArrowUpRight size={16} className="text-muted-foreground" />
            </button>
            <button className="flex items-center justify-between rounded-lg border p-4 text-left transition-colors hover:bg-accent">
              <div className="flex items-center gap-3">
                <div className="h-8 w-8 rounded bg-purple-500/10 text-purple-500 flex items-center justify-center">
                  <Calendar size={16} />
                </div>
                <div>
                  <p className="text-sm font-bold">Schedule Meeting</p>
                  <p className="text-xs text-muted-foreground">Contact qualified leads</p>
                </div>
              </div>
              <ArrowUpRight size={16} className="text-muted-foreground" />
            </button>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}