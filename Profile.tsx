import { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  User,
  Mail,
  Phone,
  MapPin,
  Calendar,
  Building2,
  Briefcase,
  Edit2,
  Save,
  X,
} from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { useAuth } from '@/contexts/AuthContext';
import { useToast } from '@/hooks/use-toast';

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

export default function Profile() {
  const { user } = useAuth();
  const { toast } = useToast();
  const [isEditing, setIsEditing] = useState(false);
  
  const [profileData, setProfileData] = useState({
    name: user?.name || 'Michael Chen',
    email: user?.email || 'michael.chen@company.com',
    phone: '+1 (555) 123-4567',
    address: '123 Main Street, San Francisco, CA 94102',
    department: user?.department || 'Engineering',
    position: user?.position || 'Software Developer',
    joinDate: user?.joinDate || '2023-03-20',
    employeeId: 'EMP-2023-0042',
    manager: 'Sarah Johnson',
    emergencyContact: '+1 (555) 987-6543',
  });

  const handleSave = () => {
    toast({
      title: "Profile updated",
      description: "Your changes have been saved successfully.",
    });
    setIsEditing(false);
  };

  const infoItems = [
    { icon: Mail, label: 'Email', value: profileData.email, editable: false },
    { icon: Phone, label: 'Phone', value: profileData.phone, editable: true, key: 'phone' },
    { icon: MapPin, label: 'Address', value: profileData.address, editable: true, key: 'address' },
    { icon: Building2, label: 'Department', value: profileData.department, editable: false },
    { icon: Briefcase, label: 'Position', value: profileData.position, editable: false },
    { icon: Calendar, label: 'Join Date', value: new Date(profileData.joinDate).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }), editable: false },
    { icon: User, label: 'Employee ID', value: profileData.employeeId, editable: false },
    { icon: User, label: 'Manager', value: profileData.manager, editable: false },
    { icon: Phone, label: 'Emergency Contact', value: profileData.emergencyContact, editable: true, key: 'emergencyContact' },
  ];

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="show"
      className="p-6 lg:p-8 space-y-6"
    >
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl lg:text-3xl font-bold text-foreground">My Profile</h1>
          <p className="text-muted-foreground mt-1">View and manage your personal information</p>
        </div>
        {user?.role === 'employee' && (
          <Button 
            variant={isEditing ? "outline" : "hero"} 
            onClick={() => isEditing ? setIsEditing(false) : setIsEditing(true)}
            className="gap-2"
          >
            {isEditing ? (
              <>
                <X className="h-4 w-4" />
                Cancel
              </>
            ) : (
              <>
                <Edit2 className="h-4 w-4" />
                Edit Profile
              </>
            )}
          </Button>
        )}
      </div>

      {/* Profile Header */}
      <motion.div variants={itemVariants}>
        <Card className="border-0 shadow-card overflow-hidden">
          <div className="gradient-hero h-32" />
          <CardContent className="relative pt-0 pb-6">
            <div className="flex flex-col md:flex-row md:items-end gap-4 -mt-16 md:-mt-12">
              <Avatar className="h-24 w-24 md:h-28 md:w-28 border-4 border-card shadow-lg">
                <AvatarFallback className="bg-primary text-primary-foreground text-2xl font-bold">
                  {profileData.name.split(' ').map(n => n[0]).join('')}
                </AvatarFallback>
              </Avatar>
              <div className="flex-1">
                <h2 className="text-2xl font-bold text-foreground">{profileData.name}</h2>
                <p className="text-muted-foreground">{profileData.position} • {profileData.department}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Profile Information */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <motion.div variants={itemVariants}>
          <Card className="border-0 shadow-card h-full">
            <CardHeader>
              <CardTitle className="text-lg">Personal Information</CardTitle>
              <CardDescription>Your contact and personal details</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {infoItems.slice(0, 5).map((item) => (
                <div key={item.label} className="flex items-start gap-4">
                  <div className="p-2 rounded-lg bg-muted">
                    <item.icon className="h-5 w-5 text-muted-foreground" />
                  </div>
                  <div className="flex-1">
                    <Label className="text-xs text-muted-foreground">{item.label}</Label>
                    {isEditing && item.editable ? (
                      <Input 
                        value={profileData[item.key as keyof typeof profileData] || ''}
                        onChange={(e) => setProfileData({ ...profileData, [item.key!]: e.target.value })}
                        className="mt-1"
                      />
                    ) : (
                      <p className="text-sm font-medium text-foreground">{item.value}</p>
                    )}
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </motion.div>

        <motion.div variants={itemVariants}>
          <Card className="border-0 shadow-card h-full">
            <CardHeader>
              <CardTitle className="text-lg">Work Information</CardTitle>
              <CardDescription>Your employment details</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {infoItems.slice(5).map((item) => (
                <div key={item.label} className="flex items-start gap-4">
                  <div className="p-2 rounded-lg bg-muted">
                    <item.icon className="h-5 w-5 text-muted-foreground" />
                  </div>
                  <div className="flex-1">
                    <Label className="text-xs text-muted-foreground">{item.label}</Label>
                    {isEditing && item.editable ? (
                      <Input 
                        value={profileData[item.key as keyof typeof profileData] || ''}
                        onChange={(e) => setProfileData({ ...profileData, [item.key!]: e.target.value })}
                        className="mt-1"
                      />
                    ) : (
                      <p className="text-sm font-medium text-foreground">{item.value}</p>
                    )}
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Save Button */}
      {isEditing && (
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex justify-end"
        >
          <Button variant="hero" onClick={handleSave} className="gap-2">
            <Save className="h-4 w-4" />
            Save Changes
          </Button>
        </motion.div>
      )}
    </motion.div>
  );
}
