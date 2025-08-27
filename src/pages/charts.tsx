import { useState, useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { MultiSelect } from '@/components/ui/multi-select'
import { LineChart } from '@/components/charts/line-chart'
import { BarChart } from '@/components/charts/bar-chart'
import { PieChart } from '@/components/charts/pie-chart'
import { AreaChart } from '@/components/charts/area-chart'

// Mock data generators
const generateSalesData = () => {
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
  return months.map(month => ({
    month,
    sales: Math.floor(Math.random() * 50000) + 20000,
    revenue: Math.floor(Math.random() * 80000) + 30000,
    profit: Math.floor(Math.random() * 30000) + 10000,
  }))
}

const generateUserGrowthData = () => {
  const weeks = Array.from({ length: 12 }, (_, i) => `Week ${i + 1}`)
  return weeks.map(week => ({
    week,
    newUsers: Math.floor(Math.random() * 500) + 100,
    activeUsers: Math.floor(Math.random() * 2000) + 1000,
    totalUsers: Math.floor(Math.random() * 10000) + 5000,
  }))
}

const generateCategoryData = () => [
  { name: 'Electronics', value: 4500, color: '#3b82f6' },
  { name: 'Clothing', value: 3200, color: '#ef4444' },
  { name: 'Books', value: 2100, color: '#10b981' },
  { name: 'Home & Garden', value: 1800, color: '#f59e0b' },
  { name: 'Sports', value: 1200, color: '#8b5cf6' },
  { name: 'Beauty', value: 900, color: '#06b6d4' },
]

const generateTrafficData = () => {
  const days = Array.from({ length: 30 }, (_, i) => `Day ${i + 1}`)
  return days.map(day => ({
    day,
    organic: Math.floor(Math.random() * 1000) + 500,
    paid: Math.floor(Math.random() * 500) + 200,
    social: Math.floor(Math.random() * 300) + 100,
    direct: Math.floor(Math.random() * 400) + 150,
  }))
}

export default function ChartsPage() {
  const { t } = useTranslation()
  const [salesData, setSalesData] = useState(generateSalesData())
  const [userGrowthData, setUserGrowthData] = useState(generateUserGrowthData())
  const [categoryData, setCategoryData] = useState(generateCategoryData())
  const [trafficData, setTrafficData] = useState(generateTrafficData())
  const [selectedMetrics, setSelectedMetrics] = useState(['sales', 'revenue'])

  const refreshData = () => {
    setSalesData(generateSalesData())
    setUserGrowthData(generateUserGrowthData())
    setCategoryData(generateCategoryData())
    setTrafficData(generateTrafficData())
  }

  const metricsOptions = [
    { value: 'sales', label: 'Sales' },
    { value: 'revenue', label: 'Revenue' },
    { value: 'profit', label: 'Profit' },
  ]

  const userMetricsOptions = [
    { value: 'newUsers', label: 'New Users' },
    { value: 'activeUsers', label: 'Active Users' },
    { value: 'totalUsers', label: 'Total Users' },
  ]

  const [selectedUserMetrics, setSelectedUserMetrics] = useState(['newUsers', 'activeUsers'])

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">{t('charts.title')}</h1>
          <p className="text-muted-foreground">
            {t('charts.subtitle')}
          </p>
        </div>
        <Button onClick={refreshData} variant="outline">
          {t('common.refresh')}
        </Button>
      </div>

      {/* Chart Features */}
      <Card>
        <CardHeader>
          <CardTitle>Chart Features</CardTitle>
          <CardDescription>
            Interactive data visualization powered by Recharts
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-2">
            <Badge variant="secondary">Responsive Design</Badge>
            <Badge variant="secondary">Dark/Light Theme</Badge>
            <Badge variant="secondary">Interactive Tooltips</Badge>
            <Badge variant="secondary">Customizable Colors</Badge>
            <Badge variant="secondary">Multiple Chart Types</Badge>
            <Badge variant="secondary">Real-time Updates</Badge>
            <Badge variant="secondary">Export Capabilities</Badge>
            <Badge variant="secondary">Animation Effects</Badge>
          </div>
        </CardContent>
      </Card>

      {/* Sales Overview - Line Chart */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>{t('charts.salesOverview')}</CardTitle>
              <CardDescription>Monthly sales performance metrics</CardDescription>
            </div>
            <div className="w-64">
              <MultiSelect
                options={metricsOptions}
                value={selectedMetrics}
                onChange={setSelectedMetrics}
                placeholder="Select metrics..."
                maxDisplay={2}
              />
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <LineChart
            data={salesData}
            lines={selectedMetrics.map(metric => ({
              dataKey: metric,
              name: metric.charAt(0).toUpperCase() + metric.slice(1),
            }))}
            xAxisKey="month"
            height={350}
          />
        </CardContent>
      </Card>

      {/* User Growth - Area Chart */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>{t('charts.userGrowth')}</CardTitle>
              <CardDescription>Weekly user acquisition and engagement</CardDescription>
            </div>
            <div className="w-64">
              <MultiSelect
                options={userMetricsOptions}
                value={selectedUserMetrics}
                onChange={setSelectedUserMetrics}
                placeholder="Select user metrics..."
                maxDisplay={2}
              />
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <AreaChart
            data={userGrowthData}
            areas={selectedUserMetrics.map(metric => ({
              dataKey: metric,
              name: metric.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase()),
            }))}
            xAxisKey="week"
            height={350}
            stacked={false}
          />
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Product Categories - Pie Chart */}
        <Card>
          <CardHeader>
            <CardTitle>{t('charts.productCategories')}</CardTitle>
            <CardDescription>Sales distribution by product category</CardDescription>
          </CardHeader>
          <CardContent>
            <PieChart
              data={categoryData}
              height={300}
              showLabels={true}
            />
          </CardContent>
        </Card>

        {/* Traffic Sources - Bar Chart */}
        <Card>
          <CardHeader>
            <CardTitle>Traffic Sources</CardTitle>
            <CardDescription>Website traffic by source over the last 30 days</CardDescription>
          </CardHeader>
          <CardContent>
            <BarChart
              data={trafficData.slice(-7)} // Show last 7 days
              bars={[
                { dataKey: 'organic', name: 'Organic', fill: '#10b981' },
                { dataKey: 'paid', name: 'Paid', fill: '#3b82f6' },
                { dataKey: 'social', name: 'Social', fill: '#f59e0b' },
                { dataKey: 'direct', name: 'Direct', fill: '#8b5cf6' },
              ]}
              xAxisKey="day"
              height={300}
              stacked={true}
            />
          </CardContent>
        </Card>
      </div>

      {/* Revenue Trend - Stacked Area Chart */}
      <Card>
        <CardHeader>
          <CardTitle>{t('charts.revenueByMonth')}</CardTitle>
          <CardDescription>Monthly revenue breakdown by source</CardDescription>
        </CardHeader>
        <CardContent>
          <AreaChart
            data={trafficData.slice(-12)} // Show last 12 data points
            areas={[
              { dataKey: 'organic', name: 'Organic Revenue' },
              { dataKey: 'paid', name: 'Paid Revenue' },
              { dataKey: 'social', name: 'Social Revenue' },
              { dataKey: 'direct', name: 'Direct Revenue' },
            ]}
            xAxisKey="day"
            height={350}
            stacked={true}
          />
        </CardContent>
      </Card>

      {/* Chart Usage Examples */}
      <Card>
        <CardHeader>
          <CardTitle>Chart Usage Examples</CardTitle>
          <CardDescription>
            Common use cases for different chart types in web applications
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="space-y-2">
              <h4 className="font-semibold">Line Charts</h4>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li>• Time series data</li>
                <li>• Performance trends</li>
                <li>• Stock prices</li>
                <li>• Temperature changes</li>
              </ul>
            </div>
            <div className="space-y-2">
              <h4 className="font-semibold">Bar Charts</h4>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li>• Category comparisons</li>
                <li>• Survey results</li>
                <li>• Sales by region</li>
                <li>• Performance metrics</li>
              </ul>
            </div>
            <div className="space-y-2">
              <h4 className="font-semibold">Pie Charts</h4>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li>• Market share</li>
                <li>• Budget allocation</li>
                <li>• Demographics</li>
                <li>• Resource usage</li>
              </ul>
            </div>
            <div className="space-y-2">
              <h4 className="font-semibold">Area Charts</h4>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li>• Cumulative data</li>
                <li>• Volume over time</li>
                <li>• Stacked metrics</li>
                <li>• Progress tracking</li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
