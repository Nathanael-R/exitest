import PopupUI from "@/components/admin-dashboard/popup-ui";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { CirclePlus, Crown, Search } from "lucide-react";

interface StudentProps {
  name: string;
  pro: boolean;
  sessions: number;
  lastActive: string;
}

export default function ViewStudentsDashboard() {
  const studentData: StudentProps[] = [
    {
      name: "John Doe",
      pro: true,
      sessions: 15,
      lastActive: "2024-10-01",
    },
    {
      name: "Kate Winston",
      pro: true,
      sessions: 10,
      lastActive: "2024-7-11",
    },
    {
      name: "Malik Townsend",
      pro: false,
      sessions: 12,
      lastActive: "2024-10-01",
    },
    {
      name: "Mary Sue",
      pro: false,
      sessions: 20,
      lastActive: "2024-10-01",
    },
    {
      name: "Troy Sivan",
      pro: true,
      sessions: 12,
      lastActive: "2024-10-01",
    },
    {
      name: "Kane Townsend",
      pro: false,
      sessions: 12,
      lastActive: "2024-10-01",
    },
  ];
  return (
    <div className="w-full bg-black/70  bg-blend-overlay text-white bg-[url('/admin-dash-bg.png')] bg-cover bg-center bg-no-repeat">
      <div className="mx-auto w-full max-w-8xl border border-white/30 rounded-4xl px-4 py-6 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          <div className="text-lg font-semibold tracking-wider font-orbitron">
            EXIDEUS
          </div>
          <div className="flex gap-3">
            <div className="relative">
              <Input
                type="text"
                placeholder="Search"
                className="peer block w-full rounded-full border py-[9px] pr-5 text-sm"
              />
              <Search className="pointer-events-none absolute right-3 top-1/2 h-[18px] w-[18px] -translate-y-1/2" />
            </div>
            <PopupUI />
          </div>
        </div>
        <Card className="mt-5 border-white/10 bg-transparent backdrop-blur-xl px-5 flex-row justify-between items-center">
          <div className="">
            <p className="text-white text-3xl font-zendot">Total Students</p>
            <p className="text-white">120 Students found</p>
          </div>
          <div className="flex items-center gap-3">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button className="bg-white/5 border border-white/20 text-white rounded-full px-6">
                  <CirclePlus />
                  Level
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent
                className="py-2 px-4 bg-black border-0 rounded-xl w-56 flex flex-col *:bg-black"
                align="end"
              >
                <DropdownMenuLabel className="text-white px-0 py-3">
                  Growth Level
                </DropdownMenuLabel>
                <Separator className="h-1 w-full !bg-white/30" />
                <Button className="rounded-none w-full flex justify-start px-0">
                  Level
                </Button>
                <Button className="rounded-none w-full flex justify-start px-0">
                  Confidence
                </Button>
                <Button className="rounded-none w-full flex justify-start px-0">
                  Date Joined
                </Button>
                <Button className="rounded-none w-full flex justify-start px-0">
                  Last Seen
                </Button>
              </DropdownMenuContent>
            </DropdownMenu>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button className="bg-white/5 border border-white/20 text-white rounded-full px-6">
                  <CirclePlus />
                  Confidence
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent
                className="py-2 px-4 bg-black border-0 rounded-xl w-56 flex flex-col *:bg-black"
                align="end"
              >
                <DropdownMenuLabel className="text-white px-0 py-3">
                  Confidence
                </DropdownMenuLabel>
                <Separator className="h-1 w-full !bg-white/30" />
                <Button className="rounded-none w-full flex justify-start px-0">
                  0 - 19
                </Button>
                <Button className="rounded-none w-full flex justify-start px-0">
                  20 - 39
                </Button>
                <Button className="rounded-none w-full flex justify-start px-0">
                  40 - 59
                </Button>
                <Button className="rounded-none w-full flex justify-start px-0">
                  60 - 79
                </Button>
                <Button className="rounded-none w-full flex justify-start px-0">
                  80 - 100
                </Button>
              </DropdownMenuContent>
            </DropdownMenu>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button className="bg-white/5 border border-white/20 text-white rounded-full px-6">
                  <CirclePlus />
                  Date Joined
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent
                className="py-2 px-4 bg-black border-0 rounded-xl w-56 flex flex-col *:bg-black"
                align="end"
              >
                <DropdownMenuLabel className="text-white px-0 py-3">
                  Date Joined
                </DropdownMenuLabel>
                <Separator className="h-1 w-full !bg-white/30" />
                <Button className="rounded-none w-full flex justify-start px-0">
                  Today
                </Button>
                <Button className="rounded-none w-full flex justify-start px-0">
                  Yesterday
                </Button>
                <Button className="rounded-none w-full flex justify-start px-0">
                  Last 7 days
                </Button>
                <Button className="rounded-none w-full flex justify-start px-0">
                  Last 30 days
                </Button>
                <Button className="rounded-none w-full flex justify-start px-0">
                  Last 90 days
                </Button>
                <Button className="rounded-none w-full flex justify-start px-0">
                  Last 12 months
                </Button>
                <Separator className="h-1 w-full !bg-white/30 my-3" />
                <Button className="rounded-none w-full flex justify-start px-0">
                  Custom
                </Button>
              </DropdownMenuContent>
            </DropdownMenu>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button className="bg-white/5 border border-white/20 text-white rounded-full px-6">
                  <CirclePlus />
                  Last Seen
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent
                className="py-2 px-4 bg-black border-0 rounded-xl w-56 flex flex-col *:bg-black"
                align="end"
              >
                <DropdownMenuLabel className="text-white px-0 py-3">
                  Last seen active
                </DropdownMenuLabel>
                <Separator className="h-1 w-full !bg-white/30" />
                <Button className="rounded-none w-full flex justify-start px-0">
                  Any time
                </Button>
                <Button className="rounded-none w-full flex justify-start px-0">
                  Last 24 hours
                </Button>
                <Button className="rounded-none w-full flex justify-start px-0">
                  Last 7 days
                </Button>
                <Button className="rounded-none w-full flex justify-start px-0">
                  Last 30 days
                </Button>
                <Button className="rounded-none w-full flex justify-start px-0">
                  Last 90 days
                </Button>
                <Button className="rounded-none w-full flex justify-start px-0">
                  Last 12 months
                </Button>
                <Button className="rounded-none w-full flex justify-start px-0">
                  More than 12 months ago
                </Button>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </Card>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-10 mt-6">
          {studentData.map((student, index) => (
            <Card
              key={index}
              className="border-white/10 bg-white/5 backdrop-blur-md rounded-xl"
            >
              <div className="w-full bg-blue-400 min-h-60" />
              <div className="w-full space-y-3 px-4">
                <div className="flex items-center justify-between">
                  <div className="text-xl font-semibold text-white">
                    {student.name}
                  </div>
                  {student.pro && (
                    <div className="text-xs text-amber-500 p-2 rounded-md font-medium flex items-center gap-2 border bg-black/30 border-amber-500">
                      <Crown size={17} />
                      <p>Pro User</p>
                    </div>
                  )}
                </div>
                <div className="text-sm text-white flex justify-between">
                  <p>Sessions:</p>
                  <p>{student.sessions}</p>
                </div>
                <div className="text-sm text-white flex justify-between">
                  <p>Last Active: </p>
                  <p>{student.lastActive}</p>
                </div>
                <button
                  type="button"
                  className="btn-chamfer btn-theme-cyan w-full"
                >
                  <span className="btn-chamfer-inner">View Insight</span>
                </button>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
