import React from 'react';
import { 
  Card, 
  CardContent, 
  CardDescription, 
  CardFooter, 
  CardHeader, 
  CardTitle 
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Plus, MoreVertical, Calendar, Users, ArrowRight } from "lucide-react";
import { Project } from "@/types";
import { format } from "date-fns";
import { cn } from "@/lib/utils";

const MOCK_PROJECTS: Project[] = [
  {
    id: 'p1',
    title: 'Summer Collection 2026',
    description: 'Main production for the upcoming summer fashion line launch including teasers, catalog, and social media content.',
    priority: 'HIGH',
    deadline: new Date(Date.now() + 86400000 * 30).toISOString(),
    status: 'ACTIVE',
    createdAt: new Date().toISOString(),
  },
  {
    id: 'p2',
    title: 'Tech Gadgets Launch',
    description: 'Product photography and video reviews for the new series of tech gadgets.',
    priority: 'URGENT',
    deadline: new Date(Date.now() + 86400000 * 14).toISOString(),
    status: 'ACTIVE',
    createdAt: new Date().toISOString(),
  },
  {
    id: 'p3',
    title: 'Brand Refresh',
    description: 'Updating all brand assets and creating new brand guidelines video.',
    priority: 'MEDIUM',
    deadline: new Date(Date.now() + 86400000 * 60).toISOString(),
    status: 'ON_HOLD',
    createdAt: new Date().toISOString(),
  }
];

const priorityColors = {
  LOW: "bg-blue-500/10 text-blue-500 border-blue-500/20",
  MEDIUM: "bg-yellow-500/10 text-yellow-500 border-yellow-500/20",
  HIGH: "bg-orange-500/10 text-orange-500 border-orange-500/20",
  URGENT: "bg-red-500/10 text-red-500 border-red-500/20",
};

export default function ProjectsPage() {
  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Projects</h1>
          <p className="text-muted-foreground">Manage and track all active marketing campaigns.</p>
        </div>
        <Button className="gap-2">
          <Plus className="w-4 h-4" /> New Project
        </Button>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {MOCK_PROJECTS.map((project) => (
          <Card key={project.id} className="group hover:border-primary/50 transition-all shadow-sm">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between mb-2">
                <Badge variant="outline" className={cn("text-[10px] font-bold uppercase", priorityColors[project.priority])}>
                  {project.priority}
                </Badge>
                <Button variant="ghost" size="icon" className="h-8 w-8">
                  <MoreVertical className="w-4 h-4" />
                </Button>
              </div>
              <CardTitle className="group-hover:text-primary transition-colors">{project.title}</CardTitle>
              <CardDescription className="line-clamp-2">{project.description}</CardDescription>
            </CardHeader>
            <CardContent className="pb-3">
              <div className="space-y-4">
                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Calendar className="w-4 h-4" />
                    <span>{format(new Date(project.deadline), 'MMM d, yyyy')}</span>
                  </div>
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Users className="w-4 h-4" />
                    <span>8 Members</span>
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-muted-foreground">Progress</span>
                    <span className="font-medium">65%</span>
                  </div>
                  <div className="h-2 bg-secondary rounded-full overflow-hidden">
                    <div className="h-full bg-primary w-[65%]" />
                  </div>
                </div>
              </div>
            </CardContent>
            <CardFooter className="pt-3 border-t">
              <Button variant="ghost" className="w-full gap-2 group/btn">
                View Details <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}
