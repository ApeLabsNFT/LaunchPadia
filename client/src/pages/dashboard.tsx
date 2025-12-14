import { AppLayout } from "@/components/layout/AppLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { SEED_LEADS, UPCOMING_SCHEDULE, INSIGHTS_DATA } from "@/lib/mock-data";
import { 
  ArrowRight, 
  Calendar as CalendarIcon, 
  TrendingUp, 
  MessageCircle,
  Clock
} from "lucide-react";
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

export default function Dashboard() {
  return (
    <AppLayout>
      <div className="space-y-8">
        
        {/* Welcome Section */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-3xl font-bold font-display tracking-tight text-foreground">Good Morning, John! ☀️</h2>
            <p className="text-muted-foreground mt-1">Here's what's happening with your brand today.</p>
          </div>
          <div className="flex gap-2">
            <Button>Create Content</Button>
          </div>
        </div>

        {/* Priority Actions */}
        <div className="grid gap-4 md:grid-cols-3">
          <Card className="bg-gradient-to-br from-indigo-50 to-white dark:from-indigo-950/20 dark:to-card border-l-4 border-l-primary shadow-sm hover:shadow-md transition-shadow">
            <CardHeader className="pb-2">
              <CardDescription className="flex items-center gap-2 text-primary font-medium">
                <MessageCircle className="w-4 h-4" />
                Action Required
              </CardDescription>
              <CardTitle className="text-lg">Unanswered Leads</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-4">You have 3 high-intent leads waiting for a reply.</p>
              <Button variant="outline" size="sm" className="w-full justify-between group">
                Go to Inbox <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Button>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-orange-50 to-white dark:from-orange-950/20 dark:to-card border-l-4 border-l-orange-500 shadow-sm hover:shadow-md transition-shadow">
            <CardHeader className="pb-2">
              <CardDescription className="flex items-center gap-2 text-orange-600 font-medium">
                <CalendarIcon className="w-4 h-4" />
                Schedule
              </CardDescription>
              <CardTitle className="text-lg">Empty Queue</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-4">Your content calendar is empty for Friday.</p>
              <Button variant="outline" size="sm" className="w-full justify-between group">
                Schedule Post <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Button>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-green-50 to-white dark:from-green-950/20 dark:to-card border-l-4 border-l-green-500 shadow-sm hover:shadow-md transition-shadow">
             <CardHeader className="pb-2">
              <CardDescription className="flex items-center gap-2 text-green-600 font-medium">
                <TrendingUp className="w-4 h-4" />
                Performance
              </CardDescription>
              <CardTitle className="text-lg">Weekly Growth</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-4">Your engagement is up 12% this week!</p>
              <Button variant="outline" size="sm" className="w-full justify-between group">
                View Insights <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Button>
            </CardContent>
          </Card>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          
          {/* Upcoming Schedule */}
          <Card className="col-span-1 lg:col-span-2 shadow-sm">
            <CardHeader>
              <CardTitle>Upcoming Schedule</CardTitle>
              <CardDescription>Posts scheduled for the next few days</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {UPCOMING_SCHEDULE.length > 0 ? (
                  UPCOMING_SCHEDULE.map((item) => (
                    <div key={item.id} className="flex items-center justify-between p-4 border rounded-lg bg-card hover:bg-accent/5 transition-colors">
                      <div className="flex items-center gap-4">
                        <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                          {item.channel === 'linkedin' ? 'In' : item.channel === 'instagram' ? 'Ig' : 'Tw'}
                        </div>
                        <div>
                          <p className="font-medium text-sm">{item.title}</p>
                          <div className="flex items-center gap-2 text-xs text-muted-foreground mt-0.5">
                            <Clock className="w-3 h-3" />
                            {new Date(item.scheduledAt).toLocaleDateString()} at {new Date(item.scheduledAt).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                          </div>
                        </div>
                      </div>
                      <Badge variant="secondary" className="capitalize">{item.channel}</Badge>
                    </div>
                  ))
                ) : (
                  <p className="text-muted-foreground text-sm">No posts scheduled.</p>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Quick Stats / Insights Teaser */}
          <Card className="shadow-sm">
             <CardHeader>
              <CardTitle>Engagement Trend</CardTitle>
              <CardDescription>Last 7 days</CardDescription>
            </CardHeader>
            <CardContent className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={INSIGHTS_DATA}>
                  <defs>
                    <linearGradient id="colorEngagement" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="name" fontSize={12} tickLine={false} axisLine={false} />
                  <YAxis fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => `${value}`} />
                  <Tooltip 
                    contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                  />
                  <Area type="monotone" dataKey="engagement" stroke="hsl(var(--primary))" fillOpacity={1} fill="url(#colorEngagement)" strokeWidth={2} />
                </AreaChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>

         {/* Recent Leads */}
         <Card className="shadow-sm">
            <CardHeader>
              <CardTitle>Recent Leads</CardTitle>
              <CardDescription>Latest inbound messages from your channels</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-0">
                {SEED_LEADS.slice(0, 3).map((lead, index) => (
                  <div key={lead.id} className={cn(
                    "flex flex-col sm:flex-row sm:items-center justify-between p-4 gap-4",
                    index !== SEED_LEADS.length - 1 && "border-b"
                  )}>
                    <div className="flex gap-4">
                       <div className="h-10 w-10 rounded-full bg-secondary flex items-center justify-center text-secondary-foreground font-bold shrink-0">
                          {lead.sender[0]}
                        </div>
                        <div>
                          <div className="flex items-center gap-2">
                            <p className="font-medium text-sm">{lead.sender}</p>
                            <Badge variant="outline" className="text-[10px] h-5 px-1.5">{lead.platform}</Badge>
                            {lead.intent === 'high' && <Badge className="text-[10px] h-5 px-1.5 bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400 hover:bg-green-200 border-green-200">High Intent</Badge>}
                          </div>
                          <p className="text-sm text-muted-foreground mt-1 line-clamp-1">{lead.text}</p>
                        </div>
                    </div>
                    <Button size="sm" variant={lead.status === 'replied' ? "secondary" : "default"}>
                      {lead.status === 'replied' ? 'Replied' : 'Reply'}
                    </Button>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
      </div>
    </AppLayout>
  );
}
