import React from 'react';
import { 
  DndContext, 
  DragOverlay, 
  PointerSensor, 
  useSensor, 
  useSensors,
  DragStartEvent,
  DragOverEvent,
  DragEndEvent,
  defaultDropAnimationSideEffects,
  DropAnimation
} from '@dnd-kit/core';
import { arrayMove } from '@dnd-kit/sortable';
import { Task, TaskStage } from '@/types';
import { Column } from '@/components/kanban/Column';
import { TaskCard } from '@/components/kanban/TaskCard';
import { TaskDetails } from '@/components/kanban/TaskDetails';
import { Button } from '@/components/ui/button';
import { Plus, Filter, Search } from 'lucide-react';
import { createPortal } from 'react-dom';
import { toast } from 'sonner';

const STAGES: { id: TaskStage; title: string; order: number }[] = [
  { id: 'BACKLOG', title: 'Backlog', order: 0 },
  { id: 'SCRIPTING', title: 'Scripting', order: 1 },
  { id: 'FILMING', title: 'Filming', order: 2 },
  { id: 'EDITING', title: 'Editing', order: 3 },
  { id: 'REVIEW', title: 'Review', order: 4 },
  { id: 'PUBLISHED', title: 'Published', order: 5 },
];

const MOCK_TASKS: Task[] = [
  {
    id: '1',
    projectId: 'p1',
    title: 'Summer Collection Teaser',
    description: 'Create a 15-second teaser for the upcoming summer collection launch.',
    stage: 'BACKLOG',
    priority: 'HIGH',
    deadline: new Date(Date.now() + 86400000 * 3).toISOString(),
    assetLinks: [],
    revisionFlag: false,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: '2',
    projectId: 'p1',
    title: 'Influencer Outreach Script',
    description: 'Draft scripts for influencer collaborations for the brand launch.',
    stage: 'SCRIPTING',
    priority: 'MEDIUM',
    deadline: new Date(Date.now() + 86400000 * 5).toISOString(),
    assetLinks: [],
    revisionFlag: true,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: '3',
    projectId: 'p2',
    title: 'Product Photography - Series A',
    description: 'High-res shots of the new tech gadgets for the catalog.',
    stage: 'FILMING',
    priority: 'URGENT',
    deadline: new Date(Date.now() + 86400000 * 1).toISOString(),
    assetLinks: [],
    revisionFlag: false,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  }
];

export default function KanbanPage() {
  const [tasks, setTasks] = React.useState<Task[]>(MOCK_TASKS);
  const [activeTask, setActiveTask] = React.useState<Task | null>(null);
  const [selectedTask, setSelectedTask] = React.useState<Task | null>(null);

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8,
      },
    })
  );

  const checkDependencies = (task: Task, targetStage: TaskStage): boolean => {
    const targetOrder = STAGES.find(s => s.id === targetStage)?.order || 0;
    
    // Dependency: Cameraman cannot start until script completed (FILMING requires SCRIPTING done)
    if (targetStage === 'FILMING' && task.stage === 'BACKLOG') {
      toast.error("Dependency Error: Scripting must be completed before filming starts.");
      return false;
    }

    // Dependency: Editor cannot start until Cameraman completes (EDITING requires FILMING done)
    if (targetStage === 'EDITING' && (task.stage === 'BACKLOG' || task.stage === 'SCRIPTING')) {
      toast.error("Dependency Error: Filming must be completed before editing starts.");
      return false;
    }

    return true;
  };

  const onDragStart = (event: DragStartEvent) => {
    if (event.active.data.current?.type === 'Task') {
      setActiveTask(event.active.data.current.task);
    }
  };

  const onDragOver = (event: DragOverEvent) => {
    const { active, over } = event;
    if (!over) return;

    const activeId = active.id;
    const overId = over.id;

    if (activeId === overId) return;

    const isActiveATask = active.data.current?.type === 'Task';
    const isOverATask = over.data.current?.type === 'Task';

    if (!isActiveATask) return;

    const task = active.data.current.task as Task;

    // Dropping a Task over another Task
    if (isActiveATask && isOverATask) {
      const overTask = over.data.current.task as Task;
      if (!checkDependencies(task, overTask.stage)) return;

      setTasks((tasks) => {
        const activeIndex = tasks.findIndex((t) => t.id === activeId);
        const overIndex = tasks.findIndex((t) => t.id === overId);

        if (tasks[activeIndex].stage !== tasks[overIndex].stage) {
          tasks[activeIndex].stage = tasks[overIndex].stage;
          return arrayMove(tasks, activeIndex, overIndex - 1);
        }

        return arrayMove(tasks, activeIndex, overIndex);
      });
    }

    // Dropping a Task over a Column
    const isOverAColumn = STAGES.some(s => s.id === overId);
    if (isActiveATask && isOverAColumn) {
      if (!checkDependencies(task, overId as TaskStage)) return;

      setTasks((tasks) => {
        const activeIndex = tasks.findIndex((t) => t.id === activeId);
        tasks[activeIndex].stage = overId as TaskStage;
        return arrayMove(tasks, activeIndex, activeIndex);
      });
    }
  };

  const onDragEnd = (event: DragEndEvent) => {
    setActiveTask(null);
  };

  const handleTaskUpdate = (updatedTask: Task) => {
    setTasks(prev => prev.map(t => t.id === updatedTask.id ? updatedTask : t));
    setSelectedTask(updatedTask);
  };

  const dropAnimation: DropAnimation = {
    sideEffects: defaultDropAnimationSideEffects({
      styles: {
        active: {
          opacity: '0.5',
        },
      },
    }),
  };

  return (
    <div className="h-full flex flex-col gap-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Production Board</h1>
          <p className="text-muted-foreground">Manage your marketing production workflow stages.</p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" className="gap-2">
            <Filter className="w-4 h-4" /> Filter
          </Button>
          <Button size="sm" className="gap-2">
            <Plus className="w-4 h-4" /> New Task
          </Button>
        </div>
      </div>

      <div className="flex-1 overflow-x-auto pb-4">
        <DndContext
          sensors={sensors}
          onDragStart={onDragStart}
          onDragOver={onDragOver}
          onDragEnd={onDragEnd}
        >
          <div className="flex gap-6 h-full min-h-[600px]">
            {STAGES.map((stage) => (
              <Column
                key={stage.id}
                id={stage.id}
                title={stage.title}
                tasks={tasks.filter((t) => t.stage === stage.id)}
                onTaskClick={setSelectedTask}
              />
            ))}
          </div>

          {createPortal(
            <DragOverlay dropAnimation={dropAnimation}>
              {activeTask ? <TaskCard task={activeTask} /> : null}
            </DragOverlay>,
            document.body
          )}
        </DndContext>
      </div>

      <TaskDetails 
        task={selectedTask}
        isOpen={!!selectedTask}
        onClose={() => setSelectedTask(null)}
        onUpdate={handleTaskUpdate}
      />

      {/* Add click listener to cards via Column/TaskCard if possible, or just hack it here for now */}
      {/* Actually, I'll update TaskCard to handle click if not dragging */}
    </div>
  );
}

