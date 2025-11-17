import { Target, Users, Award, TrendingUp } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

const About = () => {
  const values = [
    {
      icon: Target,
      title: 'Our Mission',
      description: 'To provide equal employment opportunities and connect talented individuals with companies that value their skills and potential.'
    },
    {
      icon: Users,
      title: 'Community First',
      description: 'We believe in building strong communities by fostering meaningful connections between job seekers and employers.'
    },
    {
      icon: Award,
      title: 'Excellence',
      description: 'We are committed to delivering exceptional service and maintaining the highest standards in everything we do.'
    },
    {
      icon: TrendingUp,
      title: 'Growth',
      description: 'We support career development and business growth by providing the right opportunities at the right time.'
    }
  ];

  const team = [
    { name: 'Rajesh Kumar', role: 'CEO & Founder', image: '👨‍💼' },
    { name: 'Sita Sharma', role: 'Head of Operations', image: '👩‍💼' },
    { name: 'Krishna Thapa', role: 'Tech Lead', image: '👨‍💻' },
    { name: 'Maya Poudel', role: 'HR Director', image: '👩‍💼' }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-hero text-white py-20">
        <div className="container mx-auto px-4 text-center animate-fade-in">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            About Elevate Workforce Solutions
          </h1>
          <p className="text-xl max-w-3xl mx-auto text-white/90">
            We are dedicated to transforming the job market in Nepal by creating meaningful connections
            between talented individuals and forward-thinking companies.
          </p>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto animate-fade-in">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-8 text-center">
              Our Story
            </h2>
            <div className="space-y-6 text-lg text-muted-foreground leading-relaxed">
              <p>
                Founded in 2020, Elevate Workforce Solutions emerged from a simple yet powerful vision:
                to bridge the gap between exceptional talent and outstanding career opportunities in Nepal.
              </p>
              <p>
                We recognized that Nepal's job market needed a modern, efficient platform that could serve
                both job seekers and employers effectively. Our founders, with decades of combined experience
                in HR and technology, set out to create a solution that would revolutionize how people
                find jobs and how companies find talent.
              </p>
              <p>
                Today, we proudly serve over 15,000 job seekers and 500+ companies across Nepal, facilitating
                thousands of successful job placements. Our commitment to excellence and innovation continues
                to drive us forward as we expand our services and impact.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-12 text-center animate-fade-in">
            Our Core Values
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <Card
                key={index}
                className="shadow-md hover:shadow-lg transition-all hover:-translate-y-1 animate-fade-in"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <CardContent className="p-6 text-center space-y-4">
                  <div className="bg-gradient-hero p-4 rounded-full w-16 h-16 flex items-center justify-center mx-auto">
                    <value.icon className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold text-foreground">{value.title}</h3>
                  <p className="text-muted-foreground">{value.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-12 text-center animate-fade-in">
            Meet Our Team
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-5xl mx-auto">
            {team.map((member, index) => (
              <Card
                key={index}
                className="shadow-md hover:shadow-lg transition-all hover:-translate-y-1 animate-fade-in"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <CardContent className="p-6 text-center space-y-4">
                  <div className="text-6xl mx-auto">{member.image}</div>
                  <div>
                    <h3 className="text-xl font-semibold text-foreground">{member.name}</h3>
                    <p className="text-muted-foreground">{member.role}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-hero text-white">
        <div className="container mx-auto px-4 text-center animate-fade-in">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Join Our Growing Community
          </h2>
          <p className="text-xl max-w-2xl mx-auto mb-8 text-white/90">
            Whether you're looking for your dream job or searching for exceptional talent,
            we're here to help you succeed.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="/jobs">
              <button className="px-8 py-3 bg-white text-primary rounded-lg font-medium hover:bg-white/90 transition-colors">
                Browse Jobs
              </button>
            </a>
            <a href="/login">
              <button className="px-8 py-3 bg-secondary text-white rounded-lg font-medium hover:bg-secondary/90 transition-colors">
                Post a Job
              </button>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
