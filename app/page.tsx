import SectionHeader from '@/components/SectionHeader'
import StatCard from '@/components/StatCard'
import StreakCard from '@/components/StreakCard'
import ChartCard from '@/components/ChartCard'
import ContributionChart from '@/components/ContributionChart'
import LanguageChart from '@/components/LanguageChart'
import QuoteCard from '@/components/QuoteCard'
import {
  userStats,
  contributionData,
  languageData,
} from '@/lib/constants'

export default function Home() {
  return (
    <main className="min-h-screen py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <SectionHeader title="GitHub Analytics" />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <StatCard
          title="Total Contributions"
          value={userStats.totalContributions}
          subtitle="Total Contributions"
          dateRange={userStats.dateRange}
        />
        <StreakCard
          value={userStats.currentStreak}
          subtitle="Current Streak"
        />
        <StatCard
          title="Longest Streak"
          value={userStats.longestStreak}
          subtitle="Longest Streak"
          dateRange={userStats.dateRange}
        />
      </div>

      <div className="mb-8">
        <ChartCard>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div>
              <h3 className="text-2xl font-bold text-foreground mb-6">
                {userStats.username}
              </h3>
              <ul className="space-y-4">
                <li className="flex justify-between items-center border-b border-card-border pb-3">
                  <span className="text-muted">Contributions this year</span>
                  <span className="text-foreground font-semibold">
                    {userStats.contributionsThisYear}
                  </span>
                </li>
                <li className="flex justify-between items-center border-b border-card-border pb-3">
                  <span className="text-muted">Public repositories</span>
                  <span className="text-foreground font-semibold">
                    {userStats.publicRepositories}
                  </span>
                </li>
                <li className="flex justify-between items-center border-b border-card-border pb-3">
                  <span className="text-muted">GitHub join date</span>
                  <span className="text-foreground font-semibold">
                    {userStats.joinDate}
                  </span>
                </li>
                <li className="flex justify-between items-center pb-3">
                  <span className="text-muted">Organization</span>
                  <span className="text-foreground font-semibold">
                    {userStats.organization}
                  </span>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-foreground mb-4">
                Contributions Over Time
              </h3>
              <ContributionChart data={contributionData} />
            </div>
          </div>
        </ChartCard>
      </div>

      <div className="mb-8">
        <ChartCard title="Top Languages by Commit">
          <LanguageChart data={languageData} />
        </ChartCard>
      </div>

      <div>
        <QuoteCard />
      </div>
    </main>
  )
}
