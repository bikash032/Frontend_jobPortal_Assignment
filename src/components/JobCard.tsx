import { Link } from 'react-router-dom';
import { MapPin, Briefcase, Clock, DollarSign, Star } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Job } from '@/types';

interface JobCardProps {
  job: Job;
}

const JobCard = ({ job }: JobCardProps) => {
  return (
    <Card className="hover:shadow-lg transition-all duration-300 hover:-translate-y-1 relative overflow-hidden group">
      {job.featured && (
        <div className="absolute top-4 right-4">
          <Badge className="bg-gradient-hero text-white border-0 flex items-center space-x-1">
            <Star className="h-3 w-3" />
            <span>Featured</span>
          </Badge>
        </div>
      )}
      
      <CardContent className="p-6">
        <div className="space-y-4">
          {/* Company and Title */}
          <div>
            <h3 className="text-xl font-semibold text-foreground mb-1 group-hover:text-primary transition-colors">
              {job.title}
            </h3>
            <p className="text-muted-foreground font-medium">{job.company}</p>
          </div>

          {/* Job Details */}
          <div className="flex flex-wrap gap-3">
            <div className="flex items-center text-sm text-muted-foreground">
              <MapPin className="h-4 w-4 mr-1 text-primary" />
              {job.location}
            </div>
            <div className="flex items-center text-sm text-muted-foreground">
              <Briefcase className="h-4 w-4 mr-1 text-primary" />
              {job.type}
            </div>
            <div className="flex items-center text-sm text-muted-foreground">
              <DollarSign className="h-4 w-4 mr-1 text-primary" />
              {job.salary}
            </div>
          </div>

          {/* Category Badge */}
          <div className="flex items-center space-x-2">
            <Badge variant="secondary">{job.category}</Badge>
            <div className="flex items-center text-xs text-muted-foreground">
              <Clock className="h-3 w-3 mr-1" />
              Posted {new Date(job.postedDate).toLocaleDateString()}
            </div>
          </div>

          {/* Description Preview */}
          <p className="text-sm text-muted-foreground line-clamp-2">
            {job.description}
          </p>

          {/* View Details Button */}
          <Link to={`/jobs/${job.id}`} className="block">
            <Button className="w-full bg-gradient-hero text-white hover:opacity-90">
              View Details
            </Button>
          </Link>
        </div>
      </CardContent>
    </Card>
  );
};

export default JobCard;
