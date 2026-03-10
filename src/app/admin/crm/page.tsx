"use client"

import { useState } from "react"
import { collection, doc } from "firebase/firestore"
import { useFirestore, useCollection, useMemoFirebase, updateDocumentNonBlocking } from "@/firebase"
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
import { Search, MoreVertical, Eye, MessageSquare, UserCheck, Loader2 } from "lucide-react"
import Link from "next/link"
import { format } from "date-fns"

export default function CRMPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const firestore = useFirestore()
  const leadsRef = useMemoFirebase(() => collection(firestore, 'leads'), [firestore]);
  const { data: leads, isLoading } = useCollection(leadsRef);

  const getStatusBadge = (status: string) => {
    switch (status?.toLowerCase()) {
      case "new": return <Badge className="bg-blue-500 rounded-none border-none">New</Badge>
      case "contacted": return <Badge className="bg-yellow-500 text-white rounded-none border-none">Contacted</Badge>
      case "qualified": return <Badge variant="outline" className="border-green-500 text-green-500 rounded-none">Qualified</Badge>
      case "closed": return <Badge variant="outline" className="border-gray-500 text-gray-500 rounded-none">Closed</Badge>
      default: return <Badge variant="outline" className="rounded-none">{status}</Badge>
    }
  }

  const handleStatusChange = (leadId: string, newStatus: string) => {
    const leadDocRef = doc(firestore, 'leads', leadId);
    updateDocumentNonBlocking(leadDocRef, {
      status: newStatus,
      updatedAt: new Date().toISOString()
    });
  }

  const filteredLeads = leads?.filter(l => 
    l.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    l.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    l.projectType.toLowerCase().includes(searchTerm.toLowerCase())
  ) || []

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
            className="pl-10 rounded-none" 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <Button variant="outline" className="rounded-none">Export CSV</Button>
      </div>

      <div className="rounded-none border bg-card">
        {isLoading ? (
          <div className="flex items-center justify-center py-24">
            <Loader2 className="animate-spin text-muted-foreground h-8 w-8" />
          </div>
        ) : (
          <Table>
            <TableHeader>
              <TableRow className="rounded-none">
                <TableHead>Lead Name</TableHead>
                <TableHead>Email</TableHead>
                <TableHead>Project Type</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Date Submitted</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredLeads.length > 0 ? (
                filteredLeads.map((lead) => (
                  <TableRow key={lead.id} className="rounded-none">
                    <TableCell className="font-bold">{lead.name}</TableCell>
                    <TableCell className="text-muted-foreground">{lead.email}</TableCell>
                    <TableCell>{lead.projectType}</TableCell>
                    <TableCell>{getStatusBadge(lead.status)}</TableCell>
                    <TableCell className="text-muted-foreground">
                      {format(new Date(lead.createdAt), "MMM d, yyyy")}
                    </TableCell>
                    <TableCell className="text-right">
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="icon" className="rounded-none">
                            <MoreVertical size={16} />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end" className="rounded-none">
                          <DropdownMenuItem asChild>
                            <Link href={`/admin/crm/${lead.id}`} className="gap-2 cursor-pointer">
                              <Eye size={14} /> View Details
                            </Link>
                          </DropdownMenuItem>
                          <DropdownMenuItem 
                            className="gap-2 text-green-500"
                            onClick={() => handleStatusChange(lead.id, 'qualified')}
                          >
                            <UserCheck size={14} /> Mark Qualified
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={6} className="text-center py-12 text-muted-foreground">
                    No leads found.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        )}
      </div>
    </div>
  )
}
