export interface ContributionData {
  date: string
  count: number
}

export interface LanguageData {
  name: string
  commits: number
  color: string
}

export interface UserStats {
  username: string
  totalContributions: number
  currentStreak: number
  longestStreak: number
  contributionsThisYear: number
  publicRepositories: number
  joinDate: string
  organization: string
  dateRange: string
}

export interface DevQuote {
  text: string
  author: string
}

export const userStats: UserStats = {
  username: 'mbgirish',
  totalContributions: 362,
  currentStreak: 7,
  longestStreak: 15,
  contributionsThisYear: 362,
  publicRepositories: 12,
  joinDate: 'January 2020',
  organization: 'Independent Developer',
  dateRange: 'Jan 1 - Dec 31, 2024',
}

export const contributionData: ContributionData[] = [
  { date: '2024-01-01', count: 5 },
  { date: '2024-01-02', count: 3 },
  { date: '2024-01-03', count: 8 },
  { date: '2024-01-04', count: 2 },
  { date: '2024-01-05', count: 6 },
  { date: '2024-01-06', count: 4 },
  { date: '2024-01-07', count: 7 },
  { date: '2024-01-08', count: 9 },
  { date: '2024-01-09', count: 3 },
  { date: '2024-01-10', count: 5 },
  { date: '2024-01-11', count: 6 },
  { date: '2024-01-12', count: 4 },
  { date: '2024-01-13', count: 8 },
  { date: '2024-01-14', count: 2 },
  { date: '2024-01-15', count: 7 },
  { date: '2024-01-16', count: 5 },
  { date: '2024-01-17', count: 6 },
  { date: '2024-01-18', count: 9 },
  { date: '2024-01-19', count: 4 },
  { date: '2024-01-20', count: 3 },
  { date: '2024-01-21', count: 7 },
  { date: '2024-01-22', count: 5 },
  { date: '2024-01-23', count: 8 },
  { date: '2024-01-24', count: 6 },
  { date: '2024-01-25', count: 4 },
  { date: '2024-01-26', count: 9 },
  { date: '2024-01-27', count: 3 },
  { date: '2024-01-28', count: 7 },
  { date: '2024-01-29', count: 5 },
  { date: '2024-01-30', count: 6 },
]

export const languageData: LanguageData[] = [
  { name: 'Python', commits: 145, color: '#3776ab' },
  { name: 'TypeScript', commits: 98, color: '#3178c6' },
  { name: 'Jupyter Notebook', commits: 67, color: '#f37626' },
  { name: 'JavaScript', commits: 45, color: '#f7df1e' },
  { name: 'HTML', commits: 7, color: '#e34c26' },
]

export const devQuotes: DevQuote[] = [
  {
    text: 'The best way to get a project done faster is to start sooner.',
    author: 'Jim Highsmith',
  },
  {
    text: 'First, solve the problem. Then, write the code.',
    author: 'John Johnson',
  },
  {
    text: 'Code is like humor. When you have to explain it, it’s bad.',
    author: 'Cory House',
  },
  {
    text: 'Any fool can write code that a computer can understand. Good programmers write code that humans can understand.',
    author: 'Martin Fowler',
  },
  {
    text: 'Programming isn\'t about what you know; it\'s about what you can figure out.',
    author: 'Chris Pine',
  },
]

export const getRandomQuote = (): DevQuote => {
  return devQuotes[Math.floor(Math.random() * devQuotes.length)]
}
