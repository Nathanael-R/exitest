import { Area, AreaChart, CartesianGrid, XAxis, YAxis } from "recharts";

import ProgressEngagement from "@/components/admin-dashboard/progress-engagement";
import StudentMetrics from "@/components/admin-dashboard/student-metrics";
import WelcomeHeader from "@/components/admin-dashboard/welcome-comp";
import { Button } from "@/components/ui/button";

import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { ChevronDown, Clock, Eye, Heart } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";
import Login from "@/(auth)/login";
import { useAuthStore } from "@/lib/authStore";

const focusData = [
  { month: "Jan", focus: 40 },
  { month: "Feb", focus: 58 },
  { month: "Mar", focus: 66 },
  { month: "Apr", focus: 55 },
  { month: "May", focus: 63 },
  { month: "Jun", focus: 82 },
  { month: "Jul", focus: 40 },
  { month: "Aug", focus: 20 },
  { month: "Sep", focus: 10 },
  { month: "Oct", focus: 70 },
  { month: "Nov", focus: 32 },
  { month: "Dec", focus: 24 },
];

const progressPercentage = 62;
const chartConfig = {
  focus: {
    label: "Focus",
    color: "hsl(var(--chart-1))",
  },
  val: { label: "Value", color: "hsl(var(--chart-2))" },
};

