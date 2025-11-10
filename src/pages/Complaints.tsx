import { useState } from "react";
import { Plus, Pencil, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { toast } from "sonner";

interface Complaint {
  id: number;
  customerName: string;
  issue: string;
  status: "completed" | "in-progress" | "pending";
  assignedTechnician: string;
  date: string;
}

export default function Complaints() {
  const [complaints, setComplaints] = useState<Complaint[]>([
    { id: 1, customerName: "John Smith", issue: "Leaking pipe in kitchen", status: "in-progress", assignedTechnician: "Alex Martinez", date: "2024-11-08" },
    { id: 2, customerName: "Sarah Johnson", issue: "Electrical outlet not working", status: "pending", assignedTechnician: "Jordan Lee", date: "2024-11-09" },
    { id: 3, customerName: "Mike Wilson", issue: "AC not cooling properly", status: "completed", assignedTechnician: "Sam Taylor", date: "2024-11-07" },
    { id: 4, customerName: "Emily Brown", issue: "Cabinet door broken", status: "in-progress", assignedTechnician: "Casey Morgan", date: "2024-11-10" },
  ]);

  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingComplaint, setEditingComplaint] = useState<Complaint | null>(null);
  const [formData, setFormData] = useState({
    customerName: "",
    issue: "",
    status: "pending" as Complaint["status"],
    assignedTechnician: "",
    date: new Date().toISOString().split('T')[0],
  });

  const technicians = ["Alex Martinez", "Jordan Lee", "Sam Taylor", "Casey Morgan"];

  const handleAdd = () => {
    setEditingComplaint(null);
    setFormData({
      customerName: "",
      issue: "",
      status: "pending",
      assignedTechnician: "",
      date: new Date().toISOString().split('T')[0],
    });
    setIsDialogOpen(true);
  };

  const handleEdit = (complaint: Complaint) => {
    setEditingComplaint(complaint);
    setFormData(complaint);
    setIsDialogOpen(true);
  };

  const handleDelete = (id: number) => {
    setComplaints(complaints.filter((c) => c.id !== id));
    toast.success("Complaint deleted successfully");
  };

  const handleStatusChange = (id: number, newStatus: Complaint["status"]) => {
    setComplaints(
      complaints.map((c) => (c.id === id ? { ...c, status: newStatus } : c))
    );
    toast.success("Complaint status updated");
  };

  const handleSubmit = () => {
    if (editingComplaint) {
      setComplaints(
        complaints.map((c) =>
          c.id === editingComplaint.id ? { ...formData, id: c.id } : c
        )
      );
      toast.success("Complaint updated successfully");
    } else {
      const newComplaint = { ...formData, id: Date.now() };
      setComplaints([...complaints, newComplaint]);
      toast.success("Complaint added successfully");
    }
    setIsDialogOpen(false);
  };

  const getStatusBadge = (status: Complaint["status"]) => {
    switch (status) {
      case "completed":
        return <Badge className="bg-success text-success-foreground">Completed</Badge>;
      case "in-progress":
        return <Badge className="bg-warning text-warning-foreground">In Progress</Badge>;
      case "pending":
        return <Badge variant="secondary">Pending</Badge>;
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Complaints</h1>
          <p className="mt-2 text-muted-foreground">Track and manage customer complaints</p>
        </div>
        <Button onClick={handleAdd} className="gap-2">
          <Plus className="h-4 w-4" />
          Add Complaint
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>All Complaints</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Customer Name</TableHead>
                <TableHead>Issue</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Assigned Technician</TableHead>
                <TableHead>Date</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {complaints.map((complaint) => (
                <TableRow key={complaint.id}>
                  <TableCell className="font-medium">{complaint.customerName}</TableCell>
                  <TableCell className="max-w-xs truncate">{complaint.issue}</TableCell>
                  <TableCell>
                    <Select
                      value={complaint.status}
                      onValueChange={(value) =>
                        handleStatusChange(complaint.id, value as Complaint["status"])
                      }
                    >
                      <SelectTrigger className="w-[140px]">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="pending">Pending</SelectItem>
                        <SelectItem value="in-progress">In Progress</SelectItem>
                        <SelectItem value="completed">Completed</SelectItem>
                      </SelectContent>
                    </Select>
                  </TableCell>
                  <TableCell>{complaint.assignedTechnician}</TableCell>
                  <TableCell>{new Date(complaint.date).toLocaleDateString()}</TableCell>
                  <TableCell className="text-right">
                    <div className="flex justify-end gap-2">
                      <Button
                        variant="outline"
                        size="icon"
                        onClick={() => handleEdit(complaint)}
                      >
                        <Pencil className="h-4 w-4" />
                      </Button>
                      <Button
                        variant="outline"
                        size="icon"
                        onClick={() => handleDelete(complaint.id)}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>
              {editingComplaint ? "Edit Complaint" : "Add New Complaint"}
            </DialogTitle>
            <DialogDescription>
              {editingComplaint
                ? "Update the complaint information below."
                : "Fill in the details to add a new complaint."}
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="customerName">Customer Name</Label>
              <Input
                id="customerName"
                value={formData.customerName}
                onChange={(e) => setFormData({ ...formData, customerName: e.target.value })}
                placeholder="Enter customer name"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="issue">Issue Description</Label>
              <Textarea
                id="issue"
                value={formData.issue}
                onChange={(e) => setFormData({ ...formData, issue: e.target.value })}
                placeholder="Describe the issue"
                rows={3}
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="status">Status</Label>
                <Select
                  value={formData.status}
                  onValueChange={(value) =>
                    setFormData({ ...formData, status: value as Complaint["status"] })
                  }
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="pending">Pending</SelectItem>
                    <SelectItem value="in-progress">In Progress</SelectItem>
                    <SelectItem value="completed">Completed</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="date">Date</Label>
                <Input
                  id="date"
                  type="date"
                  value={formData.date}
                  onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="assignedTechnician">Assign Technician</Label>
              <Select
                value={formData.assignedTechnician}
                onValueChange={(value) =>
                  setFormData({ ...formData, assignedTechnician: value })
                }
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select a technician" />
                </SelectTrigger>
                <SelectContent>
                  {technicians.map((tech) => (
                    <SelectItem key={tech} value={tech}>
                      {tech}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsDialogOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleSubmit}>
              {editingComplaint ? "Update" : "Add"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
