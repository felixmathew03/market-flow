import React from 'react';
import { useDroppable } from "@dnd-kit/core";
import { SortableContext, verticalListSortingStrategy } from "@dnd-kit/sortable";
import { Task, TaskStage } from "@/types";
import { TaskCard } from "./TaskCard";
import { ScrollArea } from "@/components/ui/scroll-area";
import { cn } from "@/lib/utils";

interface ColumnProps {
  id: TaskStage;
  title: string;
  tasks: Task[];
  onTaskClick: (task: Task) => void;
}

export const Column: React.FC<ColumnProps> = ({ id, title, tasks, onTaskClick }) => {
  const { setNodeRef } = useDroppable({
    id,
  });

  return (
    <div className="flex flex-col gap-4 h-full min-w-[280px] w-full">
      <div className="flex items-center justify-between px-2">
        <div className="flex items-center gap-2">
          <h3 className="font-bold text-sm uppercase tracking-wider text-foreground/80">{title}</h3>
          <span className="text-[10px] font-bold bg-secondary text-secondary-foreground px-2 py-0.5 rounded-full">
            {tasks.length}
          </span>
        </div>
      </div>

      <div
        ref={setNodeRef}
        className={cn(
          "flex-1 bg-secondary/20 rounded-2xl p-3 flex flex-col gap-3 min-h-[200px] border border-transparent transition-colors",
          "hover:bg-secondary/30"
        )}
      >
        <SortableContext items={tasks.map(t => t.id)} strategy={verticalListSortingStrategy}>
          <ScrollArea className="h-full">
            <div className="flex flex-col gap-3 pr-3">
              {tasks.map((task) => (
                <TaskCard key={task.id} task={task} onClick={() => onTaskClick(task)} />
              ))}
            </div>
          </ScrollArea>
        </SortableContext>
      </div>
    </div>
  );
}
