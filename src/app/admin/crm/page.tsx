"use client"

import { useState } from "react"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Search, MoreVertical, Eye, MessageSquare, UserCheck } from "lucide-react"

const MOCK_LEADS = [
  { id: "1", name: "Sarah Johnson", email: "sarah@techflow.com", type: "Media Production", status: "New", date: "2024-03-10" },
  { id: "2", name: "Mike Chen", email: "mike@startup.io", type: "Digital Solutions", status: "Qualified", date: "2024-03-09" },
  { id: "3", name: "Elena Rodriguez", email: "elena@brand.com", type: "Livestream", status: "Contacted", date: "2024-03-08" },
  { id: "4", name: "David Wilson", email: "david@corp.net", type: "Media Production", status: "Closed", date: "2024-03-07" },
  { id: "5", name: "Lisa Park", email: "lisa@creative.com", type: "Digital Solutions", status: "New", date: "2024-03-06" },
]

export default function CRMPage() {
  const [searchTerm, setSearchTerm] = useState("")

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "New": return <Badge variant="default" className="bg-blue-500">New</Badge>
      case "Contacted": return <Badge variant="secondary" className="bg-yellow-500 text-white">Contacted</Badge>
      case "Qualified": return <Badge variant="outline" className="border-green-500 text-green-500">Qualified</Badge>
      case "Closed": return <Badge variant="outline" className="border-gray-500 text-gray-500">Closed</Badge>
      default: return <Badge variant="outline">{status}</Badge>
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">CRM / Leads</h1>
          <p className="text-muted-foreground">Manage and track your agency's business inquiries.</p>
        </div>
      </div>

      <div className="flex items-center gap-4">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={16} />
          <Input 
            placeholder="Search leads..." 
            className="pl-10" 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <Button variant="outline">Export CSV</Button>
      </div>

      <div className="rounded-xl border bg-card">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Lead Name</TableHead>
              <TableHead>Email</TableHead>
              <TableHead>Project Type</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Date Submitted</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {MOCK_LEADS.filter(l => l.name.toLowerCase().includes(searchTerm.toLowerCase())).map((lead) => (
              <TableRow key={lead.id}>
                <TableCell className="font-bold">{lead.name}</TableCell>
                <TableCell className="text-muted-foreground">{lead.email}</TableCell>
                <TableCell>{lead.type}</TableCell>
                <TableCell>{getStatusBadge(lead.status)}</TableCell>
                <TableCell className="text-muted-foreground">{lead.date}</TableCell>
                <TableCell className="text-right">
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="icon">
                        <MoreVertical size={16} />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem className="gap-2"><Eye size={14} /> View Details</DropdownMenuItem>
                      <DropdownMenuItem className="gap-2"><MessageSquare size={14} /> Add Note</DropdownMenuItem>
                      <DropdownMenuItem className="gap-2 text-green-500"><UserCheck size={14} /> Mark Qualified</DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  )
}