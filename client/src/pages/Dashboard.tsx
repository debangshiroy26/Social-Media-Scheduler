import {
  ActivityIcon,
  CheckCircleIcon,
  ClockIcon,
  SendIcon,
  Share2Icon,
  TrendingUpIcon,
} from "lucide-react";
import { useEffect, useState } from "react";
import api from "../api/axios";

const getGreeting = () => {
  const hour = new Date().getHours();

  if (hour >= 5 && hour < 12) return "Morning!";
  if (hour >= 12 && hour < 17) return "Afternoon!";
  if (hour >= 17 && hour < 21) return "Evening!";
  return "Night!";
};

const Dashboard = () => {
  const [greeting, setGreeting] = useState(getGreeting);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setGreeting(getGreeting());
    }, 60_000);

    return () => window.clearInterval(interval);
  }, []);

  const [stats, setStats] = useState({
    scheduled: 0,
    published: 0,
    connectedAccounts: 0,
  });
  const [activities, setActivities] = useState<any[]>([]);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const [postsRes, accountsRes, activityRes] = await Promise.all([
          api.get("/api/posts"),
          api.get("/api/accounts"),
          api.get("/api/activity"),
        ]);
        const posts = postsRes.data;
        setStats({
          scheduled: posts.filter((p: any) => p.status === "scheduled").length,
          published: posts.filter((p: any) => p.status === "published").length,
          connectedAccounts: accountsRes.data.filter(
            (a: any) => a.status === "connected",
          ).length,
        });
        setActivities(activityRes.data);
      } catch (error: any) {
        console.error("Error fetching dashboard data", error);
      }
    };
    fetchDashboardData();
  }, []);

  const statCards = [
    {
      label: "Scheduled Posts",
      value: stats.scheduled,
      icon: ClockIcon,
      trend: "+2 today",
    },
    {
      label: "Published Posts",
      value: stats.published,
      icon: CheckCircleIcon,
      trend: "All time",
    },
    {
      label: "Connected Accounts",
      value: stats.connectedAccounts,
      icon: Share2Icon,
      trend: "Active",
    },
  ];
  return (
    <div className="space-y-8 max-w-7xl">
      {/* Welcome bar */}
      <div>
        <h2 className="text-3xl md:text-4xl font-medium tracking-tight text-fg">
          Good <span className="font-serif italic text-fg/50">{greeting}</span>{" "}
          👋
        </h2>
        <p className="text-muted text-sm mt-2">
          Here's what's happening with your social accounts today.
        </p>
      </div>

      {/* Stat cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {statCards.map((card) => (
          <div
            key={card.label}
            className="group bg-surface relative overflow-hidden border border-fg/5 rounded-3xl p-6 card-hover transition-all duration-300"
          >
            <div className="absolute inset-0 bg-linear-to-br from-fg/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            <div className="relative flex items-center justify-between mb-4">
              <div className="text-4xl font-medium tracking-tight text-fg tabular-nums">
                {card.value}
              </div>

              <div className="text-xs absolute right-0 top-0 text-success flex items-center gap-1">
                <TrendingUpIcon className="size-3" />
                {card.trend}
              </div>
            </div>
            <p className="relative text-xs font-semibold uppercase tracking-widest text-muted mt-1">
              {card.label}
            </p>
          </div>
        ))}
      </div>

      {/* Activity Feed */}
      <div className="bg-surface rounded-3xl border border-fg/5 overflow-hidden">
        <div className="flex items-center justify-between px-6 py-5 border-b border-fg/5">
          <h2 className="text-lg font-medium text-fg">Recent Activity</h2>
          <span className="text-xs text-muted bg-fg/5 border border-fg/10 px-3 py-1 rounded-full">
            {activities.length} events
          </span>
        </div>
        {activities.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 px-6">
            <div className="size-12 bg-fg/5 border border-fg/10 rounded-xl flex items-center justify-center mb-3">
              <ActivityIcon className="size-6 text-muted" />
            </div>
            <p className="text-fg/80">No activity yet</p>
            <p className="text-muted text-sm mt-1">
              Connect accounts and schedule posts to see events here.
            </p>
          </div>
        ) : (
          <div className="divide-y divide-fg/5">
            {activities.map((activity) => (
              <div
                key={activity._id}
                className="flex items-start gap-4 px-6 py-4 hover:bg-fg/[0.03] transition-colors"
              >
                <div className="size-9 rounded-xl flex items-center justify-center shrink-0 mt-0.5 bg-fg/5 border border-fg/10 text-fg">
                  <SendIcon className="size-4" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <span className="text-[10px] uppercase tracking-wider font-semibold px-2 py-0.5 rounded-full bg-success/10 text-success">
                      Published
                    </span>
                    <span className="text-xs text-muted shrink-0">
                      {new Date(activity.createdAt).toLocaleString()}
                    </span>
                  </div>
                  <p className="text-sm text-fg/80">{activity.description}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
