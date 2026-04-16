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
import { Plus, Edit, Trash2, Eye, Users, Calendar, Tag } from "lucide-react"

interface ContentTemplate {
  id: number
  title: string
  type: string
  category: string
  description: string
  assignedGyms: number
  status: string
  createdDate: string
  dueDate: string
}

export function AdminContentManagement() {
  const [activeTab, setActiveTab] = useState("templates")
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false)
  const [selectedTemplate, setSelectedTemplate] = useState<ContentTemplate | null>(null)

  const contentTemplates: ContentTemplate[] = [
    {
      id: 1,
      title: "New Year Fitness Challenge",
      type: "Social Media Post",
      category: "Promotional",
      description: "Motivational post about starting fitness journey in the new year",
      assignedGyms: 8,
      status: "active",
      createdDate: "2024-01-15",
      dueDate: "2024-02-01",
    },
    {
      id: 2,
      title: "Workout Form Tutorial",
      type: "Video Content",
      category: "Educational",
      description: "Instructional video showing proper squat form",
      assignedGyms: 12,
      status: "active",
      createdDate: "2024-01-10",
      dueDate: "2024-01-25",
    },
    {
      id: 3,
      title: "Member Spotlight Feature",
      type: "Instagram Story",
      category: "Community",
      description: "Highlighting member transformation stories",
      assignedGyms: 6,
      status: "draft",
      createdDate: "2024-01-12",
      dueDate: "2024-01-30",
    },
    {
      id: 4,
      title: "Nutrition Tips Blog",
      type: "Blog Post",
      category: "Educational",
      description: "Weekly nutrition tips for gym members",
      assignedGyms: 15,
      status: "active",
      createdDate: "2024-01-08",
      dueDate: "2024-01-22",
    },
  ]

  const contentTypes = ["Social Media Post", "Video Content", "Instagram Story", "Blog Post", "Email Newsletter"]
  const contentCategories = ["Promotional", "Educational", "Community", "Seasonal", "Product"]
  const gymList = ["FitLife Gym", "PowerHouse Fitness", "Iron Paradise", "Flex Zone", "Muscle Factory"]

  const getStatusBadge = (status: string) => {
    const variants = {
      active: "default",
      draft: "secondary",
      archived: "outline",
    } as const
    return <Badge variant={variants[status as keyof typeof variants] || "default"}>{status}</Badge>
  }

  const CreateContentDialog = () => (
    <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
      <DialogTrigger asChild>
        <Button>
          <Plus className="h-4 w-4 mr-2" />
          Create Content
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>Create New Content Template</DialogTitle>
          <DialogDescription>Create a new content template that can be assigned to multiple gyms</DialogDescription>
        </DialogHeader>
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="title">Content Title</Label>
              <Input id="title" placeholder="Enter content title" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="type">Content Type</Label>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Select content type" />
                </SelectTrigger>
                <SelectContent>
                  {contentTypes.map((type) => (
                    <SelectItem key={type} value={type}>
                      {type}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="category">Category</Label>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Select category" />
                </SelectTrigger>
                <SelectContent>
                  {contentCategories.map((category) => (
                    <SelectItem key={category} value={category}>
                      {category}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="dueDate">Due Date</Label>
              <Input id="dueDate" type="date" />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="description">Description</Label>
            <Textarea id="description" placeholder="Describe the content requirements and goals" rows={3} />
          </div>

          <div className="space-y-2">
            <Label>Assign to Gyms</Label>
            <div className="grid grid-cols-2 gap-2 max-h-32 overflow-y-auto">
              {gymList.map((gym) => (
                <label key={gym} className="flex items-center space-x-2">
                  <input type="checkbox" className="rounded" />
                  <span className="text-sm">{gym}</span>
                </label>
              ))}
            </div>
          </div>

          <div className="flex justify-end space-x-2">
            <Button variant="outline" onClick={() => setIsCreateDialogOpen(false)}>
              Cancel
            </Button>
            <Button onClick={() => setIsCreateDialogOpen(false)}>Create Content</Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Content Management</h2>
          <p className="text-gray-600">Create, manage, and assign content templates to gyms</p>
        </div>
        <CreateContentDialog />
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList>
          <TabsTrigger value="templates">Content Templates</TabsTrigger>
          <TabsTrigger value="assignments">Assignments</TabsTrigger>
          <TabsTrigger value="analytics">Analytics</TabsTrigger>
        </TabsList>

        <TabsContent value="templates" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Content Templates</CardTitle>
              <CardDescription>Manage all content templates and their assignments</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Title</TableHead>
                    <TableHead>Type</TableHead>
                    <TableHead>Category</TableHead>
                    <TableHead>Assigned Gyms</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Due Date</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {contentTemplates.map((template) => (
                    <TableRow key={template.id}>
                      <TableCell className="font-medium">{template.title}</TableCell>
                      <TableCell>
                        <Badge variant="outline">{template.type}</Badge>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center space-x-1">
                          <Tag className="h-3 w-3" />
                          <span className="text-sm">{template.category}</span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center space-x-1">
                          <Users className="h-3 w-3" />
                          <span className="text-sm">{template.assignedGyms} gyms</span>
                        </div>
                      </TableCell>
                      <TableCell>{getStatusBadge(template.status)}</TableCell>
                      <TableCell>
                        <div className="flex items-center space-x-1">
                          <Calendar className="h-3 w-3" />
                          <span className="text-sm">{template.dueDate}</span>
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

        <TabsContent value="assignments" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Content Assignments</CardTitle>
              <CardDescription>View and manage content assignments across all gyms</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {gymList.map((gym, index) => (
                  <Card key={gym}>
                    <CardHeader className="pb-3">
                      <CardTitle className="text-lg">{gym}</CardTitle>
                      <CardDescription>Active assignments</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span>Total Assigned:</span>
                          <span className="font-medium">{8 + index * 2}</span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span>Completed:</span>
                          <span className="font-medium text-green-600">{5 + index}</span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span>In Progress:</span>
                          <span className="font-medium text-blue-600">{2 + index}</span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span>Overdue:</span>
                          <span className="font-medium text-red-600">{Math.max(0, index - 1)}</span>
                        </div>
                      </div>
                      <Button variant="outline" size="sm" className="w-full mt-3 bg-transparent">
                        View Details
                      </Button>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="analytics" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <Card>
              <CardHeader className="pb-2">
                <CardDescription>Total Templates</CardDescription>
                <CardTitle className="text-3xl">24</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-gray-600">Active content templates</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-2">
                <CardDescription>Completion Rate</CardDescription>
                <CardTitle className="text-3xl">87%</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-gray-600">Average across all gyms</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-2">
                <CardDescription>On-Time Delivery</CardDescription>
                <CardTitle className="text-3xl">92%</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-gray-600">Content delivered on schedule</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-2">
                <CardDescription>Avg. Review Time</CardDescription>
                <CardTitle className="text-3xl">2.3d</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-gray-600">Days from submission to approval</p>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
