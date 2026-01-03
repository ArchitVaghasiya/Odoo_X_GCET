import { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Clock, 
  Calendar, 
  CheckCircle2, 
  Search,
  Download,
  Filter,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { useAuth } from '@/contexts/AuthContext';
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

// Mock attendance data
const generateAttendanceData = () => {
  const today = new Date();
  const data = [];
  for (let i = 0; i < 7; i++) {
    const date = new Date(today);
    date.setDate(date.getDate() - i);
    const isWeekend = date.getDay() === 0 || date.getDay() === 6;
    data.push({
      date: date.toISOString().split('T')[0],
      dayName: date.toLocaleDateString('en-US', { weekday: 'short' }),
      checkIn: isWeekend ? null : `09:0${Math.floor(Math.random() * 9)}`,
      checkOut: isWeekend ? null : `17:${30 + Math.floor(Math.random() * 30)}`,
      hours: isWeekend ? null : `${7 + Math.floor(Math.random() * 2)}h ${Math.floor(Math.random() * 60)}m`,
      status: isWeekend ? 'weekend' : i === 0 ? 'working' : 'completed',
    });
  }
  return data;
};

const allEmployeesAttendance = [
  { id: '1', name: 'Emily Rodriguez', department: 'Design', checkIn: '09:02', checkOut: '17:45', status: 'present' },
  { id: '2', name: 'James Wilson', department: 'Engineering', checkIn: '08:55', checkOut: '18:00', status: 'present' },
  { id: '3', name: 'Sarah Kim', department: 'Marketing', checkIn: null, checkOut: null, status: 'absent' },
  { id: '4', name: 'Michael Chen', department: 'Engineering', checkIn: '09:15', checkOut: null, status: 'working' },
  { id: '5', name: 'Lisa Park', department: 'HR', checkIn: '08:45', checkOut: '17:30', status: 'present' },
  { id: '6', name: 'David Brown', department: 'Sales', checkIn: '09:30', checkOut: null, status: 'late' },
  { id: '7', name: 'Anna Martinez', department: 'Design', checkIn: '09:00', checkOut: '17:35', status: 'present' },
  { id: '8', name: 'Tom Johnson', department: 'Engineering', checkIn: null, checkOut: null, status: 'leave' },
];

export default function Attendance() {
  const { user } = useAuth();
  const [isCheckedIn, setIsCheckedIn] = useState(false);
  const [checkInTime, setCheckInTime] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const attendanceData = generateAttendanceData();

  const handleCheckIn = () => {
    if (!isCheckedIn) {
      setCheckInTime(new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }));
      setIsCheckedIn(true);
    } else {
      setIsCheckedIn(false);
      setCheckInTime(null);
    }
  };

  const filteredEmployees = allEmployeesAttendance.filter(emp =>
    emp.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    emp.department.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const getStatusBadge = (status: string) => {
    const variants: Record<string, { className: string; label: string }> = {
      present: { className: 'bg-success/10 text-success', label: 'Present' },
      absent: { className: 'bg-destructive/10 text-destructive', label: 'Absent' },
      working: { className: 'bg-accent/10 text-accent', label: 'Working' },
      late: { className: 'bg-warning/10 text-warning', label: 'Late' },
      leave: { className: 'bg-muted text-muted-foreground', label: 'On Leave' },
    };
    const variant = variants[status] || variants.absent;
    return <Badge className={variant.className}>{variant.label}</Badge>;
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
          <h1 className="text-2xl lg:text-3xl font-bold text-foreground">Attendance</h1>
          <p className="text-muted-foreground mt-1">
            {user?.role === 'admin' ? 'Monitor and manage employee attendance' : 'Track your work hours'}
          </p>
        </div>
        {user?.role === 'admin' && (
          <Button variant="outline" className="gap-2">
            <Download className="h-4 w-4" />
            Export Report
          </Button>
        )}
      </div>

      {/* Employee View: Check-in Section */}
      {user?.role === 'employee' && (
        <>
          <motion.div variants={itemVariants}>
            <Card className="border-0 shadow-card overflow-hidden">
              <div className="gradient-primary p-6 lg:p-8">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div className="text-primary-foreground">
                    <h2 className="text-xl font-semibold mb-1">Today's Attendance</h2>
                    <p className="text-primary-foreground/80">
                      {new Date().toLocaleDateString('en-US', { 
                        weekday: 'long', 
                        month: 'long', 
                        day: 'numeric' 
                      })}
                    </p>
                    {isCheckedIn && checkInTime && (
                      <p className="mt-2 text-sm text-primary-foreground/70">
                        Checked in at {checkInTime}
                      </p>
                    )}
                  </div>
                  <Button
                    onClick={handleCheckIn}
                    variant={isCheckedIn ? "secondary" : "hero"}
                    size="xl"
                    className={cn(
                      "min-w-[180px]",
                      isCheckedIn && "bg-card/20 hover:bg-card/30 text-primary-foreground border border-primary-foreground/20"
                    )}
                  >
                    <Clock className="h-5 w-5 mr-2" />
                    {isCheckedIn ? 'Check Out' : 'Check In'}
                  </Button>
                </div>
              </div>
            </Card>
          </motion.div>

          {/* Weekly Log */}
          <motion.div variants={itemVariants}>
            <Card className="border-0 shadow-card">
              <CardHeader className="pb-4">
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="text-lg flex items-center gap-2">
                      <Calendar className="h-5 w-5 text-primary" />
                      Weekly Log
                    </CardTitle>
                    <CardDescription>Your attendance this week</CardDescription>
                  </div>
                  <div className="flex items-center gap-2">
                    <Button variant="ghost" size="icon">
                      <ChevronLeft className="h-4 w-4" />
                    </Button>
                    <span className="text-sm text-muted-foreground">This Week</span>
                    <Button variant="ghost" size="icon">
                      <ChevronRight className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-7 gap-2">
                  {attendanceData.reverse().map((day, i) => (
                    <div 
                      key={day.date}
                      className={cn(
                        "p-3 rounded-xl text-center transition-all",
                        day.status === 'weekend' && "bg-muted/30",
                        day.status === 'working' && "bg-primary/10 border-2 border-primary",
                        day.status === 'completed' && "bg-success/5 border border-success/20",
                      )}
                    >
                      <p className="text-xs font-medium text-muted-foreground mb-1">{day.dayName}</p>
                      <p className="text-sm font-semibold text-foreground">
                        {new Date(day.date).getDate()}
                      </p>
                      {day.hours && (
                        <p className="text-xs text-muted-foreground mt-1">{day.hours}</p>
                      )}
                      {day.status === 'working' && (
                        <div className="mt-1">
                          <span className="inline-block w-2 h-2 rounded-full bg-success animate-pulse" />
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </>
      )}

      {/* Admin View: All Employees Table */}
      {user?.role === 'admin' && (
        <motion.div variants={itemVariants}>
          <Card className="border-0 shadow-card">
            <CardHeader className="pb-4">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                  <CardTitle className="text-lg">All Employees</CardTitle>
                  <CardDescription>Today's attendance records</CardDescription>
                </div>
                <div className="flex items-center gap-2">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      placeholder="Search employees..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="pl-9 w-64"
                    />
                  </div>
                  <Button variant="outline" size="icon">
                    <Filter className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Employee</TableHead>
                    <TableHead>Department</TableHead>
                    <TableHead>Check In</TableHead>
                    <TableHead>Check Out</TableHead>
                    <TableHead>Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredEmployees.map((emp) => (
                    <TableRow key={emp.id}>
                      <TableCell className="font-medium">{emp.name}</TableCell>
                      <TableCell>{emp.department}</TableCell>
                      <TableCell>{emp.checkIn || '-'}</TableCell>
                      <TableCell>{emp.checkOut || '-'}</TableCell>
                      <TableCell>{getStatusBadge(emp.status)}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </motion.div>
      )}
    </motion.div>
  );
}
