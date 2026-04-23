import React from 'react';
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from "@/components/ui/table";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardHeader, CardContent } from '@/components/ui/card';
import { Plus, Search, MoreHorizontal, Mail, Shield } from "lucide-react";
import { User, UserRole } from "@/types";
import { cn } from "@/lib/utils";

const MOCK_USERS: User[] = [
  { id: '1', name: 'John Doe', email: 'john@example.com', role: 'TEAM_LEAD', avatar: 'https://picsum.photos/seed/u1/100' },
  { id: '2', name: 'Sarah Smith', email: 'sarah@example.com', role: 'SCRIPT_WRITER', avatar: 'https://picsum.photos/seed/u2/100' },
  { id: '3', name: 'Mike Johnson', email: 'mike@example.com', role: 'CAMERAMAN', avatar: 'https://picsum.photos/seed/u3/100' },
  { id: '4', name: 'Elena Rodriguez', email: 'elena@example.com', role: 'EDITOR', avatar: 'https://picsum.photos/seed/u4/100' },
  { id: '5', name: 'Chris Evans', email: 'chris@example.com', role: 'EDITOR', avatar: 'https://picsum.photos/seed/u5/100' },
];

const roleColors: Record<UserRole, string> = {
  TEAM_LEAD: "bg-purple-500/10 text-purple-600 border-purple-500/20",
  SCRIPT_WRITER: "bg-blue-500/10 text-blue-600 border-blue-500/20",
  CAMERAMAN: "bg-orange-500/10 text-orange-600 border-orange-500/20",
  EDITOR: "bg-emerald-500/10 text-emerald-600 border-emerald-500/20",
};

export default function TeamPage() {
  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Team Management</h1>
          <p className="text-muted-foreground">Manage your production team roles and permissions.</p>
        </div>
        <Button className="gap-2">
          <Plus className="w-4 h-4" /> Add Member
        </Button>
      </div>

      <Card className="shadow-sm border-none">
        <CardHeader className="pb-0">
          <div className="flex items-center gap-4">
            <div className="relative flex-1 max-w-sm">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input placeholder="Search members..." className="pl-10" />
            </div>
          </div>
        </CardHeader>
        <CardContent className="p-0 mt-6">
          <Table>
            <TableHeader>
              <TableRow className="bg-secondary/30">
                <TableHead className="w-[300px]">Member</TableHead>
                <TableHead>Role</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Active Tasks</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {MOCK_USERS.map((user) => (
                <TableRow key={user.id} className="hover:bg-secondary/10 transition-colors">
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <Avatar className="w-10 h-10">
                        <AvatarImage src={user.avatar} />
                        <AvatarFallback>{user.name[0]}</AvatarFallback>
                      </Avatar>
                      <div className="flex flex-col">
                        <span className="font-medium">{user.name}</span>
                        <span className="text-xs text-muted-foreground flex items-center gap-1">
                          <Mail className="w-3 h-3" /> {user.email}
                        </span>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline" className={cn("text-[10px] font-bold uppercase", roleColors[user.role])}>
                      <Shield className="w-3 h-3 mr-1" /> {user.role.replace('_', ' ')}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full bg-emerald-500" />
                      <span className="text-sm">Online</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <span className="text-sm font-medium">4</span>
                  </TableCell>
                  <TableCell className="text-right">
                    <Button variant="ghost" size="icon">
                      <MoreHorizontal className="w-4 h-4" />
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
