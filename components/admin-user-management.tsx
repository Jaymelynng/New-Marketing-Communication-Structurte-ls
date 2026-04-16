"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Switch } from "@/components/ui/switch"
import {
  Plus,
  Edit,
  Trash2,
  Eye,
  Users,
  Mail,
  Phone,
  MapPin,
  Calendar,
  Shield,
  UserCheck,
  UserX,
  Search,
} from "lucide-react"

interface GymAccount {
  id: number
  name: string
  location: string
  email: string
  phone: string
  contactPerson: string
  status: "active" | "inactive" | "suspended"
  plan: "basic" | "premium" | "enterprise"
  joinDate: string
  lastLogin: string
  contentAssigned: number
  contentCompleted: number
  users: number
}

interface User {
  id: number
  name: string
  email: string
  role: "admin" | "gym_owner" | "content_creator" | "viewer"
  gym: string
  status: "active" | "inactive"
  lastLogin: string
  joinDate: string
}

export function AdminUserManagement() {
  const [activeTab, setActiveTab] = useState("gyms")
  const [isCreateGymDialogOpen, setIsCreateGymDialogOpen] = useState(false)
  const [isCreateUserDialogOpen, setIsCreateUserDialogOpen] = useState(false)
  const [selectedGym, setSelectedGym] = useState<GymAccount | null>(null)
  const [searchTerm, setSearchTerm] = useState("")

  const gymAccounts: GymAccount[] = [
    {
      id: 1,
      name: "FitLife Gym",
      location: "New York, NY",
      email: "contact@fitlifegym.com",
      phone: "(555) 123-4567",
      contactPerson: "Sarah Johnson",
      status: "active",
      plan: "premium",
      joinDate: "2023-06-15",
      lastLogin: "2 hours ago",
      contentAssigned: 8,
      contentCompleted: 6,
      users: 3,
    },
    {
      id: 2,
      name: "PowerHouse Fitness",
      location: "Los Angeles, CA",
      email: "info@powerhousefitness.com",
      phone: "(555) 987-6543",
      contactPerson: "Mike Chen",
      status: "active",
      plan: "enterprise",
      joinDate: "2023-04-20",
      lastLogin: "1 day ago",
      contentAssigned: 12,
      contentCompleted: 8,
      users: 5,
    },
    {
      id: 3,
      name: "Iron Paradise",
      location: "Chicago, IL",
      email: "hello@ironparadise.com",
      phone: "(555) 456-7890",
      contactPerson: "Alex Rivera",
      status: "active",
      plan: "basic",
      joinDate: "2023-08-10",
      lastLogin: "3 hours ago",
      contentAssigned: 6,
      contentCompleted: 6,
      users: 2,
    },
    {
      id: 4,
      name: "Flex Zone",
      location: "Miami, FL",
      email: "support@flexzone.com",
      phone: "(555) 321-0987",
      contactPerson: "Emma Davis",
      status: "inactive",
      plan: "premium",
      joinDate: "2023-03-05",
      lastLogin: "5 days ago",
      contentAssigned: 10,
      contentCompleted: 4,
      users: 4,
    },
  ]

  const users: User[] = [
    {
      id: 1,
      name: "Sarah Johnson",
      email: "sarah@fitlifegym.com",
      role: "gym_owner",
      gym: "FitLife Gym",
      status: "active",
      lastLogin: "2 hours ago",
      joinDate: "2023-06-15",
    },
    {
      id: 2,
      name: "Mike Chen",
      email: "mike@powerhousefitness.com",
      role: "gym_owner",
      gym: "PowerHouse Fitness",
      status: "active",
      lastLogin: "1 day ago",
      joinDate: "2023-04-20",
    },
    {
      id: 3,
      name: "Alex Rivera",
      email: "alex@ironparadise.com",
      role: "content_creator",
      gym: "Iron Paradise",
      status: "active",
      lastLogin: "3 hours ago",
      joinDate: "2023-08-10",
    },
    {
      id: 4,
      name: "Emma Davis",
      email: "emma@flexzone.com",
      role: "gym_owner",
      gym: "Flex Zone",
      status: "inactive",
      lastLogin: "5 days ago",
      joinDate: "2023-03-05",
    },
  ]

  const getStatusBadge = (status: string) => {
    const variants = {
      active: "default",
      inactive: "secondary",
      suspended: "destructive",
    } as const
    return <Badge variant={variants[status as keyof typeof variants] || "secondary"}>{status}</Badge>
  }

  const getPlanBadge = (plan: string) => {
    const colors = {
      basic: "bg-gray-100 text-gray-800",
      premium: "bg-blue-100 text-blue-800",
      enterprise: "bg-purple-100 text-purple-800",
    }
    return <Badge className={colors[plan as keyof typeof colors] || colors.basic}>{plan}</Badge>
  }

  const getRoleBadge = (role: string) => {
    const colors = {
      admin: "bg-red-100 text-red-800",
      gym_owner: "bg-green-100 text-green-800",
      content_creator: "bg-blue-100 text-blue-800",
      viewer: "bg-gray-100 text-gray-800",
    }
    return <Badge className={colors[role as keyof typeof colors] || colors.viewer}>{role.replace("_", " ")}</Badge>
  }

  const CreateGymDialog = () => (
    <Dialog open={isCreateGymDialogOpen} onOpenChange={setIsCreateGymDialogOpen}>
      <DialogTrigger asChild>
        <Button>
          <Plus className="h-4 w-4 mr-2" />
          Add Gym
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>Add New Gym Account</DialogTitle>
          <DialogDescription>Create a new gym account and set up their initial configuration</DialogDescription>
        </DialogHeader>
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="gymName">Gym Name</Label>
              <Input id="gymName" placeholder="Enter gym name" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="contactPerson">Contact Person</Label>
              <Input id="contactPerson" placeholder="Primary contact name" />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input id="email" type="email" placeholder="contact@gym.com" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="phone">Phone</Label>
              <Input id="phone" placeholder="(555) 123-4567" />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="location">Location</Label>
            <Input id="location" placeholder="City, State" />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="plan">Plan</Label>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Select plan" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="basic">Basic</SelectItem>
                  <SelectItem value="premium">Premium</SelectItem>
                  <SelectItem value="enterprise">Enterprise</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="status">Status</Label>
              <Select defaultValue="active">
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="active">Active</SelectItem>
                  <SelectItem value="inactive">Inactive</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="notes">Notes</Label>
            <Textarea id="notes" placeholder="Additional notes about this gym account" rows={3} />
          </div>

          <div className="flex justify-end space-x-2">
            <Button variant="outline" onClick={() => setIsCreateGymDialogOpen(false)}>
              Cancel
            </Button>
            <Button onClick={() => setIsCreateGymDialogOpen(false)}>Create Gym Account</Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )

  const CreateUserDialog = () => (
    <Dialog open={isCreateUserDialogOpen} onOpenChange={setIsCreateUserDialogOpen}>
      <DialogTrigger asChild>
        <Button>
          <Plus className="h-4 w-4 mr-2" />
          Add User
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Add New User</DialogTitle>
          <DialogDescription>Create a new user account and assign permissions</DialogDescription>
        </DialogHeader>
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="userName">Full Name</Label>
              <Input id="userName" placeholder="Enter full name" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="userEmail">Email</Label>
              <Input id="userEmail" type="email" placeholder="user@email.com" />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="userRole">Role</Label>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Select role" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="gym_owner">Gym Owner</SelectItem>
                  <SelectItem value="content_creator">Content Creator</SelectItem>
                  <SelectItem value="viewer">Viewer</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="userGym">Assign to Gym</Label>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Select gym" />
                </SelectTrigger>
                <SelectContent>
                  {gymAccounts.map((gym) => (
                    <SelectItem key={gym.id} value={gym.name}>
                      {gym.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="flex items-center space-x-2">
            <Switch id="sendInvite" defaultChecked />
            <Label htmlFor="sendInvite">Send invitation email</Label>
          </div>

          <div className="flex justify-end space-x-2">
            <Button variant="outline" onClick={() => setIsCreateUserDialogOpen(false)}>
              Cancel
            </Button>
            <Button onClick={() => setIsCreateUserDialogOpen(false)}>Create User</Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">User Management</h2>
          <p className="text-gray-600">Manage gym accounts and user permissions</p>
        </div>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList>
          <TabsTrigger value="gyms">Gym Accounts</TabsTrigger>
          <TabsTrigger value="users">Users</TabsTrigger>
          <TabsTrigger value="permissions">Permissions</TabsTrigger>
        </TabsList>

        <TabsContent value="gyms" className="space-y-4">
          <div className="flex justify-between items-center">
            <div className="relative">
              <Search className="absolute left-2 top-2.5 h-4 w-4 text-gray-400" />
              <Input
                placeholder="Search gyms..."
                className="pl-8 w-64"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <CreateGymDialog />
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Gym Accounts</CardTitle>
              <CardDescription>Manage all gym accounts and their settings</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Gym Details</TableHead>
                    <TableHead>Contact</TableHead>
                    <TableHead>Plan</TableHead>
                    <TableHead>Content Progress</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Last Login</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {gymAccounts.map((gym) => (
                    <TableRow key={gym.id}>
                      <TableCell>
                        <div>
                          <p className="font-medium">{gym.name}</p>
                          <div className="flex items-center space-x-1 text-sm text-gray-600">
                            <MapPin className="h-3 w-3" />
                            <span>{gym.location}</span>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="space-y-1">
                          <div className="flex items-center space-x-1 text-sm">
                            <Users className="h-3 w-3" />
                            <span>{gym.contactPerson}</span>
                          </div>
                          <div className="flex items-center space-x-1 text-sm text-gray-600">
                            <Mail className="h-3 w-3" />
                            <span>{gym.email}</span>
                          </div>
                          <div className="flex items-center space-x-1 text-sm text-gray-600">
                            <Phone className="h-3 w-3" />
                            <span>{gym.phone}</span>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>{getPlanBadge(gym.plan)}</TableCell>
                      <TableCell>
                        <div className="text-sm">
                          <span>
                            {gym.contentCompleted}/{gym.contentAssigned} completed
                          </span>
                          <p className="text-xs text-gray-600">{gym.users} users</p>
                        </div>
                      </TableCell>
                      <TableCell>{getStatusBadge(gym.status)}</TableCell>
                      <TableCell>
                        <div className="flex items-center space-x-1 text-sm">
                          <Calendar className="h-3 w-3" />
                          <span>{gym.lastLogin}</span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex space-x-1">
                          <Button variant="outline" size="sm">
                            <Eye className="h-3 w-3" />
                          </Button>
                          <Button variant="outline" size="sm">
                            <Edit className="h-3 w-3" />
                          </Button>
                          <Button variant="outline" size="sm">
                            <Trash2 className="h-3 w-3" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="users" className="space-y-4">
          <div className="flex justify-between items-center">
            <div className="relative">
              <Search className="absolute left-2 top-2.5 h-4 w-4 text-gray-400" />
              <Input placeholder="Search users..." className="pl-8 w-64" />
            </div>
            <CreateUserDialog />
          </div>

          <Card>
            <CardHeader>
              <CardTitle>User Accounts</CardTitle>
              <CardDescription>Manage individual user accounts and permissions</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>User</TableHead>
                    <TableHead>Role</TableHead>
                    <TableHead>Gym</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Last Login</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {users.map((user) => (
                    <TableRow key={user.id}>
                      <TableCell>
                        <div>
                          <p className="font-medium">{user.name}</p>
                          <p className="text-sm text-gray-600">{user.email}</p>
                        </div>
                      </TableCell>
                      <TableCell>{getRoleBadge(user.role)}</TableCell>
                      <TableCell>{user.gym}</TableCell>
                      <TableCell>
                        <div className="flex items-center space-x-2">
                          {user.status === "active" ? (
                            <UserCheck className="h-4 w-4 text-green-500" />
                          ) : (
                            <UserX className="h-4 w-4 text-red-500" />
                          )}
                          {getStatusBadge(user.status)}
                        </div>
                      </TableCell>
                      <TableCell>{user.lastLogin}</TableCell>
                      <TableCell>
                        <div className="flex space-x-1">
                          <Button variant="outline" size="sm">
                            <Edit className="h-3 w-3" />
                          </Button>
                          <Button variant="outline" size="sm">
                            <Shield className="h-3 w-3" />
                          </Button>
                          <Button variant="outline" size="sm">
                            <Trash2 className="h-3 w-3" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="permissions" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Role Permissions</CardTitle>
              <CardDescription>Configure permissions for different user roles</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {[
                  { role: "Admin", description: "Full system access and management" },
                  { role: "Gym Owner", description: "Manage their gym's content and users" },
                  { role: "Content Creator", description: "Create and submit content" },
                  { role: "Viewer", description: "View content and progress only" },
                ].map((roleInfo) => (
                  <div key={roleInfo.role} className="border rounded-lg p-4">
                    <div className="flex justify-between items-center mb-3">
                      <div>
                        <h4 className="font-medium">{roleInfo.role}</h4>
                        <p className="text-sm text-gray-600">{roleInfo.description}</p>
                      </div>
                      <Button variant="outline" size="sm">
                        <Edit className="h-3 w-3 mr-1" />
                        Edit
                      </Button>
                    </div>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                      <div className="flex items-center space-x-2">
                        <Switch defaultChecked={roleInfo.role === "Admin"} />
                        <span>View Dashboard</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Switch defaultChecked={["Admin", "Gym Owner"].includes(roleInfo.role)} />
                        <span>Manage Content</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Switch defaultChecked={roleInfo.role === "Admin"} />
                        <span>Manage Users</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Switch defaultChecked={["Admin", "Gym Owner", "Content Creator"].includes(roleInfo.role)} />
                        <span>Upload Content</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
