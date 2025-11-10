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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { toast } from "sonner";

interface Technician {
  id: number;
  name: string;
  contact: string;
  email: string;
  skill: string;
  status: "available" | "busy" | "offline";
}

export default function Technicians() {
  const [technicians, setTechnicians] = useState<Technician[]>([
    { id: 1, name: "Alex Martinez", contact: "+1 234 567 8901", email: "alex@example.com", skill: "Plumbing", status: "available" },
    { id: 2, name: "Jordan Lee", contact: "+1 234 567 8902", email: "jordan@example.com", skill: "Electrical", status: "busy" },
    { id: 3, name: "Sam Taylor", contact: "+1 234 567 8903", email: "sam@example.com", skill: "HVAC", status: "available" },
    { id: 4, name: "Casey Morgan", contact: "+1 234 567 8904", email: "casey@example.com", skill: "Carpentry", status: "offline" },
  ]);

  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingTechnician, setEditingTechnician] = useState<Technician | null>(null);
  const [formData, setFormData] = useState({
    name: "",
    contact: "",
    email: "",
    skill: "",
    status: "available" as Technician["status"],
  });

  const handleAdd = () => {
    setEditingTechnician(null);
    setFormData({ name: "", contact: "", email: "", skill: "", status: "available" });
    setIsDialogOpen(true);
  };

  const handleEdit = (technician: Technician) => {
    setEditingTechnician(technician);
    setFormData(technician);
    setIsDialogOpen(true);
  };

  const handleDelete = (id: number) => {
    setTechnicians(technicians.filter((t) => t.id !== id));
    toast.success("Technician deleted successfully");
  };

  const handleSubmit = () => {
    if (editingTechnician) {
      setTechnicians(
        technicians.map((t) =>
          t.id === editingTechnician.id ? { ...formData, id: t.id } : t
        )
      );
      toast.success("Technician updated successfully");
    } else {
      const newTechnician = { ...formData, id: Date.now() };
      setTechnicians([...technicians, newTechnician]);
      toast.success("Technician added successfully");
    }
    setIsDialogOpen(false);
  };

  const getStatusBadge = (status: Technician["status"]) => {
    switch (status) {
      case "available":
        return <Badge className="bg-success text-success-foreground">Available</Badge>;
      case "busy":
        return <Badge className="bg-warning text-warning-foreground">Busy</Badge>;
      case "offline":
        return <Badge variant="secondary">Offline</Badge>;
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Technicians</h1>
          <p className="mt-2 text-muted-foreground">Manage your service technicians</p>
        </div>
        <Button onClick={handleAdd} className="gap-2">
          <Plus className="h-4 w-4" />
          Add Technician
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>All Technicians</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Name</TableHead>
                <TableHead>Contact</TableHead>
                <TableHead>Email</TableHead>
                <TableHead>Skill</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {technicians.map((technician) => (
                <TableRow key={technician.id}>
                  <TableCell className="font-medium">{technician.name}</TableCell>
                  <TableCell>{technician.contact}</TableCell>
                  <TableCell>{technician.email}</TableCell>
                  <TableCell>{technician.skill}</TableCell>
                  <TableCell>{getStatusBadge(technician.status)}</TableCell>
                  <TableCell className="text-right">
                    <div className="flex justify-end gap-2">
                      <Button
                        variant="outline"
                        size="icon"
                        onClick={() => handleEdit(technician)}
                      >
                        <Pencil className="h-4 w-4" />
                      </Button>
                      <Button
                        variant="outline"
                        size="icon"
                        onClick={() => handleDelete(technician.id)}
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
        <DialogContent>
          <DialogHeader>
            <DialogTitle>
              {editingTechnician ? "Edit Technician" : "Add New Technician"}
            </DialogTitle>
            <DialogDescription>
              {editingTechnician
                ? "Update the technician information below."
                : "Fill in the details to add a new technician."}
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="name">Name</Label>
              <Input
                id="name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="Enter technician name"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="contact">Contact</Label>
              <Input
                id="contact"
                value={formData.contact}
                onChange={(e) => setFormData({ ...formData, contact: e.target.value })}
                placeholder="+1 234 567 8900"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                placeholder="email@example.com"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="skill">Skill</Label>
              <Input
                id="skill"
                value={formData.skill}
                onChange={(e) => setFormData({ ...formData, skill: e.target.value })}
                placeholder="e.g., Plumbing, Electrical"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="status">Status</Label>
              <Select
                value={formData.status}
                onValueChange={(value) =>
                  setFormData({ ...formData, status: value as Technician["status"] })
                }
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="available">Available</SelectItem>
                  <SelectItem value="busy">Busy</SelectItem>
                  <SelectItem value="offline">Offline</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsDialogOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleSubmit}>
              {editingTechnician ? "Update" : "Add"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
