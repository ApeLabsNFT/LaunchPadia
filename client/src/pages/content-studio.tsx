import { AppLayout } from "@/components/layout/AppLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { SEED_CONTENT } from "@/lib/mock-data";
import { Filter, MoreHorizontal, PenTool, Plus, Sparkles } from "lucide-react";

export default function ContentStudio() {
  return (
    <AppLayout>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-3xl font-bold font-display tracking-tight">Content Studio</h2>
            <p className="text-muted-foreground mt-1">Draft, generate, and organize your content.</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline"><Filter className="w-4 h-4 mr-2"/> Filter</Button>
            <Button><Plus className="w-4 h-4 mr-2"/> New Draft</Button>
          </div>
        </div>

        {/* AI Generator Teaser */}
        <Card className="bg-indigo-50 dark:bg-indigo-950/20 border-indigo-100 dark:border-indigo-900">
          <CardContent className="p-6">
            <div className="flex flex-col md:flex-row gap-4 items-center">
              <div className="flex-1 space-y-2">
                <h3 className="font-semibold flex items-center gap-2 text-indigo-700 dark:text-indigo-400">
                  <Sparkles className="w-4 h-4" /> AI Content Generator
                </h3>
                <div className="flex gap-2">
                  <Input placeholder="What do you want to post about today?" className="bg-white dark:bg-card border-indigo-200 dark:border-indigo-800" />
                </div>
              </div>
              <Button className="bg-indigo-600 hover:bg-indigo-700 text-white shadow-md">
                Generate Ideas
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Content Grid */}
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
                <h3 className="font-medium line-clamp-2">{item.title}</h3>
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
          
           {/* Add New Placeholder */}
           <div className="border-2 border-dashed rounded-xl flex flex-col items-center justify-center p-8 text-muted-foreground hover:text-primary hover:border-primary/50 hover:bg-primary/5 transition-colors cursor-pointer min-h-[200px]">
              <PenTool className="w-8 h-8 mb-2" />
              <p className="font-medium">Create from Template</p>
           </div>
        </div>
      </div>
    </AppLayout>
  );
}
