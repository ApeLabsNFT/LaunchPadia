import { AppLayout } from "@/components/layout/AppLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { INSIGHTS_DATA } from "@/lib/mock-data";
import { useQuery } from "@tanstack/react-query";
import { 
  ArrowRight, 
  Calendar as CalendarIcon, 
  TrendingUp, 
  MessageCircle,
  Clock,
  ShoppingBag,
  MessageSquare,
  Globe,
  Instagram,
  Facebook,
  Phone,
  Lightbulb,
  Sparkles,
  Zap,
  Heart
} from "lucide-react";
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { Separator } from "@/components/ui/separator";
import { useLocation } from "wouter";
import { useState, useEffect } from "react";
import type { BrandProfile, Lead, ScheduledContent } from "@shared/schema";
import { WelcomeModal } from "@/components/WelcomeModal";
import { GettingStartedChecklist } from "@/components/GettingStartedChecklist";

function getGreeting() {
  const hour = new Date().getHours();
  if (hour < 12) return "Good Morning";
  if (hour < 17) return "Good Afternoon";
  return "Good Evening";
}

interface UserProgress {
  hasSeenWelcome: boolean;
  firstContentAt: string | null;
  firstSaveAt: string | null;
  firstScheduleAt: string | null;
}

export default function Dashboard() {
  const [, setLocation] = useLocation();
  const [showWelcome, setShowWelcome] = useState(false);
  
  const { data: brandProfile } = useQuery<BrandProfile>({
    queryKey: ["/api/brand-profile"],
  });
  
  const { data: leads = [] } = useQuery<Lead[]>({
    queryKey: ["/api/leads"],
  });
  
  const { data: scheduledContent = [] } = useQuery<ScheduledContent[]>({
    queryKey: ["/api/scheduled-content"],
  });

  const { data: credits } = useQuery<{ creditsUsed: number; creditsLimit: number; creditsRemaining: number; plan: string }>({
    queryKey: ["/api/credits"],
  });

  const { data: competitorPosts = [] } = useQuery<any[]>({
    queryKey: ["/api/competitor-posts"],
  });

  const { data: userProgress } = useQuery<UserProgress>({
    queryKey: ["/api/user-progress"],
  });

  useEffect(() => {
    if (userProgress && !userProgress.hasSeenWelcome) {
      setShowWelcome(true);
    }
  }, [userProgress]);
  
  const highIntentLeads = leads.filter(l => l.intent === "high");
  const topProduct = brandProfile?.products?.[0] || "your products";

  const handleCreateContent = () => {
    setLocation("/app/content-studio?tab=generate&type=Product+Post&channel=instagram");
  };

  const handleSalesOpportunity = () => {
    setLocation("/app/lead-inbox?intent=high");
  };

  const handleAutomation = () => {
    setLocation("/app/content-studio?tab=generate&type=WhatsApp+Reply+Template&instruction=Answer+common+'Where+is+my+order?'+questions");
  };

  const handleConsistency = () => {
    setLocation("/app/planner?highlight=weekend");
  };

  const handleViewSchedule = () => {
    setLocation("/app/planner");
  };

  const handleViewInsights = () => {
    setLocation("/app/insights");
  };

  const handleViewLeads = () => {
    setLocation("/app/lead-inbox");
  };

  const handleLeadReply = (leadId: string) => {
    setLocation(`/app/lead-inbox?leadId=${leadId}&action=reply`);
  };

  const handleViewIdeas = () => {
    setLocation("/app/ideas");
  };

  const handleGenerateFromIdea = (post: any) => {
    const instruction = `Create content similar to this successful ${post.platform} post by ${post.brandName}: "${post.postContent.slice(0, 200)}..."`;
    setLocation(`/app/content-studio?tab=generate&instruction=${encodeURIComponent(instruction)}&channel=${post.platform.toLowerCase()}`);
  };

  const creditsPercentage = credits ? Math.round((credits.creditsUsed / credits.creditsLimit) * 100) : 0;

  const hasCompletedAllMilestones = userProgress && 
    userProgress.firstContentAt && 
    userProgress.firstSaveAt && 
    userProgress.firstScheduleAt;

  return (
    <AppLayout>
      <WelcomeModal 
        open={showWelcome} 
        onClose={() => setShowWelcome(false)} 
        brandName={brandProfile?.name}
      />
      
      <div className="space-y-8">
        
        {/* Getting Started Checklist - show until all milestones complete */}
        {userProgress && !hasCompletedAllMilestones && (
          <GettingStartedChecklist progress={userProgress} />
        )}
        
        {/* Welcome Section */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-3xl font-bold font-display tracking-tight text-foreground" data-testid="text-welcome">
              {getGreeting()}, {brandProfile?.name || "there"}! ☀️
            </h2>
            {/* Social Links Quick Access */}
            {(brandProfile?.website || brandProfile?.instagramUrl || brandProfile?.facebookUrl || brandProfile?.whatsappNumber) && (
              <div className="flex items-center gap-3 mt-3">
                {brandProfile?.website && (
                  <a href={brandProfile.website.startsWith("http") ? brandProfile.website : `https://${brandProfile.website}`} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors" data-testid="link-website">
                    <Globe className="w-4 h-4" />
                  </a>
                )}
                {brandProfile?.instagramUrl && (
                  <a href={brandProfile.instagramUrl.startsWith("http") ? brandProfile.instagramUrl : `https://instagram.com/${brandProfile.instagramUrl.replace("@", "")}`} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-pink-400 transition-colors" data-testid="link-instagram">
                    <Instagram className="w-4 h-4" />
                  </a>
                )}
                {brandProfile?.facebookUrl && (
                  <a href={brandProfile.facebookUrl.startsWith("http") ? brandProfile.facebookUrl : `https://${brandProfile.facebookUrl}`} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-blue-400 transition-colors" data-testid="link-facebook">
                    <Facebook className="w-4 h-4" />
                  </a>
                )}
                {brandProfile?.whatsappNumber && (
                  <a href={`https://wa.me/${brandProfile.whatsappNumber.replace(/[^0-9]/g, "")}`} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-green-400 transition-colors" data-testid="link-whatsapp">
                    <Phone className="w-4 h-4" />
                  </a>
                )}
              </div>
            )}
          </div>
          <div className="flex gap-2">
            <Button className="bg-white text-black hover:bg-gray-200" onClick={handleCreateContent} data-testid="button-create-content">Create Content</Button>
          </div>
        </div>

        {/* D2C Priority Actions */}
        <div className="grid gap-4 md:grid-cols-3">
          
          {/* Action 1: High Intent Leads */}
          <Card 
            className="bg-gradient-to-br from-indigo-900/40 to-black border-l-4 border-l-indigo-500 border-white/10 shadow-sm hover:border-white/20 transition-all cursor-pointer group"
            onClick={handleSalesOpportunity}
            data-testid="card-sales-opportunity"
          >
            <CardHeader className="pb-2">
              <CardDescription className="flex items-center gap-2 text-indigo-400 font-medium">
                <MessageCircle className="w-4 h-4" />
                Sales Opportunity
              </CardDescription>
              <CardTitle className="text-lg text-white" data-testid="text-high-intent-count">
                {highIntentLeads.length > 0 ? `${highIntentLeads.length} High-Intent Lead${highIntentLeads.length > 1 ? 's' : ''}` : "Capture Leads"}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-gray-400 mb-4">
                {highIntentLeads.length > 0 
                  ? `Customers asking about ${topProduct} pricing.`
                  : "Set up lead capture to track customer inquiries."}
              </p>
              <Button variant="outline" size="sm" className="w-full justify-between group border-white/10 hover:bg-white/5 hover:text-white">
                {highIntentLeads.length > 0 ? "Reply Now" : "View Leads"} <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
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

        {/* AI Credits and Trending Ideas Row */}
        <div className="grid gap-4 md:grid-cols-4">
          {/* AI Credits Card */}
          <Card className="bg-gradient-to-br from-purple-900/30 to-black border-white/10 shadow-sm" data-testid="card-credits">
            <CardHeader className="pb-2">
              <CardDescription className="flex items-center gap-2 text-purple-400 font-medium">
                <Zap className="w-4 h-4" />
                AI Credits
              </CardDescription>
              <CardTitle className="text-2xl text-white" data-testid="text-credits-remaining">
                {credits?.creditsRemaining ?? 30} <span className="text-sm font-normal text-gray-400">/ {credits?.creditsLimit ?? 30}</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="w-full bg-white/10 rounded-full h-2 mb-2">
                <div 
                  className={`h-2 rounded-full transition-all ${creditsPercentage > 80 ? 'bg-red-500' : creditsPercentage > 50 ? 'bg-yellow-500' : 'bg-purple-500'}`}
                  style={{ width: `${creditsPercentage}%` }}
                />
              </div>
              <p className="text-xs text-gray-500">
                {credits?.plan === 'pro' ? 'Pro Plan' : 'Free Plan'} • Resets monthly
              </p>
            </CardContent>
          </Card>

          {/* Trending Ideas - 3 cards */}
          {competitorPosts.slice(0, 3).map((post: any) => (
            <Card 
              key={post.id} 
              className="bg-white/5 border-white/10 hover:border-purple-500/50 transition-all cursor-pointer group"
              onClick={() => handleGenerateFromIdea(post)}
              data-testid={`card-trending-idea-${post.id}`}
            >
              <CardHeader className="pb-2">
                <div className="flex items-center justify-between">
                  <Badge variant="outline" className={`text-[10px] ${post.platform === 'Instagram' ? 'bg-pink-500/10 text-pink-400 border-pink-500/20' : 'bg-green-500/10 text-green-400 border-green-500/20'}`}>
                    {post.platform}
                  </Badge>
                  <div className="flex items-center gap-1 text-xs text-muted-foreground">
                    <Heart className="w-3 h-3 text-red-400" />
                    {post.likes >= 1000 ? `${(post.likes / 1000).toFixed(1)}K` : post.likes}
                  </div>
                </div>
                <CardDescription className="text-white font-medium text-sm mt-2 line-clamp-2">
                  {post.brandName}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-xs text-gray-400 line-clamp-3">{post.postContent.slice(0, 100)}...</p>
                <Button 
                  variant="ghost" 
                  size="sm" 
                  className="w-full mt-3 text-xs text-purple-400 hover:text-purple-300 hover:bg-purple-500/10 opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  <Sparkles className="w-3 h-3 mr-1" />
                  Generate Similar
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* View All Ideas Link */}
        <div className="flex justify-center">
          <Button 
            variant="ghost" 
            className="text-purple-400 hover:text-purple-300 hover:bg-purple-500/10"
            onClick={handleViewIdeas}
            data-testid="button-view-all-ideas"
          >
            <Lightbulb className="w-4 h-4 mr-2" />
            View All Trending Ideas
            <ArrowRight className="w-4 h-4 ml-2" />
          </Button>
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
                <Badge variant="outline" className="border-white/20 text-gray-300" data-testid="badge-scheduled-count">
                    {scheduledContent.length} Scheduled
                </Badge>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {scheduledContent.length > 0 ? (
                  scheduledContent.slice(0, 3).map((item) => (
                    <div 
                        key={item.id} 
                        className="flex items-center justify-between p-4 border border-white/10 rounded-lg bg-black/40 hover:bg-white/5 transition-colors cursor-pointer"
                        onClick={handleViewSchedule}
                        data-testid={`scheduled-item-${item.id}`}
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
                          <p className="font-medium text-sm text-white">Scheduled Post</p>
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
                  <div className="text-center py-8" data-testid="empty-schedule">
                     <p className="text-muted-foreground text-sm mb-4">No posts scheduled yet.</p>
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
         <Card className="shadow-sm bg-white/5 border-white/10" data-testid="card-recent-leads">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <div>
                <CardTitle className="text-white">Recent Inquiries</CardTitle>
                <CardDescription>Latest questions from customers</CardDescription>
              </div>
              <div className="flex gap-2">
                  {highIntentLeads.length > 0 && (
                    <Badge variant="outline" className="bg-green-900/20 text-green-400 border-green-900/50" data-testid="badge-high-intent">
                      {highIntentLeads.length} High Intent
                    </Badge>
                  )}
                  <Button variant="ghost" size="sm" className="h-6 text-xs text-gray-400 hover:text-white" onClick={handleViewLeads}>View All</Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-0">
                {leads.length > 0 ? leads.slice(0, 3).map((lead, index) => (
                  <div key={lead.id} className={cn(
                    "flex flex-col sm:flex-row sm:items-center justify-between p-4 gap-4 hover:bg-white/5 transition-colors cursor-pointer rounded-lg",
                    index !== Math.min(leads.length, 3) - 1 && "border-b border-white/5"
                  )} data-testid={`lead-item-${lead.id}`}>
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
                        data-testid={`button-reply-${lead.id}`}
                    >
                      {lead.status === 'replied' ? 'Replied' : 'Reply'}
                    </Button>
                  </div>
                )) : (
                  <div className="text-center py-8" data-testid="empty-leads">
                    <p className="text-muted-foreground text-sm mb-4">No customer inquiries yet.</p>
                    <p className="text-xs text-gray-500">Customer messages from WhatsApp and Instagram will appear here.</p>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
      </div>
    </AppLayout>
  );
}
