import { motion } from 'framer-motion';
import { 
  DollarSign,
  Download,
  Calendar,
  TrendingUp,
  CreditCard,
  FileText,
  ChevronDown,
} from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from '@/components/ui/collapsible';
import { useAuth } from '@/contexts/AuthContext';
import { cn } from '@/lib/utils';
import { useState } from 'react';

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

const salaryBreakdown = {
  basic: 3500,
  housing: 800,
  transport: 200,
  medical: 150,
  bonus: 200,
  grossSalary: 4850,
  tax: 485,
  insurance: 150,
  deductions: 635,
  netSalary: 4215,
};

const payrollHistory = [
  { month: 'January 2024', gross: 4850, deductions: 635, net: 4215, status: 'pending' },
  { month: 'December 2023', gross: 4850, deductions: 635, net: 4215, status: 'paid' },
  { month: 'November 2023', gross: 4850, deductions: 635, net: 4215, status: 'paid' },
  { month: 'October 2023', gross: 4850, deductions: 635, net: 4215, status: 'paid' },
  { month: 'September 2023', gross: 4650, deductions: 605, net: 4045, status: 'paid' },
  { month: 'August 2023', gross: 4650, deductions: 605, net: 4045, status: 'paid' },
];

// Admin view data
const allEmployeesPayroll = [
  { id: '1', name: 'Emily Rodriguez', department: 'Design', position: 'Senior Designer', salary: 5200, status: 'active' },
  { id: '2', name: 'James Wilson', department: 'Engineering', position: 'Lead Developer', salary: 6500, status: 'active' },
  { id: '3', name: 'Sarah Kim', department: 'Marketing', position: 'Marketing Manager', salary: 5800, status: 'active' },
  { id: '4', name: 'Michael Chen', department: 'Engineering', position: 'Software Developer', salary: 4850, status: 'active' },
  { id: '5', name: 'Lisa Park', department: 'HR', position: 'HR Specialist', salary: 4200, status: 'active' },
  { id: '6', name: 'David Brown', department: 'Sales', position: 'Sales Rep', salary: 4000, status: 'active' },
];

