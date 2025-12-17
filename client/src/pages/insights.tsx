import { AppLayout } from "@/components/layout/AppLayout";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { INSIGHTS_DATA } from "@/lib/mock-data";
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, Eye, MousePointerClick, Calendar } from "lucide-react";
import { useLocation } from "wouter";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription } from "@/components/ui/sheet";
import { useState } from "react";
import { toast } from "@/hooks/use-toast";
import { useQuery } from "@tanstack/react-query";

export default function Insights() {
  const [, setLocation] = useLocation();
  const [selectedContent, setSelectedContent] = useState<any>(null);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  const { data: library = [] } = useQuery({
    queryKey: ['content-library'],
    queryFn: async () => {
      const res = await fetch('/api/content-library');
      if (!res.ok) throw new Error('Failed to fetch library');
      return res.json();
    }
  });

  const handleCreatePlan = () => {
    setLocation("/app/planner");
  };

  const handleContentClick = (content: any) => {
      setSelectedContent(content);
      setIsDrawerOpen(true);
  };

  return (
    <AppLayout>
       <div className="space-y-6">
        <div>
          <h2 className="text-3xl font-bold font-display tracking-tight text-white">Insights</h2>
          <p className="text-muted-foreground mt-1">Track your growth across platforms.</p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {/* Charts */}
          <Card className="bg-white/5 border-white/10">
            <CardHeader>
              <CardTitle className="text-white">Total Followers</CardTitle>
              <CardDescription>Growth over the last 7 days</CardDescription>
            </CardHeader>
            <CardContent className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={INSIGHTS_DATA}>
                  <defs>
                    <linearGradient id="colorFollowers" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#c084fc" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#c084fc" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="name" fontSize={12} tickLine={false} axisLine={false} stroke="#6b7280" />
                  <YAxis fontSize={12} tickLine={false} axisLine={false} stroke="#6b7280" />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#1f2937', borderRadius: '8px', border: '1px solid #374151', color: '#fff' }}
                  />
                  <Area type="monotone" dataKey="followers" stroke="#c084fc" fillOpacity={1} fill="url(#colorFollowers)" strokeWidth={2} />
                </AreaChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <Card className="bg-white/5 border-white/10">
            <CardHeader>
              <CardTitle className="text-white">Engagement Rate</CardTitle>
              <CardDescription>Daily engagement interactions</CardDescription>
            </CardHeader>
            <CardContent className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                 <BarChart data={INSIGHTS_DATA}>
                  <XAxis dataKey="name" fontSize={12} tickLine={false} axisLine={false} stroke="#6b7280" />
                  <YAxis fontSize={12} tickLine={false} axisLine={false} stroke="#6b7280" />
                  <Tooltip 
                    cursor={{fill: 'transparent'}}
                    contentStyle={{ backgroundColor: '#1f2937', borderRadius: '8px', border: '1px solid #374151', color: '#fff' }}
                  />
                  <Bar dataKey="engagement" fill="#a855f7" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
             {/* Top Content List */}
             <Card className="md:col-span-2 bg-white/5 border-white/10">
                <CardHeader>
                    <CardTitle className="text-white">Top Performing Content</CardTitle>
                    <CardDescription>Your best posts this month.</CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="space-y-4">
                        {library.slice(0, 3).map((item: any, i: number) => (
                            <div 
                                key={item.id} 
                                className="flex items-center justify-between p-4 border border-white/10 rounded-lg bg-black/20 hover:bg-white/5 transition-colors cursor-pointer group"
                                onClick={() => handleContentClick(item)}
                            >
                                <div className="flex items-center gap-4">
                                    <div className="font-bold text-gray-500 w-4">{i + 1}</div>
                                    <div>
                                        <p className="font-medium text-white line-clamp-1">{item.title}</p>
                                        <div className="flex items-center gap-2 text-xs text-muted-foreground">
                                            <Badge variant="secondary" className="text-[10px] bg-white/10 text-gray-400 capitalize">{item.channel}</Badge>
                                            <span>{new Date().toLocaleDateString()}</span>
                                        </div>
                                    </div>
                                </div>
                                <div className="flex items-center gap-4 text-sm text-gray-300">
                                    <div className="flex items-center gap-1"><Eye className="w-4 h-4 text-gray-500"/> 1.2k</div>
                                    <div className="flex items-center gap-1"><MousePointerClick className="w-4 h-4 text-gray-500"/> 48</div>
                                </div>
                            </div>
                        ))}
                        {library.length === 0 && (
                            <p className="text-center text-muted-foreground py-8">No content in library yet. Create some in Content Studio!</p>
                        )}
                    </div>
                </CardContent>
             </Card>

             {/* Recommendation Card */}
             <Card className="bg-gradient-to-br from-indigo-900/40 to-black border border-indigo-500/30">
                <CardHeader>
                    <CardTitle className="text-white flex items-center gap-2"><Calendar className="w-5 h-5 text-indigo-400"/> Recommendation</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                    <p className="text-gray-300 text-sm">
                        Instagram promos are performing <span className="text-green-400 font-bold">2.5x better</span> than generic posts.
                    </p>
                    <p className="text-white font-medium text-lg leading-tight">
                        Plan 2 more Instagram promos for next week.
                    </p>
                    <Button onClick={handleCreatePlan} className="w-full bg-indigo-600 hover:bg-indigo-700 text-white shadow-lg shadow-indigo-900/20">
                        Go to Planner <ArrowRight className="w-4 h-4 ml-2"/>
                    </Button>
                </CardContent>
             </Card>
        </div>
        
        {/* Content Details Drawer */}
        <Sheet open={isDrawerOpen} onOpenChange={setIsDrawerOpen}>
            <SheetContent className="bg-black border-l border-white/10 text-white">
                <SheetHeader>
                    <SheetTitle>Content Performance</SheetTitle>
                    <SheetDescription>Detailed stats for this post.</SheetDescription>
                </SheetHeader>
                {selectedContent && (
                    <div className="space-y-6 py-6">
                        <div className="p-4 bg-white/5 border border-white/10 rounded-lg">
                            <h3 className="font-semibold text-lg mb-2">{selectedContent.title}</h3>
                            <p className="text-sm text-gray-400 italic">"{selectedContent.content}"</p>
                        </div>
                         <div className="grid grid-cols-2 gap-4">
                            <div className="p-4 bg-white/5 rounded-lg text-center">
                                <div className="text-2xl font-bold text-white">1,245</div>
                                <div className="text-xs text-gray-500 uppercase tracking-wide">Impressions</div>
                            </div>
                            <div className="p-4 bg-white/5 rounded-lg text-center">
                                <div className="text-2xl font-bold text-green-400">4.8%</div>
                                <div className="text-xs text-gray-500 uppercase tracking-wide">CTR</div>
                            </div>
                        </div>
                    </div>
                )}
            </SheetContent>
        </Sheet>
      </div>
    </AppLayout>
  );
}
