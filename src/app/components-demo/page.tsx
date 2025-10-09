import { Navigation } from "@/components/Navigation";
import { PostCard } from "@/components/PostCard";
import {
  RevenueStatsCard,
  SalesStatsCard,
  StatsCard,
  UsersStatsCard,
} from "@/components/StatsCard";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { UserCard } from "@/components/UserCard";

export default function ComponentsDemoPage() {
  // Dati di esempio per i componenti
  const sampleUsers = [
    {
      id: "1",
      name: "John Doe",
      email: "john.doe@example.com",
      phone: "+1 (555) 123-4567",
      location: "New York, NY",
      joinDate: "2023-01-15",
      avatar:
        "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face",
      status: "active" as const,
      role: "Senior Developer",
    },
    {
      id: "2",
      name: "Jane Smith",
      email: "jane.smith@example.com",
      phone: "+1 (555) 987-6543",
      location: "San Francisco, CA",
      joinDate: "2023-03-22",
      avatar:
        "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=100&h=100&fit=crop&crop=face",
      status: "active" as const,
      role: "Product Manager",
    },
    {
      id: "3",
      name: "Mike Johnson",
      email: "mike.johnson@example.com",
      location: "Chicago, IL",
      joinDate: "2023-05-10",
      status: "pending" as const,
      role: "Designer",
    },
  ];

  const samplePosts = [
    {
      id: "1",
      author: {
        name: "Sarah Wilson",
        avatar:
          "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face",
        verified: true,
      },
      content:
        "Just shipped a new feature that our users have been requesting! 🚀 The new dashboard provides better insights and analytics. Can't wait to see how it performs!",
      image:
        "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=500&h=300&fit=crop",
      timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(), // 2 hours ago
      likes: 42,
      comments: 8,
      shares: 12,
      isLiked: false,
      isBookmarked: true,
      tags: ["product", "update", "analytics"],
    },
    {
      id: "2",
      author: {
        name: "Alex Chen",
        avatar:
          "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face",
        verified: false,
      },
      content:
        "Working on some exciting new designs for our mobile app. The user experience improvements are going to be game-changing! 📱✨",
      timestamp: new Date(Date.now() - 5 * 60 * 60 * 1000).toISOString(), // 5 hours ago
      likes: 28,
      comments: 5,
      shares: 3,
      isLiked: true,
      isBookmarked: false,
      tags: ["design", "mobile", "ux"],
    },
  ];

  const handleUserEdit = (userId: string) => {
    console.log("Edit user:", userId);
  };

  const handleUserDelete = (userId: string) => {
    console.log("Delete user:", userId);
  };

  const handleUserView = (userId: string) => {
    console.log("View user:", userId);
  };

  const handlePostLike = (postId: string) => {
    console.log("Like post:", postId);
  };

  const handlePostComment = (postId: string) => {
    console.log("Comment on post:", postId);
  };

  const handlePostShare = (postId: string) => {
    console.log("Share post:", postId);
  };

  const handlePostBookmark = (postId: string) => {
    console.log("Bookmark post:", postId);
  };

  const handlePostReport = (postId: string) => {
    console.log("Report post:", postId);
  };

  return (
    <div className="min-h-screen bg-background">
      <Navigation
        user={{
          name: "Demo User",
          email: "demo@example.com",
          avatar:
            "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face",
        }}
        onLogout={() => console.log("Logout")}
        onSettings={() => console.log("Settings")}
        onProfile={() => console.log("Profile")}
      />

      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">Custom Components Demo</h1>
          <p className="text-muted-foreground">
            Esempi di componenti personalizzati costruiti con shadcn/ui
          </p>
        </div>

        {/* Stats Cards Section */}
        <section className="mb-12">
          <h2 className="text-2xl font-semibold mb-6">Statistics Cards</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <RevenueStatsCard
              value={125000}
              change={{
                value: 12.5,
                type: "increase",
                period: "vs last month",
              }}
              progress={75}
            />
            <UsersStatsCard
              value={2847}
              change={{ value: 8.2, type: "increase", period: "vs last month" }}
              progress={60}
            />
            <SalesStatsCard
              value={1847}
              change={{ value: 3.1, type: "decrease", period: "vs last month" }}
              progress={45}
            />
            <StatsCard
              title="Conversion Rate"
              value="3.2%"
              change={{
                value: 15.3,
                type: "increase",
                period: "vs last month",
              }}
              icon={<Badge variant="outline">📈</Badge>}
              progress={80}
            />
          </div>
        </section>

        <Separator className="mb-12" />

        {/* User Cards Section */}
        <section className="mb-12">
          <h2 className="text-2xl font-semibold mb-6">User Cards</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {sampleUsers.map((user) => (
              <UserCard
                key={user.id}
                user={user}
                onEdit={handleUserEdit}
                onDelete={handleUserDelete}
                onView={handleUserView}
              />
            ))}
          </div>
        </section>

        <Separator className="mb-12" />

        {/* Post Cards Section */}
        <section className="mb-12">
          <h2 className="text-2xl font-semibold mb-6">Post Cards</h2>
          <div className="max-w-2xl space-y-6">
            {samplePosts.map((post) => (
              <PostCard
                key={post.id}
                post={post}
                onLike={handlePostLike}
                onComment={handlePostComment}
                onShare={handlePostShare}
                onBookmark={handlePostBookmark}
                onReport={handlePostReport}
              />
            ))}
          </div>
        </section>

        <Separator className="mb-12" />

        {/* Component Usage Examples */}
        <section className="mb-12">
          <h2 className="text-2xl font-semibold mb-6">Usage Examples</h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>UserCard Usage</CardTitle>
                <CardDescription>
                  Come utilizzare il componente UserCard
                </CardDescription>
              </CardHeader>
              <CardContent>
                <pre className="bg-muted p-4 rounded-lg text-sm overflow-x-auto">
                  {`<UserCard
  user={{
    id: "1",
    name: "John Doe",
    email: "john@example.com",
    status: "active",
    role: "Developer"
  }}
  onEdit={(id) => console.log('Edit', id)}
  onDelete={(id) => console.log('Delete', id)}
  onView={(id) => console.log('View', id)}
/>`}
                </pre>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>StatsCard Usage</CardTitle>
                <CardDescription>
                  Come utilizzare i componenti StatsCard
                </CardDescription>
              </CardHeader>
              <CardContent>
                <pre className="bg-muted p-4 rounded-lg text-sm overflow-x-auto">
                  {`<RevenueStatsCard 
  value={125000} 
  change={{ 
    value: 12.5, 
    type: 'increase', 
    period: 'vs last month' 
  }}
  progress={75}
/>`}
                </pre>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Features */}
        <section className="mb-12">
          <h2 className="text-2xl font-semibold mb-6">Features</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Responsive Design</CardTitle>
                <CardDescription>
                  Tutti i componenti sono completamente responsive
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm">
                  <li>• Mobile-first approach</li>
                  <li>• Breakpoints ottimizzati</li>
                  <li>• Touch-friendly interactions</li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Accessibility</CardTitle>
                <CardDescription>
                  Componenti accessibili seguendo le best practices
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm">
                  <li>• ARIA labels completi</li>
                  <li>• Keyboard navigation</li>
                  <li>• Screen reader support</li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Customizable</CardTitle>
                <CardDescription>
                  Facilmente personalizzabili con props e CSS
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm">
                  <li>• Props flessibili</li>
                  <li>• Varianti multiple</li>
                  <li>• Theme customization</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </section>
      </div>
    </div>
  );
}
