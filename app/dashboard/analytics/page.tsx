import { Users, Heart, Eye, UserMinus } from 'lucide-react'
import PlanGate from '@/components/dashboard/PlanGate'
import { getDashboardProfile } from '@/lib/dashboard-data'

const metrics = [
  { label: 'Total followers', value: '12,840', change: '+1,284 this month', positive: true, icon: Users },
  { label: 'Engagement rate', value: '8.7%', change: '+0.8% vs last month', positive: true, icon: Heart },
  { label: 'Profile reach', value: '48.2K', change: '+28% vs last month', positive: true, icon: Eye },
  { label: 'Unfollows', value: '142', change: '-12% vs last month', positive: true, icon: UserMinus },
]

const topPosts = [
  { caption: 'Morning routine that changed my life...', likes: 1284, comments: 94, reach: '8.4K', date: 'Apr 28' },
  { caption: 'Behind the scenes of my latest shoot', likes: 978, comments: 67, reach: '6.1K', date: 'Apr 25' },
  { caption: '5 habits for a productive week', likes: 856, comments: 112, reach: '5.9K', date: 'Apr 22' },
  { caption: 'My honest review after 90 days...', likes: 734, comments: 88, reach: '5.2K', date: 'Apr 19' },
  { caption: 'A day in my life in NYC', likes: 692, comments: 54, reach: '4.8K', date: 'Apr 16' },
]

export default async function AnalyticsPage() {
  const profile = await getDashboardProfile()

  return (
    <PlanGate
      feature="analytics"
      profile={profile}
      title="Analytics"
      description="Track your growth and engagement over time."
    >
      <div className="max-w-7xl mx-auto space-y-8">
        <div>
          <h1 className="text-2xl font-bold text-white">Analytics</h1>
          <p className="text-white/40 text-sm mt-1">Track your growth and engagement over time.</p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {metrics.map((metric) => {
            const Icon = metric.icon
            return (
              <div key={metric.label} className="glass rounded-xl p-5">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs text-white/40">{metric.label}</span>
                  <Icon className="w-4 h-4 text-brand-400" />
                </div>
                <div className="text-2xl font-bold text-white mb-1">{metric.value}</div>
                <div className={`text-xs ${metric.positive ? 'text-green-400' : 'text-red-400'}`}>{metric.change}</div>
              </div>
            )
          })}
        </div>

        <div className="glass rounded-xl p-6">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-6">
            <h2 className="font-semibold text-white">Follower growth (30 days)</h2>
            <div className="flex gap-2">
              {['7d', '30d', '90d'].map((period) => (
                <button
                  key={period}
                  className={`text-xs px-3 py-1 rounded-lg transition-colors ${period === '30d' ? 'bg-brand-600/20 text-brand-400' : 'text-white/30 hover:text-white/60'}`}
                >
                  {period}
                </button>
              ))}
            </div>
          </div>
          <div className="flex items-end gap-1 h-48">
            {[42,38,55,48,62,58,70,65,75,68,80,78,85,80,88,84,90,87,92,89,94,90,96,93,97,95,98,96,99,100]
              .map((height, index) => (
                <div
                  key={index}
                  className="flex-1 rounded-sm bg-brand-600/35 hover:bg-brand-500/55 transition-colors cursor-pointer group relative"
                  style={{ height: `${height}%` }}
                >
                  <div className="absolute -top-7 left-1/2 -translate-x-1/2 bg-[#1a2235] text-white text-[10px] px-1.5 py-0.5 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
                    +{Math.round(height * 1.2)}
                  </div>
                </div>
              ))}
          </div>
          <div className="flex justify-between text-xs text-white/20 mt-3">
            <span>Apr 1</span><span>Apr 8</span><span>Apr 15</span><span>Apr 22</span><span>Apr 30</span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="glass rounded-xl p-6">
            <h2 className="font-semibold text-white mb-5">Engagement breakdown</h2>
            <div className="space-y-4">
              {[
                { label: 'Likes', value: 4820, pct: 72, color: 'bg-brand-500' },
                { label: 'Comments', value: 892, pct: 13, color: 'bg-purple-500' },
                { label: 'Saves', value: 640, pct: 10, color: 'bg-teal-500' },
                { label: 'Shares', value: 328, pct: 5, color: 'bg-amber-500' },
              ].map((item) => (
                <div key={item.label}>
                  <div className="flex items-center justify-between text-sm mb-1.5">
                    <span className="text-white/60">{item.label}</span>
                    <span className="text-white font-medium">{item.value.toLocaleString()}</span>
                  </div>
                  <div className="h-2 bg-white/[0.06] rounded-full overflow-hidden">
                    <div className={`h-full ${item.color} rounded-full transition-all`} style={{ width: `${item.pct}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="glass rounded-xl p-6">
            <h2 className="font-semibold text-white mb-5">Audience demographics</h2>
            <div className="space-y-5">
              <div>
                <p className="text-xs text-white/40 uppercase tracking-wider mb-3">Age range</p>
                <div className="space-y-2">
                  {[
                    { range: '18-24', pct: 28 },
                    { range: '25-34', pct: 42 },
                    { range: '35-44', pct: 18 },
                    { range: '45+', pct: 12 },
                  ].map((age) => (
                    <div key={age.range} className="flex items-center gap-3">
                      <span className="text-xs text-white/50 w-12">{age.range}</span>
                      <div className="flex-1 h-1.5 bg-white/[0.06] rounded-full overflow-hidden">
                        <div className="h-full bg-brand-500/60 rounded-full" style={{ width: `${age.pct}%` }} />
                      </div>
                      <span className="text-xs text-white/40 w-8 text-right">{age.pct}%</span>
                    </div>
                  ))}
                </div>
              </div>
              <div>
                <p className="text-xs text-white/40 uppercase tracking-wider mb-3">Top locations</p>
                <div className="space-y-1.5">
                  {[
                    { city: 'New York', pct: 22 },
                    { city: 'Los Angeles', pct: 18 },
                    { city: 'London', pct: 14 },
                    { city: 'Mumbai', pct: 11 },
                  ].map((location) => (
                    <div key={location.city} className="flex items-center justify-between text-sm">
                      <span className="text-white/60">{location.city}</span>
                      <span className="text-white/40 text-xs">{location.pct}%</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="glass rounded-xl p-6">
          <h2 className="font-semibold text-white mb-5">Top performing posts</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-white/[0.06]">
                  {['Post', 'Likes', 'Comments', 'Reach', 'Date'].map((header) => (
                    <th key={header} className="text-left py-2 pr-4 text-xs text-white/35 font-medium">{header}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {topPosts.map((post) => (
                  <tr key={`${post.caption}-${post.date}`} className="border-b border-white/[0.04] last:border-0 hover:bg-white/[0.02] transition-colors">
                    <td className="py-3 pr-4 text-white/70 max-w-[200px] truncate">{post.caption}</td>
                    <td className="py-3 pr-4 text-white/60">{post.likes.toLocaleString()}</td>
                    <td className="py-3 pr-4 text-white/60">{post.comments}</td>
                    <td className="py-3 pr-4 text-white/60">{post.reach}</td>
                    <td className="py-3 text-white/35">{post.date}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </PlanGate>
  )
}
