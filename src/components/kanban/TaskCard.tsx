import React from 'react';
import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { Task } from "@/types";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Calendar, MessageSquare, Paperclip, AlertCircle } from "lucide-react";
import { format } from "date-fns";
import { cn } from "@/lib/utils";

export interface TaskCardProps {
  task: Task;
  onClick?: () => void;
}

const priorityColors = {
  LOW: "bg-blue-500/10 text-blue-500 border-blue-500/20",
  MEDIUM: "bg-yellow-500/10 text-yellow-500 border-yellow-500/20",
  HIGH: "bg-orange-500/10 text-orange-500 border-orange-500/20",
  URGENT: "bg-red-500/10 text-red-500 border-red-500/20",
};

export const TaskCard: React.FC<TaskCardProps> = ({ task, onClick }) => {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({
    id: task.id,
    data: {
      type: "Task",
      task,
    },
  });

  const style = {
    transition,
    transform: CSS.Translate.toString(transform),
  };

  if (isDragging) {
    return (
      <div
        ref={setNodeRef}
        style={style}
        className="opacity-30 bg-secondary/50 h-[150px] min-h-[150px] items-center flex justify-center rounded-xl border-2 border-dashed border-primary/20"
      />
    );
  }

  return (
    <Card
      ref={setNodeRef}
      style={style}
      {...attributes}
      {...listeners}
      onClick={onClick}
      className="group cursor-grab active:cursor-grabbing hover:border-primary/50 transition-colors shadow-sm"
    >
      <CardHeader className="p-4 pb-2 space-y-2">
        <div className="flex items-center justify-between">
          <Badge variant="outline" className={cn("text-[10px] px-1.5 py-0 font-bold uppercase", priorityColors[task.priority])}>
            {task.priority}
          </Badge>
          {task.revisionFlag && (
            <Badge variant="destructive" className="text-[10px] px-1.5 py-0 animate-pulse">
              REVISION
            </Badge>
          )}
        </div>
        <h4 className="font-semibold text-sm leading-tight group-hover:text-primary transition-colors">
          {task.title}
        </h4>
      </CardHeader>
      <CardContent className="p-4 pt-0">
        <p className="text-xs text-muted-foreground line-clamp-2">
          {task.description}
        </p>
      </CardContent>
      <CardFooter className="p-4 pt-0 flex items-center justify-between">
        <div className="flex items-center gap-3 text-muted-foreground">
          <div className="flex items-center gap-1">
            <Calendar className="w-3 h-3" />
            <span className="text-[10px]">{format(new Date(task.deadline), 'MMM d')}</span>
          </div>
          <div className="flex items-center gap-1">
            <MessageSquare className="w-3 h-3" />
            <span className="text-[10px]">3</span>
          </div>
        </div>
        <div className="flex -space-x-2">
          {[1, 2].map((i) => (
            <Avatar key={i} className="w-6 h-6 border-2 border-background">
              <AvatarImage src={`https://picsum.photos/seed/${task.id}-${i}/100`} />
              <AvatarFallback>U</AvatarFallback>
            </Avatar>
          ))}
        </div>
      </CardFooter>
    </Card>
  );
}
