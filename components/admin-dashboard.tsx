"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Progress } from "@/components/ui/progress"
import {
  LogOut,
  Users,
  FileText,
  BarChart3,
  Settings,
  Eye,
  Edit,
  AlertCircle,
  CheckCircle,
  Clock,
  Shield,
} from "lucide-react"
import { AdminContentManagement } from "./admin-content-management"
import { AdminStatusTracking } from "./admin-status-tracking"
import { AdminUserManagement } from "./admin-user-management"

export function AdminDashboard() {
  const router = useRouter()
  const [userEmail] = useState(() => localStorage.getItem("userEmail") || "")
  const [activeTab, setActiveTab] = useState("overview")

  const handleLogout = () => {
    localStorage.removeItem("userRole")
    localStorage.removeItem("userEmail")
    router.push("/admin/login")
  }

  const stats = [
    { title: "Active Gyms", value: "24", description: "Gyms using the platform", change: "+3 this month" },
    { title: "Content Pieces", value: "156", description: "Total content created", change: "+12 this week" },
    { title: "Pending Reviews", value: "12", description: "Awaiting approval", change: "2 urgent" },
    { title: "Completed This Week", value: "43", description: "Content delivered", change: "+18% vs last week" },
  ]

  const gymData = [
    {
      id: 1,
      name: "FitLife Gym",
      location: "New York, NY",
      contentAssigned: 8,
      contentCompleted: 6,
      contentPending: 2,
      lastActivity: "2 hours ago",
      status: "active",
    },
    {
      id: 2,
      name: "PowerHouse Fitness",
      location: "Los Angeles, CA",
      contentAssigned: 12,
      contentCompleted: 8,
      contentPending: 4,
      lastActivity: "1 day ago",
      status: "active",
    },
    {
      id: 3,
      name: "Iron Paradise",
      location: "Chicago, IL",
      contentAssigned: 6,
      contentCompleted: 6,
      contentPending: 0,
      lastActivity: "3 hours ago",
      status: "active",
    },
    {
      id: 4,
      name: "Flex Zone",
      location: "Miami, FL",
      contentAssigned: 10,
      contentCompleted: 4,
      contentPending: 6,
      lastActivity: "5 days ago",
      status: "inactive",
    },
  ]

  const recentActivity = [
    {
      gym: "FitLife Gym",
      action: "Submitted content for review",
      content: "Social Media Post #12",
      time: "2 hours ago",
      status: "pending",
    },
    {
      gym: "PowerHouse Fitness",
      action: "Content approved",
      content: "Workout Video #8",
      time: "4 hours ago",
      status: "approved",
    },
    {
      gym: "Iron Paradise",
      action: "New content assigned",
      content: "Instagram Story #5",
      time: "6 hours ago",
      status: "assigned",
    },
    {
      gym: "FitLife Gym",
      action: "Content revision requested",
      content: "Blog Post #3",
      time: "1 day ago",
      status: "revision",
    },
  ]

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "pending":
        return <Clock className="h-4 w-4 text-yellow-500" />
      case "approved":
        return <CheckCircle className="h-4 w-4 text-green-500" />
      case "revision":
        return <AlertCircle className="h-4 w-4 text-red-500" />
      default:
        return <FileText className="h-4 w-4 text-blue-500" />
    }
  }

  const getStatusBadge = (status: string) => {
    const variants = {
      active: "default",
      inactive: "secondary",
    } as const
    return <Badge variant={variants[status as keyof typeof variants] || "default"}>{status}</Badge>
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Admin Header */}
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <h1 className="text-xl font-semibold text-gray-900">GymVision Admin</h1>
              <Badge variant="secondary" className="ml-3">
                Admin Dashboard
              </Badge>
            </div>
            <div className="flex items-center space-x-4">
              <span className="text-sm text-gray-600">{userEmail}</span>
              <Button variant="outline" size="sm" onClick={handleLogout}>
                <LogOut className="h-4 w-4 mr-2" />
                Logout
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => (
            <Card key={index}>
              <CardHeader className="pb-2">
                <CardDescription>{stat.title}</CardDescription>
                <CardTitle className="text-3xl">{stat.value}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-gray-600">{stat.description}</p>
                <p className="text-xs text-green-600 mt-1">{stat.change}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mb-6">
          <div className="border-b border-gray-200">
            <nav className="-mb-px flex space-x-8">
              {[
                { id: "overview", label: "Overview", icon: BarChart3 },
                { id: "gyms", label: "Gym Management", icon: Users },
                { id: "content", label: "Content Pipeline", icon: FileText },
                { id: "status", label: "Status Tracking", icon: Clock },
                { id: "users", label: "User Management", icon: Shield },
                { id: "settings", label: "Settings", icon: Settings },
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center py-2 px-1 border-b-2 font-medium text-sm ${
                    activeTab === tab.id
                      ? "border-blue-500 text-blue-600"
                      : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
                  }`}
                >
                  <tab.icon className="h-4 w-4 mr-2" />
                  {tab.label}
                </button>
              ))}
            </nav>
          </div>
        </div>

        {activeTab === "gyms" && (
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Gym Accounts</CardTitle>
                <CardDescription>Manage all gym accounts and their content progress</CardDescription>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Gym Name</TableHead>
                      <TableHead>Location</TableHead>
                      <TableHead>Content Progress</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Last Activity</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {gymData.map((gym) => (
                      <TableRow key={gym.id}>
                        <TableCell className="font-medium">{gym.name}</TableCell>
                        <TableCell>{gym.location}</TableCell>
                        <TableCell>
                          <div className="space-y-1">
                            <div className="flex justify-between text-sm">
                              <span>
                                {gym.contentCompleted}/{gym.contentAssigned} completed
                              </span>
                              <span>{Math.round((gym.contentCompleted / gym.contentAssigned) * 100)}%</span>
                            </div>
                            <Progress value={(gym.contentCompleted / gym.contentAssigned) * 100} className="h-2" />
                          </div>
                        </TableCell>
                        <TableCell>{getStatusBadge(gym.status)}</TableCell>
                        <TableCell className="text-sm text-gray-600">{gym.lastActivity}</TableCell>
                        <TableCell>
                          <div className="flex space-x-2">
                            <Button variant="outline" size="sm">
                              <Eye className="h-4 w-4" />
                            </Button>
                            <Button variant="outline" size="sm">
                              <Edit className="h-4 w-4" />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </div>
        )}

        {activeTab === "overview" && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Recent Activity</CardTitle>
                <CardDescription>Latest actions across all gym accounts</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {recentActivity.map((activity, index) => (
                    <div key={index} className="flex items-start space-x-3 p-3 rounded-lg bg-gray-50">
                      {getStatusIcon(activity.status)}
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-gray-900">{activity.gym}</p>
                        <p className="text-sm text-gray-600">{activity.action}</p>
                        <p className="text-xs text-blue-600">{activity.content}</p>
                        <p className="text-xs text-gray-500 mt-1">{activity.time}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Content Pipeline</CardTitle>
                <CardDescription>Current status of all content pieces</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex justify-between items-center p-3 rounded-lg bg-yellow-50">
                    <div className="flex items-center space-x-2">
                      <Clock className="h-5 w-5 text-yellow-600" />
                      <span className="font-medium">Pending Review</span>
                    </div>
                    <Badge variant="secondary">12 items</Badge>
                  </div>
                  <div className="flex justify-between items-center p-3 rounded-lg bg-blue-50">
                    <div className="flex items-center space-x-2">
                      <FileText className="h-5 w-5 text-blue-600" />
                      <span className="font-medium">In Progress</span>
                    </div>
                    <Badge variant="secondary">28 items</Badge>
                  </div>
                  <div className="flex justify-between items-center p-3 rounded-lg bg-green-50">
                    <div className="flex items-center space-x-2">
                      <CheckCircle className="h-5 w-5 text-green-600" />
                      <span className="font-medium">Completed</span>
                    </div>
                    <Badge variant="secondary">116 items</Badge>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {activeTab === "content" && <AdminContentManagement />}

        {activeTab === "status" && <AdminStatusTracking />}

        {activeTab === "users" && <AdminUserManagement />}

        {activeTab === "settings" && (
          <Card>
            <CardHeader>
              <CardTitle>System Settings</CardTitle>
              <CardDescription>Configure platform settings and preferences</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600">System settings interface will be built in the next phase.</p>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}
