import { MapPin, Navigation } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface TechnicianLocation {
  id: number;
  name: string;
  status: "available" | "busy";
  currentTask: string;
  location: { lat: number; lng: number };
}

export default function TrackingMap() {
  const technicians: TechnicianLocation[] = [
    { id: 1, name: "Alex Martinez", status: "busy", currentTask: "Plumbing repair at 123 Main St", location: { lat: 40.7128, lng: -74.0060 } },
    { id: 2, name: "Jordan Lee", status: "available", currentTask: "Awaiting assignment", location: { lat: 40.7580, lng: -73.9855 } },
    { id: 3, name: "Sam Taylor", status: "busy", currentTask: "HVAC maintenance at 456 Oak Ave", location: { lat: 40.7489, lng: -73.9680 } },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Technician Tracking</h1>
        <p className="mt-2 text-muted-foreground">Real-time location tracking of field technicians</p>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Map Placeholder */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <MapPin className="h-5 w-5 text-primary" />
              Live Map View
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="relative aspect-video overflow-hidden rounded-lg border-2 border-dashed border-border bg-muted">
              <div className="flex h-full flex-col items-center justify-center p-8 text-center">
                <Navigation className="mb-4 h-12 w-12 text-muted-foreground" />
                <h3 className="mb-2 text-lg font-semibold text-foreground">Google Maps Integration</h3>
                <p className="mb-4 max-w-md text-sm text-muted-foreground">
                  To enable live technician tracking, integrate Google Maps API. Configure your API key in the settings to display real-time locations.
                </p>
                <div className="rounded-lg bg-card p-4 text-left">
                  <p className="text-xs font-mono text-muted-foreground">
                    Steps to integrate:
                  </p>
                  <ol className="mt-2 space-y-1 text-xs text-muted-foreground">
                    <li>1. Get Google Maps API key</li>
                    <li>2. Enable Maps JavaScript API</li>
                    <li>3. Add key to environment variables</li>
                    <li>4. Implement map component</li>
                  </ol>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Technician List */}
        <Card>
          <CardHeader>
            <CardTitle>Active Technicians</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {technicians.map((tech) => (
                <div
                  key={tech.id}
                  className="rounded-lg border border-border bg-card p-4 transition-colors hover:bg-accent"
                >
                  <div className="mb-2 flex items-start justify-between">
                    <div>
                      <h4 className="font-semibold text-card-foreground">{tech.name}</h4>
                      <p className="mt-1 text-xs text-muted-foreground">{tech.currentTask}</p>
                    </div>
                    <Badge
                      className={
                        tech.status === "available"
                          ? "bg-success text-success-foreground"
                          : "bg-warning text-warning-foreground"
                      }
                    >
                      {tech.status}
                    </Badge>
                  </div>
                  <div className="mt-3 flex items-center gap-2 text-xs text-muted-foreground">
                    <MapPin className="h-3 w-3" />
                    <span>
                      Lat: {tech.location.lat.toFixed(4)}, Lng: {tech.location.lng.toFixed(4)}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Map Statistics */}
      <div className="grid gap-6 md:grid-cols-3">
        <Card>
          <CardContent className="p-6">
            <p className="text-sm font-medium text-muted-foreground">Technicians on Field</p>
            <h3 className="mt-2 text-3xl font-bold text-card-foreground">
              {technicians.filter(t => t.status === "busy").length}
            </h3>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <p className="text-sm font-medium text-muted-foreground">Available Now</p>
            <h3 className="mt-2 text-3xl font-bold text-card-foreground">
              {technicians.filter(t => t.status === "available").length}
            </h3>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <p className="text-sm font-medium text-muted-foreground">Total Tracked</p>
            <h3 className="mt-2 text-3xl font-bold text-card-foreground">{technicians.length}</h3>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
