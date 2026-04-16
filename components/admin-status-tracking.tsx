"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Progress } from "@/components/ui/progress"
import {
  Clock,
  CheckCircle,
  AlertCircle,
  XCircle,
  Eye,
  MessageSquare,
  Calendar,
  Filter,
  Search,
  Download,
  RefreshCw,
} from "lucide-react"

interface ContentItem {
  id: number
  title: string
  gym: string
  type: string
  assignedDate: string
  dueDate: string
  status: "assigned" | "in-progress" | "submitted" | "revision" | "approved" | "overdue"
  priority: "low" | "medium" | "high" | "urgent"
  assignee: string
  progress: number
  lastUpdate: string
  comments: number
}

export function AdminStatusTracking() {
  const [activeTab, setActiveTab] = useState("all")
  const [selectedItem, setSelectedItem] = useState<ContentItem | null>(null)
  const [isUpdateDialogOpen, setIsUpdateDialogOpen] = useState(false)
  const [searchTerm, setSearchTerm] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")
  const [priorityFilter, setPriorityFilter] = useState("all")

  const contentItems: ContentItem[] = [
    {
      id: 1,
      title: "New Year Fitness Challenge",
      gym: "FitLife Gym",
      type: "Social Media Post",
      assignedDate: "2024-01-15",
      dueDate: "2024-02-01",
      status: "in-progress",
      priority: "high",
      assignee: "Sarah Johnson",
      progress: 65,
      lastUpdate: "2 hours ago",
      comments: 3,
    },
    {
      id: 2,
      title: "Workout Form Tutorial",
      gym: "PowerHouse Fitness",
      type: "Video Content",
      assignedDate: "2024-01-10",
      dueDate: "2024-01-25",
      status: "submitted",
      priority: "medium",
      assignee: "Mike Chen",
      progress: 100,
      lastUpdate: "1 day ago",
      comments: 1,
    },
    {
      id: 3,
      title: "Member Spotlight Feature",
      gym: "Iron Paradise",
      type: "Instagram Story",
      assignedDate: "2024-01-12",
      dueDate: "2024-01-20",
      status: "overdue",
      priority: "urgent",
      assignee: "Alex Rivera",
      progress: 30,
      lastUpdate: "3 days ago",
      comments: 5,
    },
    {
      id: 4,
      title: "Nutrition Tips Blog",
      gym: "Flex Zone",
      type: "Blog Post",
      assignedDate: "2024-01-08",
      dueDate: "2024-01-22",
      status: "approved",
      priority: "low",
      assignee: "Emma Davis",
      progress: 100,
      lastUpdate: "5 hours ago",
      comments: 2,
    },
    {
      id: 5,
      title: "Equipment Safety Guide",
      gym: "FitLife Gym",
      type: "Video Content",
      assignedDate: "2024-01-14",
      dueDate: "2024-01-28",
      status: "revision",
      priority: "medium",
      assignee: "Sarah Johnson",
      progress: 85,
      lastUpdate: "6 hours ago",
      comments: 4,
    },
  ]

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "assigned":
        return <Clock className="h-4 w-4 text-blue-500" />
      case "in-progress":
        return <RefreshCw className="h-4 w-4 text-yellow-500" />
      case "submitted":
        return <CheckCircle className="h-4 w-4 text-green-500" />
      case "revision":
        return <AlertCircle className="h-4 w-4 text-orange-500" />
      case "approved":
        return <CheckCircle className="h-4 w-4 text-green-600" />
      case "overdue":
        return <XCircle className="h-4 w-4 text-red-500" />
      default:
        return <Clock className="h-4 w-4 text-gray-500" />
    }
  }

  const getStatusBadge = (status: string) => {
    const variants = {
      assigned: "secondary",
      "in-progress": "default",
      submitted: "outline",
      revision: "destructive",
      approved: "default",
      overdue: "destructive",
    } as const
    return <Badge variant={variants[status as keyof typeof variants] || "secondary"}>{status.replace("-", " ")}</Badge>
  }

  const getPriorityBadge = (priority: string) => {
    const colors = {
      low: "bg-gray-100 text-gray-800",
      medium: "bg-blue-100 text-blue-800",
      high: "bg-orange-100 text-orange-800",
      urgent: "bg-red-100 text-red-800",
    }
    return <Badge className={colors[priority as keyof typeof colors] || colors.low}>{priority}</Badge>
  }

  const filteredItems = contentItems.filter((item) => {
    const matchesSearch =
      item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.gym.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.assignee.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = statusFilter === "all" || item.status === statusFilter
    const matchesPriority = priorityFilter === "all" || item.priority === priorityFilter
    return matchesSearch && matchesStatus && matchesPriority
  })

  const getItemsByStatus = (status: string) => {
    if (status === "all") return filteredItems
    return filteredItems.filter((item) => item.status === status)
  }

  const statusCounts = {
    all: contentItems.length,
    assigned: contentItems.filter((item) => item.status === "assigned").length,
    "in-progress": contentItems.filter((item) => item.status === "in-progress").length,
    submitted: contentItems.filter((item) => item.status === "submitted").length,
    revision: contentItems.filter((item) => item.status === "revision").length,
    approved: contentItems.filter((item) => item.status === "approved").length,
    overdue: contentItems.filter((item) => item.status === "overdue").length,
  }

  const UpdateStatusDialog = () => (
    <Dialog open={isUpdateDialogOpen} onOpenChange={setIsUpdateDialogOpen}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Update Content Status</DialogTitle>
          <DialogDescription>Update the status and add comments for: {selectedItem?.title}</DialogDescription>
        </DialogHeader>
        <div className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="status">Status</Label>
            <Select defaultValue={selectedItem?.status}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="assigned">Assigned</SelectItem>
                <SelectItem value="in-progress">In Progress</SelectItem>
                <SelectItem value="submitted">Submitted</SelectItem>
                <SelectItem value="revision">Needs Revision</SelectItem>
                <SelectItem value="approved">Approved</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="priority">Priority</Label>
            <Select defaultValue={selectedItem?.priority}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="low">Low</SelectItem>
                <SelectItem value="medium">Medium</SelectItem>
                <SelectItem value="high">High</SelectItem>
                <SelectItem value="urgent">Urgent</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="progress">Progress (%)</Label>
            <Input id="progress" type="number" min="0" max="100" defaultValue={selectedItem?.progress} />
          </div>

          <div className="space-y-2">
            <Label htmlFor="comment">Add Comment</Label>
            <Textarea id="comment" placeholder="Add a status update or feedback..." rows={3} />
          </div>

          <div className="flex justify-end space-x-2">
            <Button variant="outline" onClick={() => setIsUpdateDialogOpen(false)}>
              Cancel
            </Button>
            <Button onClick={() => setIsUpdateDialogOpen(false)}>Update Status</Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Status Tracking</h2>
          <p className="text-gray-600">Monitor and manage content progress across all gyms</p>
        </div>
        <div className="flex space-x-2">
          <Button variant="outline">
            <Download className="h-4 w-4 mr-2" />
            Export
          </Button>
          <Button variant="outline">
            <RefreshCw className="h-4 w-4 mr-2" />
            Refresh
          </Button>
        </div>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="pt-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="space-y-2">
              <Label htmlFor="search">Search</Label>
              <div className="relative">
                <Search className="absolute left-2 top-2.5 h-4 w-4 text-gray-400" />
                <Input
                  id="search"
                  placeholder="Search content..."
                  className="pl-8"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="status-filter">Status</Label>
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Statuses</SelectItem>
                  <SelectItem value="assigned">Assigned</SelectItem>
                  <SelectItem value="in-progress">In Progress</SelectItem>
                  <SelectItem value="submitted">Submitted</SelectItem>
                  <SelectItem value="revision">Needs Revision</SelectItem>
                  <SelectItem value="approved">Approved</SelectItem>
                  <SelectItem value="overdue">Overdue</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="priority-filter">Priority</Label>
              <Select value={priorityFilter} onValueChange={setPriorityFilter}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Priorities</SelectItem>
                  <SelectItem value="low">Low</SelectItem>
                  <SelectItem value="medium">Medium</SelectItem>
                  <SelectItem value="high">High</SelectItem>
                  <SelectItem value="urgent">Urgent</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Quick Actions</Label>
              <Button variant="outline" className="w-full bg-transparent">
                <Filter className="h-4 w-4 mr-2" />
                Clear Filters
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-7">
          <TabsTrigger value="all">All ({statusCounts.all})</TabsTrigger>
          <TabsTrigger value="assigned">Assigned ({statusCounts.assigned})</TabsTrigger>
          <TabsTrigger value="in-progress">In Progress ({statusCounts["in-progress"]})</TabsTrigger>
          <TabsTrigger value="submitted">Submitted ({statusCounts.submitted})</TabsTrigger>
          <TabsTrigger value="revision">Revision ({statusCounts.revision})</TabsTrigger>
          <TabsTrigger value="approved">Approved ({statusCounts.approved})</TabsTrigger>
          <TabsTrigger value="overdue">Overdue ({statusCounts.overdue})</TabsTrigger>
        </TabsList>

        <TabsContent value={activeTab} className="space-y-4">
          <Card>
            <CardContent className="p-0">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Content</TableHead>
                    <TableHead>Gym</TableHead>
                    <TableHead>Assignee</TableHead>
                    <TableHead>Progress</TableHead>
                    <TableHead>Priority</TableHead>
                    <TableHead>Due Date</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {getItemsByStatus(activeTab).map((item) => (
                    <TableRow key={item.id}>
                      <TableCell>
                        <div>
                          <p className="font-medium">{item.title}</p>
                          <p className="text-sm text-gray-600">{item.type}</p>
                        </div>
                      </TableCell>
                      <TableCell>{item.gym}</TableCell>
                      <TableCell>{item.assignee}</TableCell>
                      <TableCell>
                        <div className="space-y-1">
                          <div className="flex justify-between text-sm">
                            <span>{item.progress}%</span>
                          </div>
                          <Progress value={item.progress} className="h-2" />
                        </div>
                      </TableCell>
                      <TableCell>{getPriorityBadge(item.priority)}</TableCell>
                      <TableCell>
                        <div className="flex items-center space-x-1">
                          <Calendar className="h-3 w-3" />
                          <span className="text-sm">{item.dueDate}</span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center space-x-2">
                          {getStatusIcon(item.status)}
                          {getStatusBadge(item.status)}
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex space-x-1">
                          <Button variant="outline" size="sm">
                            <Eye className="h-3 w-3" />
                          </Button>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => {
                              setSelectedItem(item)
                              setIsUpdateDialogOpen(true)
                            }}
                          >
                            Update
                          </Button>
                          <Button variant="outline" size="sm">
                            <MessageSquare className="h-3 w-3" />
                            <span className="ml-1 text-xs">{item.comments}</span>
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
      </Tabs>

      <UpdateStatusDialog />
    </div>
  )
}
