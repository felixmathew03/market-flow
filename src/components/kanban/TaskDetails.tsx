import React from 'react';
import { 
  Dialog, 
  DialogContent, 
  DialogHeader, 
  DialogTitle, 
  DialogDescription,
  DialogFooter
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { 
  Calendar, 
  Clock, 
  Link as LinkIcon, 
  MessageSquare, 
  FileText, 
  Video, 
  ExternalLink,
  Flag,
  Send,
  Plus
} from "lucide-react";
import { Task, AssetLink, Comment } from "@/types";
import { format } from "date-fns";
import { cn } from "@/lib/utils";

interface TaskDetailsProps {
  task: Task | null;
  isOpen: boolean;
  onClose: () => void;
  onUpdate: (task: Task) => void;
}

const MOCK_COMMENTS: Comment[] = [
  { id: 'c1', taskId: '1', userId: 'u1', userName: 'John Doe', message: 'The lighting in the first shot needs adjustment.', createdAt: new Date(Date.now() - 3600000).toISOString() },
  { id: 'c2', taskId: '1', userId: 'u2', userName: 'Sarah Smith', message: 'I will fix it in the next session.', createdAt: new Date(Date.now() - 1800000).toISOString() },
];

const MOCK_ASSETS: AssetLink[] = [
  { id: 'a1', taskId: '1', title: 'Script Draft v1', url: 'https://docs.google.com/document/d/1', type: 'SCRIPT' },
  { id: 'a2', taskId: '1', title: 'Raw Footage - Day 1', url: 'https://drive.google.com/drive/u/0/folders/1', type: 'GOOGLE_DRIVE' },
];

export function TaskDetails({ task, isOpen, onClose, onUpdate }: TaskDetailsProps) {
  const [comment, setComment] = React.useState('');

  if (!task) return null;

  const handleToggleRevision = () => {
    onUpdate({ ...task, revisionFlag: !task.revisionFlag });
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-3xl h-[80vh] flex flex-col p-0 overflow-hidden">
        <DialogHeader className="p-6 pb-0">
          <div className="flex items-center justify-between mb-2">
            <Badge variant="outline" className="uppercase text-[10px] font-bold tracking-wider">
              {task.stage.replace('_', ' ')}
            </Badge>
            <div className="flex items-center gap-2">
              <Button 
                variant={task.revisionFlag ? "destructive" : "outline"} 
                size="sm" 
                className="h-8 gap-2"
                onClick={handleToggleRevision}
              >
                <Flag className={cn("w-4 h-4", task.revisionFlag && "fill-current")} />
                {task.revisionFlag ? "Revision Requested" : "Flag for Revision"}
              </Button>
            </div>
          </div>
          <DialogTitle className="text-2xl font-bold">{task.title}</DialogTitle>
          <DialogDescription className="text-base">
            {task.description}
          </DialogDescription>
        </DialogHeader>

        <div className="flex-1 overflow-hidden flex flex-col mt-4">
          <Tabs defaultValue="overview" className="flex-1 flex flex-col">
            <div className="px-6">
              <TabsList className="w-full justify-start bg-transparent border-b rounded-none h-12 p-0 gap-6">
                <TabsTrigger value="overview" className="data-[state=active]:bg-transparent data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none shadow-none px-0 h-full">Overview</TabsTrigger>
                <TabsTrigger value="assets" className="data-[state=active]:bg-transparent data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none shadow-none px-0 h-full">Media Vault</TabsTrigger>
                <TabsTrigger value="comments" className="data-[state=active]:bg-transparent data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none shadow-none px-0 h-full">Comments</TabsTrigger>
              </TabsList>
            </div>

            <ScrollArea className="flex-1 p-6">
              <TabsContent value="overview" className="m-0 space-y-6">
                <div className="grid grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <h4 className="font-semibold text-sm text-muted-foreground uppercase tracking-wider">Production Notes</h4>
                    <p className="text-sm bg-secondary/30 p-4 rounded-xl border italic">
                      {task.productionNotes || "No specific production notes for this task yet."}
                    </p>
                  </div>
                  <div className="space-y-4">
                    <h4 className="font-semibold text-sm text-muted-foreground uppercase tracking-wider">Details</h4>
                    <div className="space-y-3">
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-muted-foreground flex items-center gap-2"><Calendar className="w-4 h-4" /> Deadline</span>
                        <span className="font-medium">{format(new Date(task.deadline), 'PPP')}</span>
                      </div>
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-muted-foreground flex items-center gap-2"><Clock className="w-4 h-4" /> Priority</span>
                        <Badge variant="outline">{task.priority}</Badge>
                      </div>
                    </div>
                  </div>
                </div>

                <Separator />

                <div className="space-y-4">
                  <h4 className="font-semibold text-sm text-muted-foreground uppercase tracking-wider">Assigned Team</h4>
                  <div className="grid grid-cols-3 gap-4">
                    {[
                      { role: 'Writer', id: task.assignedWriterId, name: 'Sarah Smith' },
                      { role: 'Cameraman', id: task.assignedCameramanId, name: 'Mike Johnson' },
                      { role: 'Editor', id: task.assignedEditorId, name: 'Elena Rodriguez' }
                    ].map((member) => (
                      <div key={member.role} className="flex items-center gap-3 p-3 bg-secondary/20 rounded-xl border">
                        <Avatar className="w-8 h-8">
                          <AvatarImage src={`https://picsum.photos/seed/${member.role}/100`} />
                          <AvatarFallback>{member.role[0]}</AvatarFallback>
                        </Avatar>
                        <div className="flex flex-col">
                          <span className="text-xs font-bold text-muted-foreground uppercase">{member.role}</span>
                          <span className="text-sm font-medium">{member.name}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="assets" className="m-0 space-y-6">
                <div className="flex items-center justify-between">
                  <h4 className="font-semibold text-sm text-muted-foreground uppercase tracking-wider">Assets & Links</h4>
                  <Button size="sm" variant="outline" className="gap-2">
                    <Plus className="w-4 h-4" /> Add Link
                  </Button>
                </div>
                <div className="grid gap-3">
                  {MOCK_ASSETS.map((asset) => (
                    <div key={asset.id} className="flex items-center justify-between p-4 bg-secondary/20 rounded-xl border group hover:border-primary/50 transition-colors">
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 bg-background rounded-lg flex items-center justify-center border">
                          {asset.type === 'SCRIPT' ? <FileText className="w-5 h-5 text-blue-500" /> : <Video className="w-5 h-5 text-orange-500" />}
                        </div>
                        <div className="flex flex-col">
                          <span className="font-medium">{asset.title}</span>
                          <span className="text-xs text-muted-foreground">{asset.type.replace('_', ' ')}</span>
                        </div>
                      </div>
                      <Button variant="ghost" size="icon" asChild>
                        <a href={asset.url} target="_blank" rel="noopener noreferrer">
                          <ExternalLink className="w-4 h-4" />
                        </a>
                      </Button>
                    </div>
                  ))}
                </div>
              </TabsContent>

              <TabsContent value="comments" className="m-0 flex flex-col gap-6">
                <div className="space-y-6">
                  {MOCK_COMMENTS.map((c) => (
                    <div key={c.id} className="flex gap-4">
                      <Avatar className="w-8 h-8">
                        <AvatarImage src={`https://picsum.photos/seed/${c.userId}/100`} />
                        <AvatarFallback>{c.userName[0]}</AvatarFallback>
                      </Avatar>
                      <div className="flex-1 space-y-1">
                        <div className="flex items-center justify-between">
                          <span className="text-sm font-bold">{c.userName}</span>
                          <span className="text-[10px] text-muted-foreground">{format(new Date(c.createdAt), 'MMM d, h:mm a')}</span>
                        </div>
                        <p className="text-sm bg-secondary/30 p-3 rounded-2xl rounded-tl-none border">
                          {c.message}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </TabsContent>
            </ScrollArea>
          </Tabs>
        </div>

        <div className="p-6 border-t bg-secondary/10">
          <div className="flex gap-3">
            <Input 
              placeholder="Add a comment..." 
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              className="flex-1 bg-background"
            />
            <Button size="icon" disabled={!comment.trim()}>
              <Send className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

