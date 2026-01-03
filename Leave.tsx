import { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Calendar,
  CalendarDays,
  Clock,
  CheckCircle2,
  XCircle,
  AlertCircle,
  Plus,
  MessageSquare,
} from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { useAuth } from '@/contexts/AuthContext';
import { useToast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 }
};

// Employee leave requests
const myLeaveRequests = [
  { id: '1', type: 'Paid Leave', startDate: '2024-01-15', endDate: '2024-01-17', days: 3, status: 'pending', reason: 'Family vacation' },
  { id: '2', type: 'Sick Leave', startDate: '2024-01-10', endDate: '2024-01-10', days: 1, status: 'approved', reason: 'Not feeling well' },
  { id: '3', type: 'Paid Leave', startDate: '2023-12-24', endDate: '2023-12-26', days: 3, status: 'approved', reason: 'Christmas holidays' },
  { id: '4', type: 'Unpaid Leave', startDate: '2023-11-28', endDate: '2023-11-28', days: 1, status: 'rejected', reason: 'Personal work', rejectionComment: 'Critical project deadline' },
];

// Admin pending requests
const pendingRequests = [
  { 
    id: '1', 
    employee: 'Emily Rodriguez', 
    department: 'Design',
    type: 'Paid Leave', 
    startDate: '2024-01-15', 
    endDate: '2024-01-17', 
    days: 3, 
    reason: 'Family vacation to Hawaii'
  },
  { 
    id: '2', 
    employee: 'James Wilson', 
    department: 'Engineering',
    type: 'Sick Leave', 
    startDate: '2024-01-12', 
    endDate: '2024-01-12', 
    days: 1, 
    reason: 'Doctor appointment'
  },
  { 
    id: '3', 
    employee: 'Sarah Kim', 
    department: 'Marketing',
    type: 'Unpaid Leave', 
    startDate: '2024-01-20', 
    endDate: '2024-01-22', 
    days: 3, 
    reason: 'Personal emergency'
  },
];

