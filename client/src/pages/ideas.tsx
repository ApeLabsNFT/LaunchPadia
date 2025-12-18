import { AppLayout } from "@/components/layout/AppLayout";
import { Card, CardContent, CardHeader, CardTitle, CardFooter, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useState } from "react";
import { toast } from "@/hooks/use-toast";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useLocation } from "wouter";
import { 
  TrendingUp, 
  Bookmark, 
  BookmarkCheck, 
  Instagram, 
  MessageCircle, 
  Linkedin, 
  Heart, 
  MessageSquare, 
  Share2, 
  Sparkles,
  ExternalLink,
  Filter,
  Loader2,
  Trash2,
  RefreshCw,
  Zap
} from "lucide-react";
import { UpgradeModal } from "@/components/upgrade-modal";

type CompetitorPost = {
  id: string;
  brandName: string;
  brandHandle: string | null;
  platform: string;
  postContent: string;
  postUrl: string | null;
  likes: number;
  comments: number;
  shares: number;
  industry: string | null;
  language: string | null;
  whyItWorked: string | null;
  createdAt: string;
};

type SavedIdea = {
  id: string;
  userId: string;
  competitorPostId: string;
  notes: string | null;
  createdAt: string;
  post: CompetitorPost;
};


type RefreshLimitInfo = {
  canRefresh: boolean;
  remaining: number;
  reason?: string;
  plan: string;
};

type AIIdeasResponse = {
  ideas: CompetitorPost[];
  fromCache: boolean;
  industry: string;
  creditsRemaining?: number;
  creditsExhausted?: boolean;
  refreshLimitReached?: boolean;
  refreshLimitInfo?: RefreshLimitInfo;
};

