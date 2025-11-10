import { Star } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";

interface Review {
  id: number;
  customerName: string;
  rating: number;
  comment: string;
  date: string;
}

export default function Reviews() {
  const reviews: Review[] = [
    { id: 1, customerName: "Emily Brown", rating: 5, comment: "Excellent service! The technician was very professional and fixed the issue quickly.", date: "2024-11-09" },
    { id: 2, customerName: "John Smith", rating: 4, comment: "Good work, but took a bit longer than expected.", date: "2024-11-08" },
    { id: 3, customerName: "Sarah Johnson", rating: 5, comment: "Outstanding! Will definitely use this service again.", date: "2024-11-07" },
    { id: 4, customerName: "Mike Wilson", rating: 3, comment: "Service was okay, but communication could be better.", date: "2024-11-06" },
    { id: 5, customerName: "David Lee", rating: 5, comment: "Very satisfied with the quick response and quality work.", date: "2024-11-05" },
  ];

  const renderStars = (rating: number) => {
    return (
      <div className="flex gap-1">
        {[1, 2, 3, 4, 5].map((star) => (
          <Star
            key={star}
            className={`h-4 w-4 ${
              star <= rating
                ? "fill-warning text-warning"
                : "fill-muted text-muted"
            }`}
          />
        ))}
      </div>
    );
  };

  const getRatingBadge = (rating: number) => {
    if (rating >= 4) {
      return <Badge className="bg-success text-success-foreground">Excellent</Badge>;
    } else if (rating >= 3) {
      return <Badge className="bg-warning text-warning-foreground">Good</Badge>;
    } else {
      return <Badge variant="secondary">Fair</Badge>;
    }
  };

  const averageRating = (reviews.reduce((sum, review) => sum + review.rating, 0) / reviews.length).toFixed(1);
  const totalReviews = reviews.length;
  const fiveStarCount = reviews.filter(r => r.rating === 5).length;
  const fourStarCount = reviews.filter(r => r.rating === 4).length;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Customer Reviews</h1>
        <p className="mt-2 text-muted-foreground">Monitor customer feedback and ratings</p>
      </div>

      {/* Review Statistics */}
      <div className="grid gap-6 md:grid-cols-4">
        <Card>
          <CardContent className="p-6">
            <p className="text-sm font-medium text-muted-foreground">Average Rating</p>
            <div className="mt-2 flex items-baseline gap-2">
              <h3 className="text-3xl font-bold text-card-foreground">{averageRating}</h3>
              <span className="text-muted-foreground">/ 5.0</span>
            </div>
            <div className="mt-2">{renderStars(Math.round(parseFloat(averageRating)))}</div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <p className="text-sm font-medium text-muted-foreground">Total Reviews</p>
            <h3 className="mt-2 text-3xl font-bold text-card-foreground">{totalReviews}</h3>
            <p className="mt-2 text-xs text-muted-foreground">All time</p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <p className="text-sm font-medium text-muted-foreground">5 Star Reviews</p>
            <h3 className="mt-2 text-3xl font-bold text-card-foreground">{fiveStarCount}</h3>
            <p className="mt-2 text-xs text-muted-foreground">{((fiveStarCount / totalReviews) * 100).toFixed(0)}% of total</p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <p className="text-sm font-medium text-muted-foreground">4 Star Reviews</p>
            <h3 className="mt-2 text-3xl font-bold text-card-foreground">{fourStarCount}</h3>
            <p className="mt-2 text-xs text-muted-foreground">{((fourStarCount / totalReviews) * 100).toFixed(0)}% of total</p>
          </CardContent>
        </Card>
      </div>

      {/* Reviews Table */}
      <Card>
        <CardHeader>
          <CardTitle>All Reviews</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Customer Name</TableHead>
                <TableHead>Rating</TableHead>
                <TableHead>Quality</TableHead>
                <TableHead className="max-w-md">Comment</TableHead>
                <TableHead>Date</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {reviews.map((review) => (
                <TableRow key={review.id}>
                  <TableCell className="font-medium">{review.customerName}</TableCell>
                  <TableCell>{renderStars(review.rating)}</TableCell>
                  <TableCell>{getRatingBadge(review.rating)}</TableCell>
                  <TableCell className="max-w-md">
                    <p className="line-clamp-2 text-sm text-muted-foreground">{review.comment}</p>
                  </TableCell>
                  <TableCell>{new Date(review.date).toLocaleDateString()}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