export default function Payroll() {
  const { user } = useAuth();
  const [isBreakdownOpen, setIsBreakdownOpen] = useState(true);

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="show"
      className="p-6 lg:p-8 space-y-6"
    >
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl lg:text-3xl font-bold text-foreground">Payroll</h1>
          <p className="text-muted-foreground mt-1">
            {user?.role === 'admin' ? 'Manage employee compensation' : 'View your salary details'}
          </p>
        </div>
        <Button variant="outline" className="gap-2">
          <Download className="h-4 w-4" />
          Download Payslip
        </Button>
      </div>

      {/* Employee View */}
      {user?.role === 'employee' && (
        <>
          {/* Salary Overview Cards */}
          <motion.div variants={itemVariants} className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Card className="border-0 shadow-card">
              <CardContent className="p-6">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Gross Salary</p>
                    <p className="text-2xl font-bold text-foreground mt-1">
                      ${salaryBreakdown.grossSalary.toLocaleString()}
                    </p>
                    <p className="text-xs text-muted-foreground mt-1">Monthly</p>
                  </div>
                  <div className="p-3 rounded-xl bg-primary/10">
                    <DollarSign className="h-5 w-5 text-primary" />
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card className="border-0 shadow-card">
              <CardContent className="p-6">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Deductions</p>
                    <p className="text-2xl font-bold text-foreground mt-1">
                      ${salaryBreakdown.deductions.toLocaleString()}
                    </p>
                    <p className="text-xs text-muted-foreground mt-1">Tax & Insurance</p>
                  </div>
                  <div className="p-3 rounded-xl bg-destructive/10">
                    <CreditCard className="h-5 w-5 text-destructive" />
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card className="border-0 shadow-card gradient-primary">
              <CardContent className="p-6">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-sm text-primary-foreground/80">Net Salary</p>
                    <p className="text-2xl font-bold text-primary-foreground mt-1">
                      ${salaryBreakdown.netSalary.toLocaleString()}
                    </p>
                    <p className="text-xs text-primary-foreground/70 mt-1">Take home</p>
                  </div>
                  <div className="p-3 rounded-xl bg-primary-foreground/10">
                    <TrendingUp className="h-5 w-5 text-primary-foreground" />
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Salary Breakdown */}
          <motion.div variants={itemVariants}>
            <Card className="border-0 shadow-card">
              <Collapsible open={isBreakdownOpen} onOpenChange={setIsBreakdownOpen}>
                <CollapsibleTrigger asChild>
                  <CardHeader className="cursor-pointer hover:bg-muted/30 transition-colors rounded-t-xl">
                    <div className="flex items-center justify-between">
                      <div>
                        <CardTitle className="text-lg flex items-center gap-2">
                          <FileText className="h-5 w-5 text-primary" />
                          Salary Breakdown
                        </CardTitle>
                        <CardDescription>Detailed view of your compensation</CardDescription>
                      </div>
                      <ChevronDown className={cn(
                        "h-5 w-5 text-muted-foreground transition-transform",
                        isBreakdownOpen && "rotate-180"
                      )} />
                    </div>
                  </CardHeader>
                </CollapsibleTrigger>
                <CollapsibleContent>
                  <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                      {/* Earnings */}
                      <div>
                        <h4 className="text-sm font-semibold text-foreground mb-4">Earnings</h4>
                        <div className="space-y-3">
                          {[
                            { label: 'Basic Salary', value: salaryBreakdown.basic },
                            { label: 'Housing Allowance', value: salaryBreakdown.housing },
                            { label: 'Transport Allowance', value: salaryBreakdown.transport },
                            { label: 'Medical Allowance', value: salaryBreakdown.medical },
                            { label: 'Performance Bonus', value: salaryBreakdown.bonus },
                          ].map((item) => (
                            <div key={item.label} className="flex justify-between items-center py-2 border-b border-border/50">
                              <span className="text-sm text-muted-foreground">{item.label}</span>
                              <span className="text-sm font-medium text-foreground">${item.value.toLocaleString()}</span>
                            </div>
                          ))}
                          <div className="flex justify-between items-center py-2 bg-success/5 rounded-lg px-3 -mx-3">
                            <span className="text-sm font-semibold text-success">Gross Total</span>
                            <span className="text-sm font-bold text-success">${salaryBreakdown.grossSalary.toLocaleString()}</span>
                          </div>
                        </div>
                      </div>

                      {/* Deductions */}
                      <div>
                        <h4 className="text-sm font-semibold text-foreground mb-4">Deductions</h4>
                        <div className="space-y-3">
                          {[
                            { label: 'Income Tax', value: salaryBreakdown.tax },
                            { label: 'Health Insurance', value: salaryBreakdown.insurance },
                          ].map((item) => (
                            <div key={item.label} className="flex justify-between items-center py-2 border-b border-border/50">
                              <span className="text-sm text-muted-foreground">{item.label}</span>
                              <span className="text-sm font-medium text-destructive">-${item.value.toLocaleString()}</span>
                            </div>
                          ))}
                          <div className="flex justify-between items-center py-2 bg-destructive/5 rounded-lg px-3 -mx-3">
                            <span className="text-sm font-semibold text-destructive">Total Deductions</span>
                            <span className="text-sm font-bold text-destructive">-${salaryBreakdown.deductions.toLocaleString()}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </CollapsibleContent>
              </Collapsible>
            </Card>
          </motion.div>

          {/* Payment History */}
          <motion.div variants={itemVariants}>
            <Card className="border-0 shadow-card">
              <CardHeader>
                <div className="flex items-center gap-2">
                  <Calendar className="h-5 w-5 text-primary" />
                  <CardTitle className="text-lg">Payment History</CardTitle>
                </div>
                <CardDescription>Your recent payroll records</CardDescription>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Month</TableHead>
                      <TableHead className="text-right">Gross</TableHead>
                      <TableHead className="text-right">Deductions</TableHead>
                      <TableHead className="text-right">Net</TableHead>
                      <TableHead>Status</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {payrollHistory.map((record, i) => (
                      <TableRow key={i}>
                        <TableCell className="font-medium">{record.month}</TableCell>
                        <TableCell className="text-right">${record.gross.toLocaleString()}</TableCell>
                        <TableCell className="text-right text-destructive">-${record.deductions.toLocaleString()}</TableCell>
                        <TableCell className="text-right font-semibold">${record.net.toLocaleString()}</TableCell>
                        <TableCell>
                          <Badge className={cn(
                            record.status === 'paid' ? 'bg-success/10 text-success' : 'bg-warning/10 text-warning'
                          )}>
                            {record.status === 'paid' ? 'Paid' : 'Pending'}
                          </Badge>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </motion.div>
        </>
      )}

      {/* Admin View */}
      {user?.role === 'admin' && (
        <motion.div variants={itemVariants}>
          <Card className="border-0 shadow-card">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-lg">Employee Salaries</CardTitle>
                  <CardDescription>Manage compensation for all employees</CardDescription>
                </div>
                <Button variant="hero" className="gap-2">
                  Process Payroll
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Employee</TableHead>
                    <TableHead>Department</TableHead>
                    <TableHead>Position</TableHead>
                    <TableHead className="text-right">Monthly Salary</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {allEmployeesPayroll.map((emp) => (
                    <TableRow key={emp.id}>
                      <TableCell className="font-medium">{emp.name}</TableCell>
                      <TableCell>{emp.department}</TableCell>
                      <TableCell>{emp.position}</TableCell>
                      <TableCell className="text-right font-semibold">${emp.salary.toLocaleString()}</TableCell>
                      <TableCell>
                        <Badge className="bg-success/10 text-success">Active</Badge>
                      </TableCell>
                      <TableCell className="text-right">
                        <Button variant="ghost" size="sm">Edit</Button>
                      </TableCell>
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