export default function IdeasPage() {
  const queryClient = useQueryClient();
  const [, navigate] = useLocation();
  const [activeTab, setActiveTab] = useState("trending");
  const [platformFilter, setPlatformFilter] = useState<string | null>(null);
  const [isUpgradeModalOpen, setIsUpgradeModalOpen] = useState(false);
  const [isRefreshing, setIsRefreshing] = useState(false);

  const { data: aiIdeasData, isLoading: loadingPosts, error: ideasError, refetch } = useQuery<AIIdeasResponse>({
    queryKey: ['generate-ideas'],
    queryFn: async () => {
      const res = await fetch('/api/generate-ideas');
      if (res.status === 402) {
        // Credits exhausted - try to parse any cached data from response
        const data = await res.json();
        if (data.ideas) {
          return { ...data, creditsExhausted: true };
        }
        throw new Error('credits_exhausted');
      }
      if (!res.ok) throw new Error('Failed to fetch ideas');
      return res.json();
    },
    retry: false
  });

  // Handle credits exhausted state
  const showCreditsExhausted = aiIdeasData?.creditsExhausted || ideasError?.message === 'credits_exhausted';

  const competitorPosts = aiIdeasData?.ideas || [];
  const userIndustry = aiIdeasData?.industry;
  
  const refreshLimitInfo = aiIdeasData?.refreshLimitInfo;
  const canRefresh = refreshLimitInfo?.canRefresh ?? true;
  const refreshRemaining = refreshLimitInfo?.remaining ?? 0;
  
  const handleRefreshIdeas = async () => {
    if (!canRefresh) {
      if (refreshLimitInfo?.plan === 'free') {
        setIsUpgradeModalOpen(true);
      }
      toast({ 
        title: "Refresh Limit Reached", 
        description: refreshLimitInfo?.reason || "You've reached your refresh limit.", 
        variant: "destructive" 
      });
      return;
    }
    
    setIsRefreshing(true);
    try {
      const res = await fetch('/api/generate-ideas?refresh=true');
      if (res.status === 402) {
        setIsUpgradeModalOpen(true);
        toast({ 
          title: "Out of Credits", 
          description: "Upgrade to Pro for more AI credits.", 
          variant: "destructive" 
        });
        return;
      }
      if (res.status === 429) {
        const data = await res.json();
        if (data.error === 'refresh_limit_reached') {
          if (refreshLimitInfo?.plan === 'free') {
            setIsUpgradeModalOpen(true);
          }
          toast({ 
            title: "Refresh Limit Reached", 
            description: data.message || "You've used all your refreshes.", 
            variant: "destructive" 
          });
        }
        return;
      }
      if (!res.ok) {
        const errorData = await res.json().catch(() => ({}));
        throw new Error(errorData.error || 'Failed to refresh ideas');
      }
      queryClient.invalidateQueries({ queryKey: ['generate-ideas'] });
      toast({ title: "Ideas Refreshed", description: "Generated fresh ideas for your industry." });
    } catch (error: any) {
      toast({ 
        title: "Error", 
        description: error.message || "Failed to refresh ideas. Try again.", 
        variant: "destructive" 
      });
    } finally {
      setIsRefreshing(false);
    }
  };

  const { data: savedIdeas = [], isLoading: loadingSaved } = useQuery<SavedIdea[]>({
    queryKey: ['saved-ideas'],
    queryFn: async () => {
      const res = await fetch('/api/saved-ideas');
      if (!res.ok) throw new Error('Failed to fetch saved ideas');
      return res.json();
    }
  });

  const savedPostIds = new Set(savedIdeas.map(idea => idea.competitorPostId));

  const saveIdeaMutation = useMutation({
    mutationFn: async ({ postId, ideaContent }: { postId: string; ideaContent?: CompetitorPost }) => {
      const body: any = { competitorPostId: postId };
      // If it's an AI-generated temp ID, include the full content for persistence
      if (postId.startsWith('temp-') && ideaContent) {
        body.ideaContent = ideaContent;
      }
      const res = await fetch('/api/saved-ideas', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body)
      });
      if (!res.ok) throw new Error('Failed to save idea');
      return res.json();
    },
    onSuccess: (data) => {
      // Invalidate and refetch to get updated IDs
      queryClient.invalidateQueries({ queryKey: ['saved-ideas'] });
      queryClient.invalidateQueries({ queryKey: ['generate-ideas'] });
      toast({ title: "Idea Saved", description: "Added to your saved ideas." });
    }
  });

  const deleteSavedIdeaMutation = useMutation({
    mutationFn: async (ideaId: string) => {
      const res = await fetch(`/api/saved-ideas/${ideaId}`, { method: 'DELETE' });
      if (!res.ok) throw new Error('Failed to remove idea');
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['saved-ideas'] });
      toast({ title: "Removed", description: "Idea removed from saved." });
    }
  });

  const handleSaveIdea = (post: CompetitorPost) => {
    saveIdeaMutation.mutate({ postId: post.id, ideaContent: post });
  };

  const handleUnsaveIdea = (postId: string) => {
    const idea = savedIdeas.find(i => i.competitorPostId === postId);
    if (idea) {
      deleteSavedIdeaMutation.mutate(idea.id);
    }
  };

  const handleGenerateFromIdea = (post: CompetitorPost) => {
    const instruction = `Create content similar to this successful ${post.platform} post by ${post.brandName}: "${post.postContent.slice(0, 200)}..."

Key success factors: ${post.whyItWorked || 'High engagement, clear messaging'}`;

    navigate(`/app/content-studio?tab=generate&instruction=${encodeURIComponent(instruction)}&channel=${post.platform.toLowerCase()}`);
  };

  const getPlatformIcon = (platform: string) => {
    switch (platform.toLowerCase()) {
      case 'instagram': return <Instagram className="w-4 h-4" />;
      case 'whatsapp': return <MessageCircle className="w-4 h-4" />;
      case 'linkedin': return <Linkedin className="w-4 h-4" />;
      default: return <MessageSquare className="w-4 h-4" />;
    }
  };

  const getPlatformColor = (platform: string) => {
    switch (platform.toLowerCase()) {
      case 'instagram': return 'bg-pink-500/10 text-pink-400 border-pink-500/20';
      case 'whatsapp': return 'bg-green-500/10 text-green-400 border-green-500/20';
      case 'linkedin': return 'bg-blue-500/10 text-blue-400 border-blue-500/20';
      default: return 'bg-gray-500/10 text-gray-400 border-gray-500/20';
    }
  };

  const formatNumber = (num: number) => {
    if (num >= 1000) return `${(num / 1000).toFixed(1)}K`;
    return num.toString();
  };

  const renderPostCard = (post: CompetitorPost, isSaved: boolean, ideaId?: string) => (
    <Card key={post.id} className="bg-white/5 border-white/10 hover:border-purple-500/50 transition-all group" data-testid={`card-competitor-post-${post.id}`}>
      <CardHeader className="pb-2">
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-500 to-indigo-600 flex items-center justify-center text-white font-bold text-sm">
              {post.brandName.charAt(0)}
            </div>
            <div>
              <CardTitle className="text-base text-white">{post.brandName}</CardTitle>
              {post.brandHandle && (
                <CardDescription className="text-xs">{post.brandHandle}</CardDescription>
              )}
            </div>
          </div>
          <Badge variant="outline" className={getPlatformColor(post.platform)}>
            {getPlatformIcon(post.platform)}
            <span className="ml-1">{post.platform}</span>
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="space-y-3">
        <p className="text-sm text-gray-300 whitespace-pre-wrap line-clamp-5">{post.postContent}</p>
        
        <div className="flex items-center gap-4 text-xs text-muted-foreground pt-2">
          <span className="flex items-center gap-1">
            <Heart className="w-3 h-3 text-red-400" />
            {formatNumber(post.likes || 0)}
          </span>
          <span className="flex items-center gap-1">
            <MessageSquare className="w-3 h-3" />
            {formatNumber(post.comments || 0)}
          </span>
          <span className="flex items-center gap-1">
            <Share2 className="w-3 h-3" />
            {formatNumber(post.shares || 0)}
          </span>
        </div>

        {post.whyItWorked && (
          <div className="bg-yellow-500/5 border border-yellow-500/20 rounded-md p-2 mt-2">
            <p className="text-xs text-yellow-400 flex items-start gap-2">
              <TrendingUp className="w-3 h-3 mt-0.5 shrink-0" />
              <span>{post.whyItWorked}</span>
            </p>
          </div>
        )}

        {post.industry && (
          <Badge variant="secondary" className="text-[10px] bg-white/10 text-gray-300">
            {post.industry}
          </Badge>
        )}
      </CardContent>
      <CardFooter className="flex justify-between pt-0">
        <div className="flex gap-2">
          <Button
            variant="ghost"
            size="sm"
            className={`h-8 text-xs ${isSaved ? 'text-purple-400 hover:text-purple-300' : 'text-muted-foreground hover:text-white'}`}
            onClick={() => isSaved ? handleUnsaveIdea(post.id) : handleSaveIdea(post)}
            data-testid={`button-save-idea-${post.id}`}
          >
            {isSaved ? <BookmarkCheck className="w-4 h-4 mr-1" /> : <Bookmark className="w-4 h-4 mr-1" />}
            {isSaved ? 'Saved' : 'Save'}
          </Button>
          {post.postUrl && (
            <Button
              variant="ghost"
              size="sm"
              className="h-8 text-xs text-muted-foreground hover:text-white"
              onClick={() => window.open(post.postUrl!, '_blank')}
            >
              <ExternalLink className="w-4 h-4 mr-1" />
              View
            </Button>
          )}
        </div>
        <Button
          size="sm"
          className="h-8 text-xs bg-purple-600 hover:bg-purple-700 text-white"
          onClick={() => handleGenerateFromIdea(post)}
          data-testid={`button-generate-from-${post.id}`}
        >
          <Sparkles className="w-3 h-3 mr-1" />
          Generate Similar
        </Button>
      </CardFooter>
    </Card>
  );

  return (
    <AppLayout>
      <div className="space-y-6 pb-20">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-3xl font-bold font-display tracking-tight text-white">Ideas</h2>
            <p className="text-muted-foreground mt-1">
              AI-generated trending ideas for <span className="text-purple-400 font-medium">{userIndustry || "your industry"}</span>
            </p>
          </div>
          <div className="flex items-center gap-3">
            {refreshLimitInfo && (
              <span className="text-xs text-gray-500">
                {refreshLimitInfo.plan === 'free' 
                  ? `${refreshRemaining} refreshes left` 
                  : canRefresh ? '1 refresh available today' : 'Next refresh tomorrow'
                }
              </span>
            )}
            <Button 
              variant="outline" 
              size="sm" 
              onClick={handleRefreshIdeas} 
              disabled={isRefreshing || loadingPosts || !canRefresh}
              className={`border-purple-500/30 ${canRefresh ? 'text-purple-400 hover:bg-purple-500/10' : 'text-gray-500 opacity-50'}`}
              data-testid="button-refresh-ideas"
            >
              {isRefreshing ? (
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
              ) : (
                <RefreshCw className="w-4 h-4 mr-2" />
              )}
              Get Fresh Ideas
            </Button>
          </div>
        </div>
        
        {showCreditsExhausted && (
          <div className="flex items-center justify-between gap-4 p-4 rounded-lg bg-amber-900/20 border border-amber-500/30">
            <div className="flex items-center gap-2 text-sm text-amber-400">
              <Zap className="w-4 h-4" />
              <span>You've used all your AI credits this month. Showing cached ideas.</span>
            </div>
            <Button 
              size="sm" 
              className="bg-purple-600 hover:bg-purple-700"
              onClick={() => setIsUpgradeModalOpen(true)}
            >
              Upgrade to Pro
            </Button>
          </div>
        )}
        
        {aiIdeasData?.fromCache && !showCreditsExhausted && (
          <div className="flex items-center gap-2 text-sm text-gray-500">
            <Zap className="w-4 h-4" />
            <span>Showing cached ideas. Click "Get Fresh Ideas" to generate new ones (uses 1 credit).</span>
          </div>
        )}

        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <TabsList className="grid w-full sm:w-auto grid-cols-2 max-w-[300px] bg-white/5">
              <TabsTrigger value="trending" className="data-[state=active]:bg-purple-600 data-[state=active]:text-white">
                <TrendingUp className="w-4 h-4 mr-2" />
                Trending
              </TabsTrigger>
              <TabsTrigger value="saved" className="data-[state=active]:bg-purple-600 data-[state=active]:text-white">
                <BookmarkCheck className="w-4 h-4 mr-2" />
                Saved ({savedIdeas.length})
              </TabsTrigger>
            </TabsList>

            {activeTab === 'trending' && (
              <div className="flex items-center gap-2">
                <Filter className="w-4 h-4 text-muted-foreground" />
                <div className="flex gap-2">
                  <Badge
                    variant="outline"
                    className={`cursor-pointer ${!platformFilter ? 'bg-purple-500/20 border-purple-500 text-purple-300' : 'border-white/10 text-gray-400 hover:bg-white/10'}`}
                    onClick={() => setPlatformFilter(null)}
                  >
                    All
                  </Badge>
                  <Badge
                    variant="outline"
                    className={`cursor-pointer ${platformFilter === 'Instagram' ? 'bg-pink-500/20 border-pink-500 text-pink-300' : 'border-white/10 text-gray-400 hover:bg-white/10'}`}
                    onClick={() => setPlatformFilter('Instagram')}
                  >
                    <Instagram className="w-3 h-3 mr-1" />
                    Instagram
                  </Badge>
                  <Badge
                    variant="outline"
                    className={`cursor-pointer ${platformFilter === 'WhatsApp' ? 'bg-green-500/20 border-green-500 text-green-300' : 'border-white/10 text-gray-400 hover:bg-white/10'}`}
                    onClick={() => setPlatformFilter('WhatsApp')}
                  >
                    <MessageCircle className="w-3 h-3 mr-1" />
                    WhatsApp
                  </Badge>
                  <Badge
                    variant="outline"
                    className={`cursor-pointer ${platformFilter === 'LinkedIn' ? 'bg-blue-500/20 border-blue-500 text-blue-300' : 'border-white/10 text-gray-400 hover:bg-white/10'}`}
                    onClick={() => setPlatformFilter('LinkedIn')}
                  >
                    <Linkedin className="w-3 h-3 mr-1" />
                    LinkedIn
                  </Badge>
                </div>
              </div>
            )}
          </div>

          <TabsContent value="trending" className="mt-6">
            {loadingPosts ? (
              <div className="flex items-center justify-center py-12">
                <Loader2 className="w-8 h-8 animate-spin text-purple-400" />
              </div>
            ) : competitorPosts.length === 0 ? (
              <Card className="bg-white/5 border-white/10 p-12 text-center">
                <TrendingUp className="w-12 h-12 mx-auto text-muted-foreground mb-4" />
                <h3 className="text-lg font-semibold text-white mb-2">No Trending Posts Yet</h3>
                <p className="text-muted-foreground">We're curating the best D2C content. Check back soon!</p>
              </Card>
            ) : (
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {competitorPosts.map(post => renderPostCard(post, savedPostIds.has(post.id)))}
              </div>
            )}
          </TabsContent>

          <TabsContent value="saved" className="mt-6">
            {loadingSaved ? (
              <div className="flex items-center justify-center py-12">
                <Loader2 className="w-8 h-8 animate-spin text-purple-400" />
              </div>
            ) : savedIdeas.length === 0 ? (
              <Card className="bg-white/5 border-white/10 p-12 text-center">
                <Bookmark className="w-12 h-12 mx-auto text-muted-foreground mb-4" />
                <h3 className="text-lg font-semibold text-white mb-2">No Saved Ideas</h3>
                <p className="text-muted-foreground mb-4">Save trending posts to create similar content for your brand.</p>
                <Button 
                  onClick={() => setActiveTab('trending')}
                  className="bg-purple-600 hover:bg-purple-700"
                >
                  Browse Trending
                </Button>
              </Card>
            ) : (
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {savedIdeas.map(idea => renderPostCard(idea.post, true, idea.id))}
              </div>
            )}
          </TabsContent>
        </Tabs>

        <UpgradeModal open={isUpgradeModalOpen} onOpenChange={setIsUpgradeModalOpen} />
      </div>
    </AppLayout>
  );
}
