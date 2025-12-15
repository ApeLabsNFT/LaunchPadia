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
          <h2 className="text-3xl font-bold font-display tracking-tight text-white">Brand & Tone</h2>
          <p className="text-muted-foreground mt-1">Manage your brand identity and AI voice settings.</p>
        </div>

        <Tabs defaultValue="profile" className="w-full">
          <TabsList className="grid w-full grid-cols-2 max-w-[400px] bg-white/5">
            <TabsTrigger value="profile" className="data-[state=active]:bg-purple-600 data-[state=active]:text-white">Brand Profile</TabsTrigger>
            <TabsTrigger value="tone" className="data-[state=active]:bg-purple-600 data-[state=active]:text-white">Tone of Voice</TabsTrigger>
          </TabsList>

          <TabsContent value="profile" className="mt-6 space-y-6">
            <Card className="bg-white/5 border-white/10">
              <CardHeader>
                <CardTitle className="text-white">Core Identity</CardTitle>
                <CardDescription>The basics of your brand used for content generation.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid gap-4 md:grid-cols-2">
                  <div className="space-y-2">
                    <Label className="text-gray-300">Brand Name</Label>
                    <Input defaultValue={BRAND_PROFILE.name} className="bg-black/50 border-white/10 text-white" />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-gray-300">Website</Label>
                    <Input defaultValue={BRAND_PROFILE.website} className="bg-black/50 border-white/10 text-white" />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label className="text-gray-300">Tagline</Label>
                  <Input defaultValue={BRAND_PROFILE.tagline} className="bg-black/50 border-white/10 text-white" />
                </div>
                <div className="space-y-2">
                  <Label className="text-gray-300">Description</Label>
                  <Textarea className="min-h-[100px] bg-black/50 border-white/10 text-white" defaultValue={BRAND_PROFILE.description} />
                </div>
              </CardContent>
            </Card>

            <Card className="bg-white/5 border-white/10">
              <CardHeader>
                <CardTitle className="text-white">Target Audience</CardTitle>
                <CardDescription>Who are we talking to?</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label className="text-gray-300">Ideal Customer Profile (ICP)</Label>
                  <Textarea className="min-h-[80px] bg-black/50 border-white/10 text-white" defaultValue={BRAND_PROFILE.icp} />
                </div>
              </CardContent>
            </Card>
            
            <div className="flex justify-end">
              <Button className="bg-white text-black hover:bg-gray-200">Save Changes</Button>
            </div>
          </TabsContent>

          <TabsContent value="tone" className="mt-6 space-y-6">
             <Card className="bg-white/5 border-white/10">
              <CardHeader>
                <CardTitle className="text-white">Voice Settings</CardTitle>
                <CardDescription>Adjust how the AI sounds when writing for you.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-8">
                <div className="space-y-4">
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm font-medium text-gray-300">
                      <span>Casual</span>
                      <span>Formal</span>
                    </div>
                    <Slider defaultValue={[BRAND_PROFILE.tone.formal]} max={100} step={1} className="py-2" />
                  </div>
                  
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm font-medium text-gray-300">
                      <span>Direct / Concise</span>
                      <span>Storytelling</span>
                    </div>
                    <Slider defaultValue={[BRAND_PROFILE.tone.storytelling]} max={100} step={1} className="py-2" />
                  </div>

                   <div className="space-y-2">
                    <div className="flex justify-between text-sm font-medium text-gray-300">
                      <span>Professional (No Emojis)</span>
                      <span>Emoji Friendly 🚀</span>
                    </div>
                    <Slider defaultValue={[BRAND_PROFILE.tone.emojis]} max={100} step={1} className="py-2" />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-white/5 border-white/10">
              <CardHeader className="flex flex-row items-center justify-between">
                <div>
                  <CardTitle className="text-white">Tone Samples</CardTitle>
                  <CardDescription>Examples of your writing style for the AI to learn from.</CardDescription>
                </div>
                <Button size="sm" variant="outline" className="border-white/10 hover:bg-white/5 hover:text-white"><Plus className="w-4 h-4 mr-2"/> Add Sample</Button>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {[1, 2, 3].map((i) => (
                    <div key={i} className="flex gap-4 p-4 border border-white/10 rounded-lg bg-black/30 items-start group">
                      <div className="flex-1">
                        <p className="text-sm text-gray-400 italic">"Hey lovelies! ✨ Can't believe the response to our new Vitamin C serum. You guys are the best! 💖 #GlowUp"</p>
                      </div>
                      <Button variant="ghost" size="icon" className="opacity-0 group-hover:opacity-100 transition-opacity hover:bg-white/10 text-gray-400 hover:text-white">
                        <Trash2 className="w-4 h-4 text-red-400" />
                      </Button>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
            
             <div className="flex justify-end">
              <Button className="bg-white text-black hover:bg-gray-200">Save Tone Settings</Button>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </AppLayout>
  );
}