export default function AdminDashboard() {
  const navigate = useNavigate();
  const user = useAuthStore((s) => s.user);
  const signOut = useAuthStore((s) => s.signOut);
  {/* <WelcomeScreen /> */}
  if (!user) return <Login />;

  return (
    // <div className="w-full bg-black/70  bg-blend-overlay text-white bg-[url('/admin-dash-bg.png')] bg-cover bg-center bg-no-repeat">
    //   <div className="mx-auto w-full max-w-8xl border border-white/30 rounded-4xl px-4 py-6 sm:px-6 lg:px-8">
    //     <div className="flex items-center justify-between">
    //       <div className="text-lg font-semibold tracking-wider font-orbitron">
    //         EXIDEUS
    //       </div>
    //       <div className="flex gap-3">
    //         <Button
    //           variant="outline"
    //           className="bg-white/5 border-white/20 text-white rounded-full px-6"
    //         >
    //           Test Avatar
    //         </Button>
    //         <Button
    //           variant="outline"
    //           className="bg-white/5 border-white/20 text-white rounded-full px-6"
    //         >
    //           View Sessions
    //         </Button>
    //         <Button
    //           className="bg-white text-black hover:bg-white/90 rounded-full font-semibold"
    //           onClick={() => navigate("/admin-dashboard/all-students")}
    //         >
    //           View Students
    //         </Button>
    //       </div>
    //     </div>

    //     <WelcomeHeader progressPercentage={progressPercentage} />
    //     <StudentMetrics />

    //     <div className="mt-5 grid grid-cols-1 gap-4 lg:grid-cols-3">
    //       <Card className="border-white/10 bg-transparent lg:col-span-2 backdrop-blur-xl">
    //         <CardHeader className="flex items-center justify-between">
    //           <CardTitle className="text-white text-xl font-orbitron">
    //             Avg Emotional Trend over Time
    //           </CardTitle>
    //           <div className="space-x-4">
    //             <Dialog>
    //               <DialogTrigger asChild>
    //                 <Button className="bg-white/5 border border-white/20 text-white rounded-md px-6">
    //                   Export Data
    //                   <ChevronDown />
    //                 </Button>
    //               </DialogTrigger>
    //               <DialogContent className="max-w-2xl bg-black/80 text-white backdrop-blur-lg border-0">
    //                 <Card className="bg-black border-0">
    //                   <CardHeader className="flex items-center gap-2 space-y-0 border-b py-5 sm:flex-row">
    //                     <div className="grid flex-1 gap-1">
    //                       <CardTitle>Area Chart - Interactive</CardTitle>
    //                       <CardDescription>
    //                         Showing total visitors for the last 3 months
    //                       </CardDescription>
    //                     </div>
    //                     {/* <Select defaultValue="90d">
    //                       <SelectTrigger
    //                         className="hidden w-[160px] rounded-lg sm:ml-auto sm:flex"
    //                         aria-label="Select a value"
    //                       >
    //                         <SelectValue placeholder="Last 3 months" />
    //                       </SelectTrigger>
    //                       <SelectContent className="rounded-xl">
    //                         <SelectItem value="90d" className="rounded-lg">
    //                           Last 3 months
    //                         </SelectItem>
    //                         <SelectItem value="30d" className="rounded-lg">
    //                           Last 30 days
    //                         </SelectItem>
    //                         <SelectItem value="7d" className="rounded-lg">
    //                           Last 7 days
    //                         </SelectItem>
    //                       </SelectContent>
    //                     </Select> */}
    //                   </CardHeader>
    //                   <CardContent className="p-0 pr-10 bg-transparent  border backdrop-blur-xl">
    //                     <ChartContainer
    //                       config={chartConfig}
    //                       className="h-56 w-full"
    //                     >
    //                       <AreaChart data={focusData}>
    //                         <defs>
    //                           <filter
    //                             id="glow"
    //                             x="-50%"
    //                             y="-50%"
    //                             width="200%"
    //                             height="200%"
    //                           >
    //                             <feGaussianBlur
    //                               stdDeviation="10"
    //                               result="coloredBlur"
    //                             />
    //                             <feMerge>
    //                               <feMergeNode in="coloredBlur" />
    //                               <feMergeNode in="SourceGraphic" />
    //                             </feMerge>
    //                           </filter>
    //                         </defs>
    //                         <CartesianGrid
    //                           stroke="hsl(var(--border))"
    //                           opacity={0.2}
    //                           vertical={false}
    //                         />
    //                         <XAxis
    //                           dataKey="month"
    //                           tickLine={false}
    //                           axisLine={false}
    //                           tickMargin={5}
    //                         />
    //                         <YAxis
    //                           dataKey="focus"
    //                           axisLine={false}
    //                           tickMargin={10}
    //                         />
    //                         <ChartTooltip
    //                           cursor={{ stroke: "hsl(var(--border))" }}
    //                           content={<ChartTooltipContent />}
    //                         />
    //                         <Area
    //                           type="bump"
    //                           dataKey="focus"
    //                           stroke="white"
    //                           strokeWidth={3}
    //                           fill="transparent"
    //                           style={{ filter: "url(#glow)" }}
    //                         />
    //                       </AreaChart>
    //                     </ChartContainer>
    //                   </CardContent>
    //                   <CardFooter className="bg-transparent border-t border-white/20"></CardFooter>
    //                 </Card>
    //               </DialogContent>
    //             </Dialog>
    //             {/* <DropdownMenu>
    //               <DropdownMenuTrigger asChild>
    //                 <Button
    //                   variant="outline"
    //                   className="bg-white/10 border-white/20 text-white px-3"
    //                 >
    //                   Confidence
    //                   <ChevronDown />
    //                 </Button>
    //               </DropdownMenuTrigger>
    //               <DropdownMenuContent>
    //                 <div className="p-4">
    //                   <div className="flex items-center gap-2 mb-2">
    //                     <div className="w-3 h-3 bg-green-400 rounded-sm" />
    //                     <div className="text-sm">Confidence</div>
    //                   </div>
    //                   <div className="flex items-center gap-2 mb-2">
    //                     <div className="w-3 h-3 bg-yellow-400 rounded-sm" />
    //                     <div className="text-sm">Focus</div>
    //                   </div>
    //                   <div className="flex items-center gap-2 mb-2">
    //                     <div className="w-3 h-3 bg-red-400 rounded-sm" />
    //                     <div className="text-sm">Stress</div>
    //                   </div>
    //                 </div>
    //               </DropdownMenuContent>
    //             </DropdownMenu> */}
    //             <DropdownMenu>
    //               <DropdownMenuTrigger asChild>
    //                 <Button
    //                   variant="outline"
    //                   className="bg-white/10 border-white/20 text-white px-3"
    //                 >
    //                   1 yr
    //                   <ChevronDown />
    //                 </Button>
    //               </DropdownMenuTrigger>
    //               <DropdownMenuContent>
    //                 <div className="p-4">
    //                   <div className="flex items-center gap-2 mb-2">
    //                     <div className="w-3 h-3 bg-green-400 rounded-sm" />
    //                     <div className="text-sm">Confidence</div>
    //                   </div>
    //                   <div className="flex items-center gap-2 mb-2">
    //                     <div className="w-3 h-3 bg-yellow-400 rounded-sm" />
    //                     <div className="text-sm">Focus</div>
    //                   </div>
    //                   <div className="flex items-center gap-2 mb-2">
    //                     <div className="w-3 h-3 bg-red-400 rounded-sm" />
    //                     <div className="text-sm">Stress</div>
    //                   </div>
    //                 </div>
    //               </DropdownMenuContent>
    //             </DropdownMenu>
    //           </div>
    //         </CardHeader>
    //         <CardContent className="p-0 pr-10">
    //           <ChartContainer config={chartConfig} className="h-56 w-full">
    //             <AreaChart data={focusData}>
    //               <defs>
    //                 <filter
    //                   id="glow"
    //                   x="-50%"
    //                   y="-50%"
    //                   width="200%"
    //                   height="200%"
    //                 >
    //                   <feGaussianBlur stdDeviation="10" result="coloredBlur" />
    //                   <feMerge>
    //                     <feMergeNode in="coloredBlur" />
    //                     <feMergeNode in="SourceGraphic" />
    //                   </feMerge>
    //                 </filter>
    //               </defs>
    //               <CartesianGrid
    //                 stroke="hsl(var(--border))"
    //                 opacity={0.2}
    //                 vertical={false}
    //               />
    //               <XAxis
    //                 dataKey="month"
    //                 tickLine={false}
    //                 axisLine={false}
    //                 tickMargin={5}
    //               />
    //               <YAxis dataKey="focus" axisLine={false} tickMargin={10} />
    //               <ChartTooltip
    //                 cursor={{ stroke: "hsl(var(--border))" }}
    //                 content={<ChartTooltipContent />}
    //               />
    //               <Area
    //                 type="bump"
    //                 dataKey="focus"
    //                 stroke="white"
    //                 strokeWidth={3}
    //                 fill="transparent"
    //                 style={{ filter: "url(#glow)" }}
    //               />
    //             </AreaChart>
    //           </ChartContainer>
    //         </CardContent>
    //       </Card>
    //       <Card className="border-white/20 bg-transparent backdrop-blur-xl">
    //         <CardHeader>
    //           <CardTitle className="text-white text-center font-orbitron text-lg">
    //             Top Challenges and Suggestions
    //           </CardTitle>
    //         </CardHeader>
    //         <CardContent className="text-white/70 space-y-4">
    //           <div className="flex items-center gap-4 bg-white/5 px-4 py-3 rounded-lg">
    //             <div className="bg-blue-900/40 p-2 rounded-lg border border-white/20">
    //               <Clock className="text-white/50" size={20} />
    //             </div>
    //             <div className="space-y-1">
    //               <p>Difficulty with deadlines</p>
    //               <p className="text-xs">Focus: Time Management</p>
    //             </div>
    //           </div>
    //           <div className="flex items-center gap-4 bg-white/5 px-4 py-3 rounded-lg">
    //             <div className="bg-blue-900/40 p-2 rounded-lg border border-white/20">
    //               <Heart className="text-white/50" size={20} />
    //             </div>
    //             <div className="space-y-1">
    //               <p>High stress levels</p>
    //               <p className="text-xs">Focus: Stress Management</p>
    //             </div>
    //           </div>
    //           <div className="flex items-center gap-4 bg-white/5 px-4 py-3 rounded-lg">
    //             <div className="bg-blue-900/40 p-2 rounded-lg border border-white/20">
    //               <Eye className="text-white/50" size={20} />
    //             </div>
    //             <div className="space-y-1">
    //               <p>Lack of Focus in Mid-call</p>
    //               <p className="text-xs">
    //                 Focus: Maintain conversation mid-call
    //               </p>
    //             </div>
    //           </div>
    //         </CardContent>
    //       </Card>
    //     </div>
    //     <ProgressEngagement />
    //   </div>
    // </div>
    <div>
      <div className="flex justify-end p-4">
        <div className="text-white/80 mr-4">{user.email}</div>
        <Button onClick={() => signOut()} className="bg-white/5 text-white">
          Sign out
        </Button>
      </div>
      {/* existing dashboard UI... */}
    </div>
  );
}