export default function Leave() {
  const { user } = useAuth();
  const { toast } = useToast();
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [selectedRequest, setSelectedRequest] = useState<typeof pendingRequests[0] | null>(null);
  const [adminComment, setAdminComment] = useState('');
  const [formData, setFormData] = useState({
    type: '',
    startDate: '',
    endDate: '',
    reason: '',
  });

  const handleSubmitRequest = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Leave request submitted",
      description: "Your request has been sent for approval.",
    });
    setIsDialogOpen(false);
    setFormData({ type: '', startDate: '', endDate: '', reason: '' });
  };

  const handleApprove = (id: string) => {
    toast({
      title: "Request approved",
      description: "The leave request has been approved.",
    });
    setSelectedRequest(null);
    setAdminComment('');
  };

  const handleReject = (id: string) => {
    toast({
      title: "Request rejected",
      description: "The leave request has been rejected.",
      variant: "destructive",
    });
    setSelectedRequest(null);
    setAdminComment('');
  };

  const getStatusBadge = (status: string) => {
    const variants: Record<string, { className: string; icon: React.ElementType }> = {
      pending: { className: 'bg-warning/10 text-warning', icon: AlertCircle },
      approved: { className: 'bg-success/10 text-success', icon: CheckCircle2 },
      rejected: { className: 'bg-destructive/10 text-destructive', icon: XCircle },
    };
    const variant = variants[status] || variants.pending;
    const Icon = variant.icon;
    return (
      <Badge className={variant.className}>
        <Icon className="h-3 w-3 mr-1" />
        {status.charAt(0).toUpperCase() + status.slice(1)}
      </Badge>
    );
  };

  const leaveBalance = {
    paid: { total: 20, used: 8, remaining: 12 },
    sick: { total: 10, used: 2, remaining: 8 },
    unpaid: { total: 'Unlimited', used: 1, remaining: 'N/A' },
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="show"
      className="p-6 lg:p-8 space-y-6"
    >
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl lg:text-3xl font-bold text-foreground">Leave Management</h1>
          <p className="text-muted-foreground mt-1">
            {user?.role === 'admin' ? 'Review and manage leave requests' : 'Request and track your leaves'}
          </p>
        </div>
        {user?.role === 'employee' && (
          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
              <Button variant="hero" className="gap-2">
                <Plus className="h-4 w-4" />
                Request Leave
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-md">
              <DialogHeader>
                <DialogTitle>New Leave Request</DialogTitle>
                <DialogDescription>
                  Fill in the details for your leave request
                </DialogDescription>
              </DialogHeader>
              <form onSubmit={handleSubmitRequest} className="space-y-4 mt-4">
                <div className="space-y-2">
                  <Label>Leave Type</Label>
                  <Select 
                    value={formData.type} 
                    onValueChange={(value) => setFormData({ ...formData, type: value })}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select leave type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="paid">Paid Leave</SelectItem>
                      <SelectItem value="sick">Sick Leave</SelectItem>
                      <SelectItem value="unpaid">Unpaid Leave</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Start Date</Label>
                    <Input 
                      type="date" 
                      value={formData.startDate}
                      onChange={(e) => setFormData({ ...formData, startDate: e.target.value })}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>End Date</Label>
                    <Input 
                      type="date" 
                      value={formData.endDate}
                      onChange={(e) => setFormData({ ...formData, endDate: e.target.value })}
                      required
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label>Reason</Label>
                  <Textarea 
                    placeholder="Brief reason for leave..."
                    value={formData.reason}
                    onChange={(e) => setFormData({ ...formData, reason: e.target.value })}
                    rows={3}
                    required
                  />
                </div>
                <div className="flex gap-2 pt-4">
                  <Button type="button" variant="outline" onClick={() => setIsDialogOpen(false)} className="flex-1">
                    Cancel
                  </Button>
                  <Button type="submit" variant="hero" className="flex-1">
                    Submit Request
                  </Button>
                </div>
              </form>
            </DialogContent>
          </Dialog>
        )}
      </div>

      {/* Employee View */}
      {user?.role === 'employee' && (
        <>
          {/* Leave Balance */}
          <motion.div variants={itemVariants} className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {Object.entries(leaveBalance).map(([type, data]) => (
              <Card key={type} className="border-0 shadow-card">
                <CardContent className="p-6">
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground capitalize">{type} Leave</p>
                      <p className="text-2xl font-bold text-foreground mt-1">{data.remaining}</p>
                      <p className="text-xs text-muted-foreground mt-1">
                        {typeof data.total === 'number' ? `of ${data.total} days` : data.total}
                      </p>
                    </div>
                    <div className={cn(
                      "p-3 rounded-xl",
                      type === 'paid' && "bg-success/10",
                      type === 'sick' && "bg-warning/10",
                      type === 'unpaid' && "bg-muted",
                    )}>
                      <CalendarDays className={cn(
                        "h-5 w-5",
                        type === 'paid' && "text-success",
                        type === 'sick' && "text-warning",
                        type === 'unpaid' && "text-muted-foreground",
                      )} />
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </motion.div>

          {/* My Requests */}
          <motion.div variants={itemVariants}>
            <Card className="border-0 shadow-card">
              <CardHeader className="pb-4">
                <CardTitle className="text-lg flex items-center gap-2">
                  <Calendar className="h-5 w-5 text-primary" />
                  My Leave Requests
                </CardTitle>
                <CardDescription>Track the status of your requests</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {myLeaveRequests.map((request) => (
                    <div 
                      key={request.id} 
                      className={cn(
                        "p-4 rounded-xl border transition-all",
                        request.status === 'pending' && "bg-warning/5 border-warning/20",
                        request.status === 'approved' && "bg-success/5 border-success/20",
                        request.status === 'rejected' && "bg-destructive/5 border-destructive/20",
                      )}
                    >
                      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <p className="font-medium text-foreground">{request.type}</p>
                            {getStatusBadge(request.status)}
                          </div>
                          <p className="text-sm text-muted-foreground">
                            {request.startDate} - {request.endDate} ({request.days} day{request.days > 1 ? 's' : ''})
                          </p>
                          <p className="text-sm text-muted-foreground mt-1">{request.reason}</p>
                          {request.rejectionComment && (
                            <p className="text-sm text-destructive mt-2 flex items-center gap-1">
                              <MessageSquare className="h-3 w-3" />
                              {request.rejectionComment}
                            </p>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </>
      )}

      {/* Admin View */}
      {user?.role === 'admin' && (
        <motion.div variants={itemVariants}>
          <Card className="border-0 shadow-card">
            <CardHeader className="pb-4">
              <div className="flex items-center gap-2">
                <AlertCircle className="h-5 w-5 text-warning" />
                <CardTitle className="text-lg">Review Center</CardTitle>
              </div>
              <CardDescription>Pending leave requests awaiting your approval</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {pendingRequests.map((request) => (
                  <div 
                    key={request.id} 
                    className="p-5 bg-muted/30 rounded-xl border border-border"
                  >
                    <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4">
                      <div className="flex items-start gap-4">
                        <Avatar className="h-12 w-12">
                          <AvatarFallback className="bg-primary/10 text-primary font-medium">
                            {request.employee.split(' ').map(n => n[0]).join('')}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="font-semibold text-foreground">{request.employee}</p>
                          <p className="text-sm text-muted-foreground">{request.department}</p>
                          <div className="mt-2 space-y-1">
                            <p className="text-sm">
                              <span className="font-medium">{request.type}</span>
                              <span className="text-muted-foreground mx-2">•</span>
                              <span className="text-muted-foreground">{request.days} day{request.days > 1 ? 's' : ''}</span>
                            </p>
                            <p className="text-sm text-muted-foreground">
                              {request.startDate} to {request.endDate}
                            </p>
                            <p className="text-sm text-muted-foreground">{request.reason}</p>
                          </div>
                        </div>
                      </div>
                      <div className="flex flex-col gap-2 lg:items-end">
                        <div className="flex gap-2">
                          <Button 
                            variant="success" 
                            size="sm"
                            onClick={() => handleApprove(request.id)}
                          >
                            <CheckCircle2 className="h-4 w-4 mr-1" />
                            Approve
                          </Button>
                          <Dialog>
                            <DialogTrigger asChild>
                              <Button 
                                variant="outline" 
                                size="sm"
                                onClick={() => setSelectedRequest(request)}
                              >
                                <XCircle className="h-4 w-4 mr-1" />
                                Reject
                              </Button>
                            </DialogTrigger>
                            <DialogContent className="sm:max-w-md">
                              <DialogHeader>
                                <DialogTitle>Reject Leave Request</DialogTitle>
                                <DialogDescription>
                                  Add a comment explaining the rejection reason
                                </DialogDescription>
                              </DialogHeader>
                              <div className="space-y-4 mt-4">
                                <div className="space-y-2">
                                  <Label>Comment</Label>
                                  <Textarea 
                                    placeholder="Reason for rejection..."
                                    value={adminComment}
                                    onChange={(e) => setAdminComment(e.target.value)}
                                    rows={3}
                                  />
                                </div>
                                <div className="flex gap-2">
                                  <Button variant="outline" className="flex-1">
                                    Cancel
                                  </Button>
                                  <Button 
                                    variant="destructive" 
                                    className="flex-1"
                                    onClick={() => handleReject(request.id)}
                                  >
                                    Confirm Rejection
                                  </Button>
                                </div>
                              </div>
                            </DialogContent>
                          </Dialog>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
                {pendingRequests.length === 0 && (
                  <div className="text-center py-8 text-muted-foreground">
                    <CheckCircle2 className="h-12 w-12 mx-auto mb-3 text-success/50" />
                    <p>All caught up! No pending requests.</p>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      )}
    </motion.div>
  );
}
