
'use client';

import { useState, useMemo } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Users, PlusCircle, Search, MoreHorizontal, Edit2, UserX, UserCheck, Trash2 } from "lucide-react";
import { useToast } from '@/hooks/use-toast';

type UserRole = 'patient' | 'doctor' | 'hospital' | 'admin';
interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  status: 'Active' | 'Suspended' | 'Pending';
  dateJoined: string; // YYYY-MM-DD
}

const mockUsers: User[] = [
  { id: 'usr_001', name: 'Alice Smith', email: 'alice@example.com', role: 'patient', status: 'Active', dateJoined: '2023-01-15' },
  { id: 'usr_002', name: 'Dr. Bob Johnson', email: 'bob.doc@health.org', role: 'doctor', status: 'Active', dateJoined: '2022-11-20' },
  { id: 'usr_003', name: 'City General Hospital', email: 'admin@citygeneral.org', role: 'hospital', status: 'Active', dateJoined: '2022-09-01' },
  { id: 'usr_004', name: 'Charlie Brown', email: 'charlie@example.com', role: 'patient', status: 'Suspended', dateJoined: '2023-03-10' },
  { id: 'usr_005', name: 'Diana Prince', email: 'diana.admin@platform.com', role: 'admin', status: 'Active', dateJoined: '2022-05-01' },
  { id: 'usr_006', name: 'Dr. Eva Green', email: 'eva.doc@clinic.com', role: 'doctor', status: 'Pending', dateJoined: '2024-07-01' },
  { id: 'usr_007', name: 'Frank Wright', email: 'frank@example.com', role: 'patient', status: 'Active', dateJoined: '2023-08-22' },
];

export default function UserManagementPage() {
  const [users, setUsers] = useState<User[]>(mockUsers);
  const [searchTerm, setSearchTerm] = useState('');
  const { toast } = useToast();

  const filteredUsers = useMemo(() => {
    if (!searchTerm) return users;
    return users.filter(user =>
      user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.role.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [users, searchTerm]);

  const handleStatusChange = (userId: string, newStatus: User['status']) => {
    setUsers(prevUsers => prevUsers.map(user => 
      user.id === userId ? { ...user, status: newStatus } : user
    ));
    toast({ title: "Status Updated", description: `User ${userId} status changed to ${newStatus}.` });
  };

  const handleDeleteUser = (userId: string) => {
    // In a real app, this would involve confirmation and an API call
    setUsers(prevUsers => prevUsers.filter(user => user.id !== userId));
    toast({ title: "User Deleted", description: `User ${userId} has been removed.`, variant: "destructive" });
  };
  
  const getRoleBadgeVariant = (role: UserRole): "default" | "secondary" | "outline" | "destructive" => {
    switch (role) {
      case 'admin': return 'destructive';
      case 'doctor': return 'default'; // Using primary color for doctors
      case 'hospital': return 'secondary';
      case 'patient': return 'outline';
      default: return 'outline';
    }
  };
  
  const getStatusBadgeVariant = (status: User['status']): "default" | "secondary" | "outline" | "destructive" => {
    switch (status) {
      case 'Active': return 'default'; // Green or primary for active
      case 'Suspended': return 'destructive'; // Red for suspended
      case 'Pending': return 'secondary'; // Yellow or secondary for pending
      default: return 'outline';
    }
  };


  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <h1 className="text-3xl font-bold text-foreground flex items-center gap-2">
          <Users className="h-8 w-8 text-primary" />
          User Management
        </h1>
        <Button className="bg-accent text-accent-foreground hover:bg-accent/90">
          <PlusCircle className="mr-2 h-4 w-4" /> Add New User
        </Button>
      </div>

      <Card className="shadow-lg">
        <CardHeader>
          <CardTitle>Registered Users</CardTitle>
          <CardDescription>View, search, and manage user accounts on the platform.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="mb-6 flex items-center gap-2">
            <Search className="h-5 w-5 text-muted-foreground" />
            <Input
              type="text"
              placeholder="Search users by name, email, or role..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="max-w-sm"
            />
          </div>

          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Name</TableHead>
                  <TableHead>Email</TableHead>
                  <TableHead>Role</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Date Joined</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredUsers.length > 0 ? filteredUsers.map((user) => (
                  <TableRow key={user.id}>
                    <TableCell className="font-medium">{user.name}</TableCell>
                    <TableCell>{user.email}</TableCell>
                    <TableCell>
                      <Badge variant={getRoleBadgeVariant(user.role)}>{user.role.charAt(0).toUpperCase() + user.role.slice(1)}</Badge>
                    </TableCell>
                    <TableCell>
                      <Badge variant={getStatusBadgeVariant(user.status)}>{user.status}</Badge>
                    </TableCell>
                    <TableCell>{user.dateJoined}</TableCell>
                    <TableCell className="text-right">
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" className="h-8 w-8 p-0">
                            <span className="sr-only">Open menu</span>
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuLabel>Actions</DropdownMenuLabel>
                          <DropdownMenuItem onClick={() => toast({title: "Edit User", description: `Simulating edit for ${user.name}`})}>
                            <Edit2 className="mr-2 h-4 w-4" />
                            Edit User
                          </DropdownMenuItem>
                          {user.status === 'Active' && (
                            <DropdownMenuItem onClick={() => handleStatusChange(user.id, 'Suspended')}>
                              <UserX className="mr-2 h-4 w-4" />
                              Suspend User
                            </DropdownMenuItem>
                          )}
                          {user.status === 'Suspended' && (
                            <DropdownMenuItem onClick={() => handleStatusChange(user.id, 'Active')}>
                              <UserCheck className="mr-2 h-4 w-4" />
                              Activate User
                            </DropdownMenuItem>
                          )}
                           {user.status === 'Pending' && (
                            <DropdownMenuItem onClick={() => handleStatusChange(user.id, 'Active')}>
                              <UserCheck className="mr-2 h-4 w-4" />
                              Approve User
                            </DropdownMenuItem>
                          )}
                          <DropdownMenuSeparator />
                          <DropdownMenuItem 
                            className="text-destructive hover:!text-destructive-foreground hover:!bg-destructive/90"
                            onClick={() => handleDeleteUser(user.id)}
                          >
                            <Trash2 className="mr-2 h-4 w-4" />
                            Delete User
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                )) : (
                  <TableRow>
                    <TableCell colSpan={6} className="h-24 text-center">
                      No users found matching your search criteria.
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </div>
           {filteredUsers.length === 0 && searchTerm === '' && (
             <div className="text-center py-10">
                <p className="text-xl text-muted-foreground">No users registered yet.</p>
                <p className="text-sm text-muted-foreground mt-2">Click "Add New User" to begin.</p>
             </div>
           )}
        </CardContent>
      </Card>
    </div>
  );
}

