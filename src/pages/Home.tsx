import { Link } from 'react-router-dom';
import { Search, Briefcase, Users, Building2, TrendingUp, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import JobCard from '@/components/JobCard';
import { mockJobs } from '@/data/mockData';

const Home = () => {
  const featuredJobs = mockJobs.filter(job => job.featured);
  
  const stats = [
    { icon: Briefcase, label: 'Active Jobs', value: '1,200+' },
    { icon: Users, label: 'Job Seekers', value: '15,000+' },
    { icon: Building2, label: 'Companies', value: '500+' },
    { icon: TrendingUp, label: 'Success Rate', value: '95%' },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-hero text-white py-20 md:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-black/10"></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center space-y-8 animate-fade-in">
            <h1 className="text-4xl md:text-6xl font-bold leading-tight">
              Connecting Opportunities,<br />
              <span className="text-accent">Empowering Careers</span> in Nepal
            </h1>
            <p className="text-xl md:text-2xl text-white/90 max-w-2xl mx-auto">
              Find your dream job or hire top talent. Equal opportunities for everyone.
            </p>
            
            {/* Search Bar */}
            <div className="bg-white rounded-lg p-2 shadow-lg max-w-2xl mx-auto flex flex-col md:flex-row gap-2">
              <div className="flex-1 flex items-center px-3 bg-muted/50 rounded">
                <Search className="h-5 w-5 text-muted-foreground mr-2" />
                <Input
                  type="text"
                  placeholder="Job title or keyword"
                  className="border-0 bg-transparent focus-visible:ring-0 focus-visible:ring-offset-0"
                />
              </div>
              <Link to="/jobs">
                <Button className="w-full md:w-auto bg-gradient-hero text-white hover:opacity-90 px-8">
                  Search Jobs
                </Button>
              </Link>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
              <Link to="/jobs">
                <Button size="lg" variant="outline" className="bg-white text-primary hover:bg-white/90">
                  Browse All Jobs
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
              <Link to="/login">
                <Button size="lg" className="bg-secondary text-white hover:bg-secondary/90">
                  Post a Job
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-muted">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div
                key={index}
                className="text-center space-y-3 animate-fade-in"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="bg-gradient-hero p-4 rounded-full w-16 h-16 flex items-center justify-center mx-auto">
                  <stat.icon className="h-8 w-8 text-white" />
                </div>
                <div>
                  <p className="text-3xl font-bold text-foreground">{stat.value}</p>
                  <p className="text-muted-foreground">{stat.label}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Jobs Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12 animate-fade-in">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Featured Job Opportunities
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Discover hand-picked opportunities from top companies across Nepal
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {featuredJobs.map((job, index) => (
              <div
                key={job.id}
                className="animate-fade-in"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <JobCard job={job} />
              </div>
            ))}
          </div>

          <div className="text-center">
            <Link to="/jobs">
              <Button size="lg" className="bg-gradient-hero text-white hover:opacity-90">
                View All Jobs
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-hero text-white">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-3xl mx-auto space-y-6 animate-fade-in">
            <h2 className="text-3xl md:text-4xl font-bold">
              Ready to Take the Next Step?
            </h2>
            <p className="text-xl text-white/90">
              Whether you're looking for talent or opportunities, we're here to help you succeed.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
              <Link to="/login">
                <Button size="lg" variant="outline" className="bg-white text-primary hover:bg-white/90">
                  For Employers
                </Button>
              </Link>
              <Link to="/jobs">
                <Button size="lg" className="bg-secondary text-white hover:bg-secondary/90">
                  For Job Seekers
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
