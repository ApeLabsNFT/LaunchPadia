import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Check, Circle, Sparkles, BookmarkPlus, Calendar, ArrowRight, Trophy } from "lucide-react";
import { useLocation } from "wouter";
import { cn } from "@/lib/utils";

interface UserProgress {
  hasSeenWelcome: boolean;
  firstContentAt: string | null;
  firstSaveAt: string | null;
  firstScheduleAt: string | null;
}

interface GettingStartedChecklistProps {
  progress: UserProgress;
  onDismiss?: () => void;
}

export function GettingStartedChecklist({ progress, onDismiss }: GettingStartedChecklistProps) {
  const [, setLocation] = useLocation();

  const steps = [
    {
      id: "generate",
      title: "Generate your first content",
      description: "Use AI to create a post in your brand voice",
      completed: !!progress.firstContentAt,
      action: () => setLocation("/app/content-studio?tab=generate"),
      icon: Sparkles,
      color: "purple"
    },
    {
      id: "save",
      title: "Save content to your library",
      description: "Keep your best content organized and ready to use",
      completed: !!progress.firstSaveAt,
      action: () => setLocation("/app/content-studio?tab=library"),
      icon: BookmarkPlus,
      color: "blue"
    },
    {
      id: "schedule",
      title: "Schedule your first post",
      description: "Plan when your content goes live",
      completed: !!progress.firstScheduleAt,
      action: () => setLocation("/app/planner"),
      icon: Calendar,
      color: "green"
    }
  ];

  const completedCount = steps.filter(s => s.completed).length;
  const allComplete = completedCount === steps.length;
  const progressPercentage = Math.round((completedCount / steps.length) * 100);

  if (allComplete) {
    return null;
  }

  return (
    <Card className="bg-gradient-to-br from-indigo-900/30 to-purple-900/20 border-white/10" data-testid="card-getting-started">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Trophy className="w-5 h-5 text-yellow-400" />
            <CardTitle className="text-lg text-white">Getting Started</CardTitle>
          </div>
          <span className="text-sm text-gray-400">{completedCount}/{steps.length} complete</span>
        </div>
        <CardDescription className="text-gray-400">
          Complete these steps to get the most out of LaunchPadia
        </CardDescription>
        <div className="mt-2 h-2 bg-white/10 rounded-full overflow-hidden">
          <div 
            className="h-full bg-gradient-to-r from-purple-500 to-indigo-500 transition-all duration-500"
            style={{ width: `${progressPercentage}%` }}
          />
        </div>
      </CardHeader>
      <CardContent className="space-y-2">
        {steps.map((step, idx) => (
          <div 
            key={step.id}
            className={cn(
              "flex items-center justify-between p-3 rounded-lg border transition-all",
              step.completed 
                ? "bg-white/5 border-white/5" 
                : "bg-white/5 border-white/10 hover:border-white/20 cursor-pointer"
            )}
            onClick={step.completed ? undefined : step.action}
            data-testid={`checklist-step-${step.id}`}
          >
            <div className="flex items-center gap-3">
              <div className={cn(
                "w-8 h-8 rounded-full flex items-center justify-center",
                step.completed ? "bg-green-500/20" : "bg-white/10"
              )}>
                {step.completed ? (
                  <Check className="w-4 h-4 text-green-400" />
                ) : (
                  <step.icon className={cn("w-4 h-4", `text-${step.color}-400`)} />
                )}
              </div>
              <div>
                <h4 className={cn(
                  "text-sm font-medium",
                  step.completed ? "text-gray-400 line-through" : "text-white"
                )}>
                  {step.title}
                </h4>
                <p className="text-xs text-gray-500">{step.description}</p>
              </div>
            </div>
            {!step.completed && (
              <Button variant="ghost" size="sm" className="text-gray-400 hover:text-white">
                <ArrowRight className="w-4 h-4" />
              </Button>
            )}
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
