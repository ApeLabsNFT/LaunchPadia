import { AppLayout } from "@/components/layout/AppLayout";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { SEED_CONTENT, SEED_IDEAS } from "@/lib/mock-data";
import { Filter, MoreHorizontal, PenTool, Plus, Sparkles, Lightbulb, Copy, CalendarPlus } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";

export default function ContentStudio() {
  return (
    <AppLayout>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-3xl font-bold font-display tracking-tight">Content Studio</h2>
            <p className="text-muted-foreground mt-1">Manage your ideas, generation, and library.</p>
          </div>
        </div>

        <Tabs defaultValue="generate" className="w-full">
          <TabsList className="grid w-full grid-cols-3 max-w-[400px]">
            <TabsTrigger value="ideas">Ideas</TabsTrigger>
            <TabsTrigger value="generate">Generate</TabsTrigger>
            <TabsTrigger value="library">Library</TabsTrigger>
          </TabsList>

          {/* IDEAS TAB */}
          <TabsContent value="ideas" className="mt-6 space-y-6">
             <div className="flex justify-between items-center">
                <h3 className="text-lg font-semibold">Content Ideas</h3>
                <Button size="sm"><Plus className="w-4 h-4 mr-2"/> Add Idea</Button>
             </div>
             
             <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {SEED_IDEAS.map(idea => (
                    <Card key={idea.id} className="cursor-pointer hover:border-primary/50 transition-colors">
                        <CardHeader className="pb-2">
                            <div className="flex justify-between items-start">
                                <Badge variant="outline" className="mb-2 bg-yellow-50 text-yellow-700 border-yellow-200">{idea.offerTag || "General"}</Badge>
                                <Button variant="ghost" size="icon" className="h-6 w-6"><MoreHorizontal className="w-4 h-4"/></Button>
                            </div>
                            <CardTitle className="text-base">{idea.title}</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <p className="text-sm text-muted-foreground mb-4">{idea.description}</p>
                            <div className="flex flex-wrap gap-2">
                                {idea.tags.map(tag => <Badge key={tag} variant="secondary" className="text-[10px]">{tag}</Badge>)}
                            </div>
                        </CardContent>
                        <CardFooter className="pt-0 text-xs text-muted-foreground flex gap-2">
                            {idea.channel.map(c => <span key={c} className="capitalize">{c}</span>)}
                        </CardFooter>
                    </Card>
                ))}
                
                <Card className="border-dashed flex flex-col items-center justify-center p-6 text-muted-foreground hover:bg-accent/50 cursor-pointer min-h-[200px]">
                    <Lightbulb className="w-8 h-8 mb-2 opacity-50"/>
                    <p>Add new idea</p>
                </Card>
             </div>
          </TabsContent>

          {/* GENERATE TAB */}
          <TabsContent value="generate" className="mt-6 space-y-6">
            <div className="grid lg:grid-cols-3 gap-6">
                
                {/* Input Panel */}
                <Card className="lg:col-span-1 h-fit">
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2"><Sparkles className="w-5 h-5 text-indigo-600"/> AI Generator</CardTitle>
                        <CardDescription>Create commerce-focused content.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="space-y-2">
                            <Label>Content Type</Label>
                            <select className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm">
                                <option>Product Post</option>
                                <option>Offer / Promo</option>
                                <option>Testimonial</option>
                                <option>FAQ</option>
                                <option>WhatsApp Broadcast</option>
                                <option>WhatsApp Reply Template</option>
                            </select>
                        </div>
                        <div className="space-y-2">
                            <Label>Channel</Label>
                            <div className="flex gap-2">
                                <Badge variant="outline" className="cursor-pointer bg-primary/10 border-primary text-primary">Instagram</Badge>
                                <Badge variant="outline" className="cursor-pointer hover:bg-muted">WhatsApp</Badge>
                                <Badge variant="outline" className="cursor-pointer hover:bg-muted">LinkedIn</Badge>
                            </div>
                        </div>
                        <div className="space-y-2">
                            <Label>Language</Label>
                            <select className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm">
                                <option>English</option>
                                <option>Hinglish</option>
                                <option>Hindi</option>
                            </select>
                        </div>
                        <div className="space-y-2">
                            <Label>Instructions / Topic</Label>
                            <Textarea placeholder="e.g. Promote our new Vitamin C serum for glow..." className="min-h-[100px]" />
                        </div>
                        <Button className="w-full bg-indigo-600 hover:bg-indigo-700">Generate Content</Button>
                    </CardContent>
                </Card>

                {/* Output Panel (Mock) */}
                <div className="lg:col-span-2 space-y-4">
                     <Card className="border-indigo-100 dark:border-indigo-900 bg-indigo-50/20">
                        <CardHeader className="flex flex-row items-center justify-between pb-2">
                            <div className="space-y-1">
                                <CardTitle className="text-base">Option 1: Engaging Hook</CardTitle>
                                <CardDescription>Optimized for Instagram • Hinglish</CardDescription>
                            </div>
                            <div className="flex gap-2">
                                <Button variant="ghost" size="icon"><Copy className="w-4 h-4"/></Button>
                                <Button variant="ghost" size="icon"><CalendarPlus className="w-4 h-4"/></Button>
                            </div>
                        </CardHeader>
                        <CardContent>
                            <div className="bg-background border rounded-md p-4 text-sm whitespace-pre-wrap">
                                Want that festive glow? ✨{"\n\n"}
                                Diwali aa rahi hai and your skin needs some love! 🪔 Our Vitamin C Serum is packed with pure goodness to give you that instant radiance.{"\n\n"}
                                ✅ 100% Natural{"\n"}
                                ✅ Paraben Free{"\n"}
                                ✅ Made for Indian Skin{"\n\n"}
                                Grab yours now! Link in bio. 🛍️{"\n\n"}
                                #GlowUp #DiwaliReady #SkincareRoutine #LuminaOrganics
                            </div>
                        </CardContent>
                        <CardFooter className="flex justify-end gap-2">
                            <Button variant="outline" size="sm">Edit</Button>
                            <Button size="sm">Save to Library</Button>
                        </CardFooter>
                     </Card>

                     <Card>
                        <CardHeader className="flex flex-row items-center justify-between pb-2">
                            <div className="space-y-1">
                                <CardTitle className="text-base">Option 2: Direct Benefit</CardTitle>
                                <CardDescription>Optimized for Instagram • Hinglish</CardDescription>
                            </div>
                            <div className="flex gap-2">
                                <Button variant="ghost" size="icon"><Copy className="w-4 h-4"/></Button>
                                <Button variant="ghost" size="icon"><CalendarPlus className="w-4 h-4"/></Button>
                            </div>
                        </CardHeader>
                        <CardContent>
                            <div className="bg-background border rounded-md p-4 text-sm whitespace-pre-wrap">
                                Dull skin? Not anymore. 🙅‍♀️{"\n\n"}
                                Try the Lumina Vitamin C Serum today. Sirf 2 weeks mein dekho difference!{"\n\n"}
                                Shop now at lumina.in 🛒
                            </div>
                        </CardContent>
                         <CardFooter className="flex justify-end gap-2">
                            <Button variant="outline" size="sm">Edit</Button>
                            <Button size="sm">Save to Library</Button>
                        </CardFooter>
                     </Card>
                </div>
            </div>
          </TabsContent>

          {/* LIBRARY TAB */}
          <TabsContent value="library" className="mt-6">
             <div className="flex gap-2 mb-4">
                <Button variant="outline" size="sm"><Filter className="w-4 h-4 mr-2"/> Filter</Button>
                <Input className="max-w-[300px] h-9" placeholder="Search library..."/>
             </div>

             <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {SEED_CONTENT.map((item) => (
                    <Card key={item.id} className="group hover:shadow-md transition-all cursor-pointer">
                    <CardHeader className="p-4 pb-2 flex flex-row items-start justify-between space-y-0">
                        <Badge variant="secondary" className="capitalize">{item.channel}</Badge>
                        <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground">
                        <MoreHorizontal className="w-4 h-4" />
                        </Button>
                    </CardHeader>
                    <CardContent className="p-4 pt-2 space-y-3">
                        <div className="flex justify-between items-start">
                             <h3 className="font-medium line-clamp-1">{item.title}</h3>
                             {item.type && <Badge variant="outline" className="text-[10px]">{item.type}</Badge>}
                        </div>
                        <p className="text-sm text-muted-foreground line-clamp-3 bg-muted/30 p-2 rounded-md italic">
                        "{item.content}"
                        </p>
                        <div className="flex items-center justify-between text-xs text-muted-foreground pt-2">
                        <span className={item.status === 'published' ? 'text-green-600 font-medium' : item.status === 'scheduled' ? 'text-blue-600 font-medium' : ''}>
                            {item.status.charAt(0).toUpperCase() + item.status.slice(1)}
                        </span>
                        <span>{item.language}</span>
                        </div>
                    </CardContent>
                    </Card>
                ))}
             </div>
          </TabsContent>
        </Tabs>
      </div>
    </AppLayout>
  );
}
