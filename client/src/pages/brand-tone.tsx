import { AppLayout } from "@/components/layout/AppLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { BRAND_PROFILE } from "@/lib/mock-data";
import { Slider } from "@/components/ui/slider";
import { Plus, Trash2 } from "lucide-react";

export default function BrandTone() {
  return (
    <AppLayout>
      <div className="space-y-6">
        <div>
          <h2 className="text-3xl font-bold font-display tracking-tight">Brand & Tone</h2>
          <p className="text-muted-foreground mt-1">Manage your brand identity and AI voice settings.</p>
        </div>

        <Tabs defaultValue="profile" className="w-full">
          <TabsList className="grid w-full grid-cols-2 max-w-[400px]">
            <TabsTrigger value="profile">Brand Profile</TabsTrigger>
            <TabsTrigger value="tone">Tone of Voice</TabsTrigger>
          </TabsList>

          <TabsContent value="profile" className="mt-6 space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Core Identity</CardTitle>
                <CardDescription>The basics of your brand used for content generation.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid gap-4 md:grid-cols-2">
                  <div className="space-y-2">
                    <Label>Brand Name</Label>
                    <Input defaultValue={BRAND_PROFILE.name} />
                  </div>
                  <div className="space-y-2">
                    <Label>Website</Label>
                    <Input defaultValue={BRAND_PROFILE.website} />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label>Tagline</Label>
                  <Input defaultValue={BRAND_PROFILE.tagline} />
                </div>
                <div className="space-y-2">
                  <Label>Description</Label>
                  <Textarea className="min-h-[100px]" defaultValue={BRAND_PROFILE.description} />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Target Audience</CardTitle>
                <CardDescription>Who are we talking to?</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label>Ideal Customer Profile (ICP)</Label>
                  <Textarea className="min-h-[80px]" defaultValue="Founders, SMB owners, and creators in India who want to grow their online presence but lack time or expertise." />
                </div>
              </CardContent>
            </Card>
            
            <div className="flex justify-end">
              <Button>Save Changes</Button>
            </div>
          </TabsContent>

          <TabsContent value="tone" className="mt-6 space-y-6">
             <Card>
              <CardHeader>
                <CardTitle>Voice Settings</CardTitle>
                <CardDescription>Adjust how the AI sounds when writing for you.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-8">
                <div className="space-y-4">
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm font-medium">
                      <span>Casual</span>
                      <span>Formal</span>
                    </div>
                    <Slider defaultValue={[BRAND_PROFILE.tone.formal]} max={100} step={1} />
                  </div>
                  
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm font-medium">
                      <span>Direct / Concise</span>
                      <span>Storytelling</span>
                    </div>
                    <Slider defaultValue={[BRAND_PROFILE.tone.storytelling]} max={100} step={1} />
                  </div>

                   <div className="space-y-2">
                    <div className="flex justify-between text-sm font-medium">
                      <span>Professional (No Emojis)</span>
                      <span>Emoji Friendly 🚀</span>
                    </div>
                    <Slider defaultValue={[BRAND_PROFILE.tone.emojis]} max={100} step={1} />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <div>
                  <CardTitle>Tone Samples</CardTitle>
                  <CardDescription>Examples of your writing style for the AI to learn from.</CardDescription>
                </div>
                <Button size="sm" variant="outline"><Plus className="w-4 h-4 mr-2"/> Add Sample</Button>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {[1, 2, 3].map((i) => (
                    <div key={i} className="flex gap-4 p-4 border rounded-lg bg-muted/30 items-start group">
                      <div className="flex-1">
                        <p className="text-sm text-muted-foreground italic">"Building in public is not just about sharing wins. It's about sharing the struggles, the pivots, and the lessons. That's where the real connection happens."</p>
                      </div>
                      <Button variant="ghost" size="icon" className="opacity-0 group-hover:opacity-100 transition-opacity">
                        <Trash2 className="w-4 h-4 text-destructive" />
                      </Button>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
            
             <div className="flex justify-end">
              <Button>Save Tone Settings</Button>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </AppLayout>
  );
}
