import React from 'react';
import { 
  format, 
  addMonths, 
  subMonths, 
  startOfMonth, 
  endOfMonth, 
  startOfWeek, 
  endOfWeek, 
  isSameMonth, 
  isSameDay, 
  addDays, 
  eachDayOfInterval 
} from 'date-fns';
import { ChevronLeft, ChevronRight, Plus, Calendar as CalendarIcon } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import { Task } from '@/types';

const MOCK_TASKS: Partial<Task>[] = [
  { id: '1', title: 'Summer Teaser', deadline: new Date().toISOString(), priority: 'HIGH' },
  { id: '2', title: 'Script Review', deadline: addDays(new Date(), 2).toISOString(), priority: 'MEDIUM' },
  { id: '3', title: 'Filming Day', deadline: addDays(new Date(), 5).toISOString(), priority: 'URGENT' },
  { id: '4', title: 'Final Edit', deadline: addDays(new Date(), 7).toISOString(), priority: 'HIGH' },
];

export default function CalendarPage() {
  const [currentMonth, setCurrentMonth] = React.useState(new Date());
  const [selectedDate, setSelectedDate] = React.useState(new Date());

  const nextMonth = () => setCurrentMonth(addMonths(currentMonth, 1));
  const prevMonth = () => setCurrentMonth(subMonths(currentMonth, 1));

  const monthStart = startOfMonth(currentMonth);
  const monthEnd = endOfMonth(monthStart);
  const startDate = startOfWeek(monthStart);
  const endDate = endOfWeek(monthEnd);

  const calendarDays = eachDayOfInterval({
    start: startDate,
    end: endDate,
  });

  const weekDays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  return (
    <div className="h-full flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Content Calendar</h1>
          <p className="text-muted-foreground">Schedule and visualize your production deadlines.</p>
        </div>
        <div className="flex items-center gap-2">
          <div className="flex items-center bg-card border rounded-lg p-1 mr-4">
            <Button variant="ghost" size="icon" onClick={prevMonth}>
              <ChevronLeft className="w-4 h-4" />
            </Button>
            <span className="px-4 font-semibold min-w-[140px] text-center">
              {format(currentMonth, 'MMMM yyyy')}
            </span>
            <Button variant="ghost" size="icon" onClick={nextMonth}>
              <ChevronRight className="w-4 h-4" />
            </Button>
          </div>
          <Button className="gap-2">
            <Plus className="w-4 h-4" /> Add Event
          </Button>
        </div>
      </div>

      <div className="flex-1 bg-card border rounded-2xl overflow-hidden flex flex-col">
        {/* Weekday Headers */}
        <div className="grid grid-cols-7 border-b bg-secondary/30">
          {weekDays.map((day) => (
            <div key={day} className="py-3 text-center text-xs font-bold uppercase tracking-wider text-muted-foreground">
              {day}
            </div>
          ))}
        </div>

        {/* Calendar Grid */}
        <div className="flex-1 grid grid-cols-7 grid-rows-5">
          {calendarDays.map((day, idx) => {
            const dayTasks = MOCK_TASKS.filter(t => isSameDay(new Date(t.deadline!), day));
            const isCurrentMonth = isSameMonth(day, monthStart);
            const isToday = isSameDay(day, new Date());

            return (
              <div 
                key={idx} 
                className={cn(
                  "border-r border-b p-2 flex flex-col gap-1 min-h-[120px] transition-colors hover:bg-secondary/10 cursor-pointer",
                  !isCurrentMonth && "bg-secondary/5 text-muted-foreground/50"
                )}
                onClick={() => setSelectedDate(day)}
              >
                <div className="flex items-center justify-between">
                  <span className={cn(
                    "text-sm font-medium w-7 h-7 flex items-center justify-center rounded-full",
                    isToday && "bg-primary text-primary-foreground",
                    isSameDay(day, selectedDate) && !isToday && "border-2 border-primary"
                  )}>
                    {format(day, 'd')}
                  </span>
                </div>
                
                <div className="flex flex-col gap-1 mt-1">
                  {dayTasks.map((task) => (
                    <div 
                      key={task.id} 
                      className={cn(
                        "text-[10px] px-1.5 py-0.5 rounded border truncate font-medium",
                        task.priority === 'URGENT' ? "bg-red-500/10 border-red-500/20 text-red-600" :
                        task.priority === 'HIGH' ? "bg-orange-500/10 border-orange-500/20 text-orange-600" :
                        "bg-blue-500/10 border-blue-500/20 text-blue-600"
                      )}
                    >
                      {task.title}
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
