import {
  Card,
  CardContent,
  CardHeader,
  CardTitle
} from "@/components/ui/card";
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell
} from "recharts";
import {
  ArrowDownRight,
  ArrowUpRight,
  Users,
  ShoppingBag,
  CreditCard,
  Globe
} from "lucide-react";

const chartData = [
  { name: "Sep20", value: 80000 },
  { name: "Sep21", value: 30000 },
  { name: "Sep22", value: 90000 },
  { name: "Sep23", value: 80000 },
  { name: "Sep24", value: 60000 },
  { name: "Sep25", value: 50000 },
  { name: "Sep26", value: 90000 },
];

const pieData = [
  { name: "Acquisition", value: 20 },
  { name: "Purchase", value: 30 },
  { name: "Retention", value: 50 },
];

const colors = ["#556CDF", "#F7B23B", "#A9B5EF"];

export default function Dashboard() {
  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4 p-4">
      {/* Metrics Cards */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Total Sales</CardTitle>
          <CreditCard className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">$1,50,360</div>
          <p className="text-xs text-muted-foreground flex items-center gap-1 text-green-600">
            <ArrowUpRight className="w-3 h-3" /> 40%
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">New Customers</CardTitle>
          <Users className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">2,000</div>
          <p className="text-xs text-muted-foreground flex items-center gap-1 text-red-500">
            <ArrowDownRight className="w-3 h-3" /> 30%
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Total Orders</CardTitle>
          <ShoppingBag className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">500</div>
          <p className="text-xs text-muted-foreground flex items-center gap-1 text-green-600">
            <ArrowUpRight className="w-3 h-3" /> 40% - Completed: 450
          </p>
        </CardContent>
      </Card>

      <Card className="row-span-2 xl:col-span-2">
        <CardHeader>
          <CardTitle>Summary</CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={chartData}>
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="value" fill="#556CDF" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      <Card className="row-span-2">
        <CardHeader>
          <CardTitle>Top Countries By Sales</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col gap-2">
            <Globe className="h-32 w-full text-muted-foreground" />
            <ul className="text-sm">
              <li>🇨🇦 Canada ($85,322.00)</li>
              <li>🇩🇪 Germany ($61,852.00)</li>
              <li>🇪🇬 Egypt ($49,741.00)</li>
              <li>🇧🇷 Brazil ($23,963.00)</li>
            </ul>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Marketing</CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={200}>
            <PieChart>
              <Pie
                data={pieData}
                dataKey="value"
                cx="50%"
                cy="50%"
                outerRadius={60}
                label
              >
                {pieData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={colors[index]} />
                ))}
              </Pie>
            </PieChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      <Card className="xl:col-span-2">
        <CardHeader>
          <CardTitle>Recent Orders</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-sm">
            <table className="w-full text-left">
              <thead>
                <tr>
                  <th className="py-2">Product Info</th>
                  <th>Order Date</th>
                  <th>Status</th>
                  <th>Total</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="py-2">Apple iPhone 13</td>
                  <td>20 Sep 2025 - 8:30 pm</td>
                  <td className="text-green-600">Completed</td>
                  <td>$150.00</td>
                </tr>
                <tr>
                  <td className="py-2">Apple iPhone 13</td>
                  <td>19 Sep 2025 - 8:30 pm</td>
                  <td className="text-green-600">Completed</td>
                  <td>$150.00</td>
                </tr>
                <tr>
                  <td className="py-2">Apple MacBook air</td>
                  <td>19 Sep 2025 - 5:22 pm</td>
                  <td className="text-yellow-500">Pending</td>
                  <td>$150.00</td>
                </tr>
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
