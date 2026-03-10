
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
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { MoreVertical, FileText, CheckCircle, Clock, AlertCircle, Loader2, ArrowLeft } from "lucide-react"
import Link from "next/link"
import { format } from "date-fns"
import { useToast } from "@/hooks/use-toast"

export default function InvoicesPage() {
  const firestore = useFirestore()
  const { toast } = useToast()
  const invoicesRef = useMemoFirebase(() => collection(firestore, 'invoices'), [firestore]);
  const { data: invoices, isLoading } = useCollection(invoicesRef);

  const handleStatusChange = (id: string, status: string) => {
    const docRef = doc(firestore, 'invoices', id);
    updateDocumentNonBlocking(docRef, { status, updatedAt: new Date().toISOString() });
    toast({ title: `Invoice marked as ${status}` });
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'paid': return <Badge className="bg-green-500 rounded-none border-none">Paid</Badge>
      case 'overdue': return <Badge className="bg-destructive rounded-none border-none">Overdue</Badge>
      case 'sent': return <Badge className="bg-blue-500 rounded-none border-none">Sent</Badge>
      default: return <Badge variant="outline" className="rounded-none">Draft</Badge>
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" asChild className="rounded-none">
          <Link href="/admin/finance"><ArrowLeft size={20} /></Link>
        </Button>
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Invoice Management</h1>
          <p className="text-muted-foreground">Detailed billing and payment tracking.</p>
        </div>
      </div>

      <div className="rounded-none border bg-card">
        {isLoading ? (
          <div className="flex items-center justify-center py-24">
            <Loader2 className="animate-spin h-8 w-8 text-muted-foreground" />
          </div>
        ) : (
          <Table>
            <TableHeader>
              <TableRow className="rounded-none">
                <TableHead>Invoice ID</TableHead>
                <TableHead>Client</TableHead>
                <TableHead>Amount</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Due Date</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {invoices && invoices.length > 0 ? (
                invoices.map((inv) => (
                  <TableRow key={inv.id} className="rounded-none">
                    <TableCell className="font-mono text-xs uppercase">{inv.id.substring(0, 8)}</TableCell>
                    <TableCell className="font-bold">{inv.clientName}</TableCell>
                    <TableCell className="font-bold">${inv.amount.toLocaleString()}</TableCell>
                    <TableCell>{getStatusBadge(inv.status)}</TableCell>
                    <TableCell className="text-muted-foreground">
                      {format(new Date(inv.dueDate), "MMM d, yyyy")}
                    </TableCell>
                    <TableCell className="text-right">
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="icon" className="rounded-none">
                            <MoreVertical size={16} />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end" className="rounded-none">
                          <DropdownMenuItem className="gap-2 cursor-pointer">
                            <FileText size={14} /> View PDF
                          </DropdownMenuItem>
                          <DropdownMenuItem 
                            className="gap-2 text-green-500 cursor-pointer"
                            onClick={() => handleStatusChange(inv.id, 'paid')}
                          >
                            <CheckCircle size={14} /> Mark Paid
                          </DropdownMenuItem>
                          <DropdownMenuItem 
                            className="gap-2 text-destructive cursor-pointer"
                            onClick={() => handleStatusChange(inv.id, 'overdue')}
                          >
                            <AlertCircle size={14} /> Mark Overdue
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={6} className="text-center py-12 text-muted-foreground">
                    No invoices found.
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
