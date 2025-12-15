import { AppLayout } from "@/components/layout/AppLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { SEED_LEADS, UPCOMING_SCHEDULE, INSIGHTS_DATA } from "@/lib/mock-data";
import { 
  ArrowRight, 
  Calendar as CalendarIcon, 
  TrendingUp, 
  MessageCircle,
  Clock,
  ShoppingBag,
  MessageSquare
} from "lucide-react";
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { Separator } from "@/components/ui/separator";
import { useLocation } from "wouter";

export default function Dashboard() {
  const [, setLocation] = useLocation();

  const handleCreateContent = () => {
    setLocation("/content-studio?tab=generate&type=Product+Post&channel=instagram");
  };

  const handleSalesOpportunity = () => {
    setLocation("/leads?intent=high");
  };

  const handleAutomation = () => {
    setLocation("/content-studio?tab=generate&type=WhatsApp+Reply+Template&instruction=Answer+common+'Where+is+my+order?'+questions");
  };

  const handleConsistency = () => {
    setLocation("/planner?highlight=weekend");
  };

  const handleViewSchedule = () => {
    setLocation("/planner");
  };

  const handleViewInsights = () => {
    setLocation("/insights");
  };

  const handleViewLeads = () => {
    setLocation("/leads");
  };

  const handleLeadReply = (leadId: string) => {
    setLocation(`/leads?leadId=${leadId}&action=reply`);
  };

  return (
    <AppLayout>
      <div className="space-y-8">
        
        {/* Welcome Section */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-3xl font-bold font-display tracking-tight text-foreground">Good Morning, Lumina! ☀️</h2>
            <p className="text-muted-foreground mt-1">Ready to grow your D2C brand today?</p>
          </div>
          <div className="flex gap-2">
            <Button className="bg-white text-black hover:bg-gray-200" onClick={handleCreateContent}>Create Content</Button>
          </div>
        </div>

        {/* D2C Priority Actions */}
        <div className="grid gap-4 md:grid-cols-3">
          
          {/* Action 1: High Intent Leads */}
          <Card 
            className="bg-gradient-to-br from-indigo-900/40 to-black border-l-4 border-l-indigo-500 border-white/10 shadow-sm hover:border-white/20 transition-all cursor-pointer group"
            onClick={handleSalesOpportunity}
          >
            <CardHeader className="pb-2">
              <CardDescription className="flex items-center gap-2 text-indigo-400 font-medium">
                <MessageCircle className="w-4 h-4" />
                Sales Opportunity
              </CardDescription>
              <CardTitle className="text-lg text-white">2 High-Intent Leads</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-gray-400 mb-4">Customers asking about <strong>Vitamin C Serum</strong> pricing.</p>
              <Button variant="outline" size="sm" className="w-full justify-between group border-white/10 hover:bg-white/5 hover:text-white">
                Reply Now <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Button>
            </CardContent>
          </Card>

          {/* Action 2: WhatsApp Reply Bank */}
          <Card 
            className="bg-gradient-to-br from-green-900/40 to-black border-l-4 border-l-green-600 border-white/10 shadow-sm hover:border-white/20 transition-all cursor-pointer group"
            onClick={handleAutomation}
          >
            <CardHeader className="pb-2">
              <CardDescription className="flex items-center gap-2 text-green-400 font-medium">
                <MessageSquare className="w-4 h-4" />
                Automation
              </CardDescription>
              <CardTitle className="text-lg text-white">Setup Reply Bank</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-gray-400 mb-4">Save time on "Where is my order?" queries.</p>
              <Button variant="outline" size="sm" className="w-full justify-between group border-white/10 hover:bg-white/5 hover:text-white">
                Create Templates <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Button>
            </CardContent>
          </Card>

          {/* Action 3: Planning */}
          <Card 
            className="bg-gradient-to-br from-orange-900/40 to-black border-l-4 border-l-orange-500 border-white/10 shadow-sm hover:border-white/20 transition-all cursor-pointer group"
            onClick={handleConsistency}
          >
             <CardHeader className="pb-2">
              <CardDescription className="flex items-center gap-2 text-orange-400 font-medium">
                <CalendarIcon className="w-4 h-4" />
                Consistency
              </CardDescription>
              <CardTitle className="text-lg text-white">Plan Weekend Promo</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-gray-400 mb-4">No content scheduled for Saturday & Sunday.</p>
              <Button variant="outline" size="sm" className="w-full justify-between group border-white/10 hover:bg-white/5 hover:text-white">
                Open Planner <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Button>
            </CardContent>
          </Card>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          
          {/* Upcoming Schedule */}
          <Card className="col-span-1 lg:col-span-2 shadow-sm bg-white/5 border-white/10">
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle className="text-white">Upcoming Schedule</CardTitle>
                <CardDescription>Posts scheduled for this week</CardDescription>
              </div>
              <div className="flex items-center gap-3">
                <Button variant="ghost" size="sm" className="text-xs text-gray-400 hover:text-white" onClick={handleViewSchedule}>View All</Button>
                <Badge variant="outline" className="border-white/20 text-gray-300">
                    2 Scheduled
                </Badge>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {UPCOMING_SCHEDULE.length > 0 ? (
                  UPCOMING_SCHEDULE.map((item) => (
                    <div 
                        key={item.id} 
                        className="flex items-center justify-between p-4 border border-white/10 rounded-lg bg-black/40 hover:bg-white/5 transition-colors cursor-pointer"
                        onClick={handleViewSchedule}
                    >
                      <div className="flex items-center gap-4">
                        <div className={`h-10 w-10 rounded-full flex items-center justify-center text-white shadow-sm ${
                            item.channel === 'whatsapp' ? 'bg-green-600' : 
                            item.channel === 'instagram' ? 'bg-pink-600' : 
                            'bg-blue-600'
                        }`}>
                          {item.channel === 'whatsapp' ? <MessageSquare className="w-5 h-5"/> : 
                           item.channel === 'instagram' ? <div className="font-bold">Ig</div> : 
                           <div className="font-bold">Tw</div>}
                        </div>
                        <div>
                          <p className="font-medium text-sm text-white">{item.title}</p>
                          <div className="flex items-center gap-2 text-xs text-muted-foreground mt-0.5">
                            <Clock className="w-3 h-3" />
                            {new Date(item.scheduledAt).toLocaleDateString()} at {new Date(item.scheduledAt).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                          </div>
                        </div>
                      </div>
                      <Badge variant="secondary" className="capitalize bg-white/10 text-gray-300">{item.channel}</Badge>
                    </div>
                  ))
                ) : (
                  <div className="text-center py-8">
                     <p className="text-muted-foreground text-sm mb-4">No posts scheduled.</p>
                     <Button variant="outline" size="sm" className="border-white/10 hover:bg-white/5" onClick={handleCreateContent}>Plan First Post</Button>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Insights Teaser */}
          <Card 
            className="shadow-sm border-indigo-500/30 bg-indigo-900/10 cursor-pointer hover:bg-indigo-900/20 transition-colors"
            onClick={handleViewInsights}
          >
             <CardHeader>
              <CardTitle className="flex items-center gap-2 text-white">
                <TrendingUp className="w-5 h-5 text-indigo-400" />
                Insight of the Week
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-lg font-medium leading-snug text-gray-200">
                Instagram promos are driving <span className="text-indigo-400 font-bold">80%</span> of your WhatsApp inquiries this week. 🚀
              </p>
              <Separator className="bg-indigo-500/30"/>
              <div className="h-[200px]">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={INSIGHTS_DATA}>
                    <defs>
                      <linearGradient id="colorSales" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#818cf8" stopOpacity={0.3}/>
                        <stop offset="95%" stopColor="#818cf8" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <XAxis dataKey="name" fontSize={10} tickLine={false} axisLine={false} stroke="#6b7280" />
                    <Tooltip 
                        contentStyle={{ backgroundColor: '#1f2937', borderRadius: '8px', border: '1px solid #374151', color: '#fff' }}
                    />
                    <Area type="monotone" dataKey="sales" stroke="#818cf8" fillOpacity={1} fill="url(#colorSales)" strokeWidth={2} />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </div>

         {/* Recent Leads Summary */}
         <Card className="shadow-sm bg-white/5 border-white/10">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <div>
                <CardTitle className="text-white">Recent Inquiries</CardTitle>
                <CardDescription>Latest questions from customers</CardDescription>
              </div>
              <div className="flex gap-2">
                  <Badge variant="outline" className="bg-green-900/20 text-green-400 border-green-900/50">3 High Intent</Badge>
                  <Button variant="ghost" size="sm" className="h-6 text-xs text-gray-400 hover:text-white" onClick={handleViewLeads}>View All</Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-0">
                {SEED_LEADS.slice(0, 3).map((lead, index) => (
                  <div key={lead.id} className={cn(
                    "flex flex-col sm:flex-row sm:items-center justify-between p-4 gap-4 hover:bg-white/5 transition-colors cursor-pointer rounded-lg",
                    index !== SEED_LEADS.length - 1 && "border-b border-white/5"
                  )}>
                    <div className="flex gap-4" onClick={() => handleLeadReply(lead.id)}>
                       <div className="h-10 w-10 rounded-full bg-gray-800 flex items-center justify-center text-gray-300 font-bold shrink-0 text-xs border border-white/10">
                          {lead.platform === 'whatsapp' ? 'WA' : lead.sender[0]}
                        </div>
                        <div>
                          <div className="flex items-center gap-2">
                            <p className="font-medium text-sm text-white">{lead.sender}</p>
                            <Badge variant="outline" className="text-[10px] h-5 px-1.5 capitalize border-white/20 text-gray-400">{lead.platform}</Badge>
                            {lead.intent === 'high' && <Badge className="text-[10px] h-5 px-1.5 bg-green-500/20 text-green-400 border-green-500/30 shadow-none hover:bg-green-500/30">High Intent</Badge>}
                          </div>
                          <p className="text-sm text-gray-400 mt-1 line-clamp-1">{lead.text}</p>
                        </div>
                    </div>
                    <Button 
                        size="sm" 
                        variant={lead.status === 'replied' ? "secondary" : "default"} 
                        className={lead.status === 'replied' ? "bg-white/10 text-gray-300" : "bg-white text-black hover:bg-gray-200"}
                        onClick={() => handleLeadReply(lead.id)}
                    >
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
