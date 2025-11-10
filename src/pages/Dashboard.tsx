import { UserCog, Users, FileText, CheckCircle2, Clock, AlertCircle } from "lucide-react";
import { StatsCard } from "@/components/admin/StatsCard";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export default function Dashboard() {
  const recentActivities = [
    { id: 1, customer: "John Smith", action: "New complaint submitted", time: "5 minutes ago", status: "pending" },
    { id: 2, customer: "Sarah Johnson", action: "Technician assigned", time: "15 minutes ago", status: "in-progress" },
    { id: 3, customer: "Mike Wilson", action: "Complaint resolved", time: "1 hour ago", status: "completed" },
    { id: 4, customer: "Emily Brown", action: "Review submitted (5 stars)", time: "2 hours ago", status: "completed" },
    { id: 5, customer: "David Lee", action: "New customer registered", time: "3 hours ago", status: "completed" },
  ];

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "completed":
        return <Badge className="bg-success text-success-foreground">Completed</Badge>;
      case "in-progress":
        return <Badge className="bg-warning text-warning-foreground">In Progress</Badge>;
      case "pending":
        return <Badge variant="secondary">Pending</Badge>;
      default:
        return <Badge variant="outline">{status}</Badge>;
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Dashboard Overview</h1>
        <p className="mt-2 text-muted-foreground">Welcome back! Here's what's happening today.</p>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        <StatsCard
          title="Total Technicians"
          value={24}
          icon={UserCog}
          trend={{ value: "+2 this month", isPositive: true }}
        />
        <StatsCard
          title="Total Customers"
          value={156}
          icon={Users}
          trend={{ value: "+12 this week", isPositive: true }}
        />
        <StatsCard
          title="Active Complaints"
          value={18}
          icon={Clock}
          description="Pending resolution"
        />
        <StatsCard
          title="Completed Today"
          value={7}
          icon={CheckCircle2}
          trend={{ value: "+3 from yesterday", isPositive: true }}
        />
      </div>

      {/* Complaint Status Overview */}
      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="border-l-4 border-l-success">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Completed</p>
                <h3 className="mt-2 text-2xl font-bold text-card-foreground">45</h3>
              </div>
              <CheckCircle2 className="h-8 w-8 text-success" />
            </div>
          </CardContent>
        </Card>
        
        <Card className="border-l-4 border-l-warning">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">In Progress</p>
                <h3 className="mt-2 text-2xl font-bold text-card-foreground">12</h3>
              </div>
              <Clock className="h-8 w-8 text-warning" />
            </div>
          </CardContent>
        </Card>
        
        <Card className="border-l-4 border-l-destructive">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Pending</p>
                <h3 className="mt-2 text-2xl font-bold text-card-foreground">6</h3>
              </div>
              <AlertCircle className="h-8 w-8 text-destructive" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Recent Activity Feed */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Activity</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {recentActivities.map((activity) => (
              <div key={activity.id} className="flex items-center justify-between border-b border-border pb-4 last:border-0 last:pb-0">
                <div className="flex-1">
                  <p className="font-medium text-card-foreground">{activity.customer}</p>
                  <p className="text-sm text-muted-foreground">{activity.action}</p>
                </div>
                <div className="flex items-center gap-4">
                  <span className="text-sm text-muted-foreground">{activity.time}</span>
                  {getStatusBadge(activity.status)}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
