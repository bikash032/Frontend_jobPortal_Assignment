import { useState, useEffect } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { Plus, Edit, Trash2, Eye, Users, Briefcase, TrendingUp } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { useAuth } from '@/contexts/AuthContext';
import { Job, Application } from '@/types';
import { mockJobs, mockApplications } from '@/data/mockData';
import { toast } from 'sonner';

const Dashboard = () => {
  const { user, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const [jobs, setJobs] = useState<Job[]>([]);
  const [applications, setApplications] = useState<Application[]>([]);
  const [isAddJobOpen, setIsAddJobOpen] = useState(false);

  useEffect(() => {
    if (!isAuthenticated || user?.role !== 'company') {
      navigate('/login');
      return;
    }
    
    setJobs(mockJobs.slice(0, 3));
    setApplications(mockApplications);
  }, [isAuthenticated, user, navigate]);

  const handleAddJob = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success('Job posted successfully!');
    setIsAddJobOpen(false);
  };

  const handleDeleteJob = (jobId: string) => {
    setJobs(jobs.filter(job => job.id !== jobId));
    toast.success('Job deleted successfully');
  };

  const stats = [
    { label: 'Active Jobs', value: jobs.length, icon: Briefcase, color: 'text-primary' },
    { label: 'Total Applications', value: applications.length, icon: Users, color: 'text-secondary' },
    { label: 'Views This Month', value: '1,234', icon: Eye, color: 'text-accent-foreground' },
    { label: 'Hire Rate', value: '85%', icon: TrendingUp, color: 'text-primary' },
  ];

  if (!user) return null;

  return (
    <div className="min-h-screen bg-muted/30 py-12">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="mb-8 animate-fade-in">
          <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-2">
            Company Dashboard
          </h1>
          <p className="text-muted-foreground">
            Welcome back, {user.company || user.name}
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => (
            <Card
              key={index}
              className="shadow-md animate-fade-in"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">{stat.label}</p>
                    <p className="text-3xl font-bold text-foreground">{stat.value}</p>
                  </div>
                  <div className={`p-3 rounded-full bg-accent ${stat.color}`}>
                    <stat.icon className="h-6 w-6" />
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Job Management */}
        <Card className="mb-8 shadow-lg animate-fade-in" style={{ animationDelay: '400ms' }}>
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle>Your Job Posts</CardTitle>
              <CardDescription>Manage and track your job listings</CardDescription>
            </div>
            <Dialog open={isAddJobOpen} onOpenChange={setIsAddJobOpen}>
              <DialogTrigger asChild>
                <Button className="bg-gradient-hero text-white hover:opacity-90">
                  <Plus className="h-4 w-4 mr-2" />
                  Post New Job
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
                <DialogHeader>
                  <DialogTitle>Post a New Job</DialogTitle>
                </DialogHeader>
                <form onSubmit={handleAddJob} className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="jobTittle">Job Title</Label>
                      <Input id="jobTitle" placeholder="e.g. Senior Software Engineer" required />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="jobLocation">Location</Label>
                      <Input id="jobLocation" placeholder="e.g. Kathmandu" required />
                    </div>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="jobType">Job Type</Label>
                      <Select required>
                        <SelectTrigger>
                          <SelectValue placeholder="Select type" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="full-time">Full-time</SelectItem>
                          <SelectItem value="part-time">Part-time</SelectItem>
                          <SelectItem value="contract">Contract</SelectItem>
                          <SelectItem value="internship">Internship</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="jobSalary">Salary Range</Label>
                      <Input id="jobSalary" placeholder="e.g. NPR 50,000 - 80,000" required />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="jobRequirements">Job Requirements</Label>
                    <Textarea
                      id="jobRequirements"
                      placeholder="Describe the role and Requirements..."
                      rows={4}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="jobResponsibilities">Responsibilities</Label>
                    <Textarea
                      id="jobResponsibilities"
                      placeholder="List the requirements (one per line)..."
                      rows={4}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="jobBenefits">Benefits</Label>
                    <Textarea
                      id="jobBenefits"
                      placeholder="List the Benefits (one per line)..."
                      rows={4}
                      required
                    />
                  </div>
                  <Button type="submit" className="w-full bg-gradient-hero text-white hover:opacity-90">
                    Post Job
                  </Button>
                </form>
              </DialogContent>
            </Dialog>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {jobs.map((job) => (
                <div
                  key={job.id}
                  className="flex flex-col md:flex-row md:items-center justify-between p-4 border border-border rounded-lg hover:shadow-md transition-shadow"
                >
                  <div className="flex-1 mb-4 md:mb-0">
                    <h3 className="font-semibold text-foreground mb-1">{job.title}</h3>
                    <div className="flex flex-wrap gap-2 text-sm text-muted-foreground">
                      <span>{job.location}</span>
                      <span>•</span>
                      <span>{job.type}</span>
                      <span>•</span>
                      <span>Posted {new Date(job.postedDate).toLocaleDateString()}</span>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <NavLink to={`/jobs/edit/${job.id}`}>
                    <Button variant="outline" size="sm">
                    <Edit className="h-4 w-4 mr-1" />
                      Edit
                    </Button>
                    </NavLink>
                      
                    <Button
                      variant="outline"
                      size="sm"
                      className="text-destructive"
                      onClick={() => handleDeleteJob(job.id)}
                    >
                      <Trash2 className="h-4 w-4 mr-1" />
                      Delete
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Applications */}
        <Card className="shadow-lg animate-fade-in" style={{ animationDelay: '500ms' }}>
          <CardHeader>
            <CardTitle>Recent Applications</CardTitle>
            <CardDescription>Review and manage applicants</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Applicant</TableHead>
                    <TableHead>Job Title</TableHead>
                    <TableHead>Applied Date</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {applications.map((app) => (
                    <TableRow key={app.id}>
                      <TableCell>
                        <div>
                          <p className="font-medium">{app.applicantName}</p>
                          <p className="text-sm text-muted-foreground">{app.applicantEmail}</p>
                        </div>
                      </TableCell>
                      <TableCell>{app.jobTitle}</TableCell>
                      <TableCell>{new Date(app.appliedDate).toLocaleDateString()}</TableCell>
                      <TableCell>
                        <Badge
                          variant={
                            app.status === 'accepted'
                              ? 'default'
                              : app.status === 'rejected'
                              ? 'destructive'
                              : 'secondary'
                          }
                        >
                          {app.status}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <Button variant="outline" size="sm">
                          <Eye className="h-4 w-4 mr-1" />
                          View
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Dashboard;
