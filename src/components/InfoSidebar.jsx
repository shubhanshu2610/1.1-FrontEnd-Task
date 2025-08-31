import React, { useState } from "react";
import { ChevronsRight, ChevronsLeft, Phone, AudioLines } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";
import { Droplet, Filter, Ban, Waves } from "lucide-react"

export default function InfoSidebar() {
  const [isOpen, setIsOpen] = useState(true);

  return (
    <div className="flex min-h-screen bg-gray-100">
      {/* Info Sidebar */}
<div className={`bg-white min-h-screen shadow-lg transition-all duration-300 relative ${isOpen ? "w-90" : "w-0"}`}>

        {isOpen && (
          <div className="p-4">
            {/* User Information */}
            <div className="flex items-center gap-4">
              <img
                src="/Avatar.png"
                alt="User"
                className="rounded-full w-12 h-12"
              />
              <div>
                <h2 className="text-lg font-semibold text-gray-900 ">
                  Yogesh Kolate
                </h2>
                <p className="text-xs font-semibold text-gray-500">Agent</p>
                <p className="text-xs text-gray-500">
                  yogesh.kolate@1point1.in
                </p>
              </div>
            </div>
            <hr className="mt-3 border-gray-300 border-opacity-60 rounded-lg" />
            {/* Dialer Section */}
            <h3 className="pt-4 font-semibold text-gray-800 text-lg ">
              Dialer
            </h3>
            <div className="mt-4 space-y-3">
              <div>
                <label className="block text-sm font-medium mb-2 ">Name</label>
                <input
                  type="text"
                  placeholder="John Doe"
                  className="w-full py-2.5 px-5 mt-1 border border-gray-300 border-opacity-60 bg-cyan-50 rounded-xl text-sm"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">
                  Phone Number
                </label>
                <input
                  type="text"
                  placeholder="+91 999 999 9999"
                  className="w-full py-2.5 px-5 text-sm mt-1 border border-gray-300 border-opacity-60 bg-cyan-50 rounded-xl"
                />
              </div>

              <button className="w-full mt-3 bg-blue-500 text-white py-2 rounded-md hover:bg-blue-600 flex items-center justify-center ">
                <Phone
                  fill="currentColor"
                  strokeWidth={0}
                  className="mr-2"
                  size={18}
                />
                Call
              </button>
            </div>

            {/* Report Section */}
            <div className="border border-gray-300 rounded-lg border-opacity-30 mt-4 ">
              <div className="flex items-center bg-[#EEF3F6] p-2">
                <AudioLines color="#4094F7" size={18} />
                <h3 className=" font-semibold pl-2 text-lg">Report</h3>
              </div>
                     <Tabs defaultValue="today" className="w-full mt-2">
          {/* Tabs Header */}
          <TabsList className="w-full grid grid-cols-3 rounded-lg bg-gray-100 p-1">
            <TabsTrigger value="today" className="data-[state=active]:bg-white rounded-md">
              Today
            </TabsTrigger>
            <TabsTrigger value="weekly" className="data-[state=active]:bg-white rounded-md">
              Weekly
            </TabsTrigger>
            <TabsTrigger value="monthly" className="data-[state=active]:bg-white rounded-md">
              Monthly
            </TabsTrigger>
          </TabsList>

          {/* Today Content */}
          <TabsContent value="today" className="p-3 space-y-4">
            {/* Total Calls */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Droplet className="h-5 w-5 text-blue-400" />
                <h1 className="text-sm font-medium">Total Calls</h1>
              </div>
              <p className="font-medium">80</p>
            </div>
            <hr />

            {/* Selections */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Filter className="h-5 w-5 text-purple-500" />
                <h1 className="text-sm font-medium text-black/60 pr-5">Selections</h1>
              </div>
              <div className="flex items-center gap-3 w-2/3">
                <Progress value={50} className="h-2 bg-gray-200" indicatorClassName="bg-purple-500"/>
                <p className="font-medium text-sm">50</p>
              </div>
            </div>

            {/* Rejections */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Ban className="h-5 w-5 text-pink-500" />
                <h1 className="text-sm font-medium text-black/60 pr-5">Rejections</h1>
              </div>
              <div className="flex items-center gap-3 w-2/3">
                <Progress value={20} className="h-2 bg-gray-200" indicatorClassName="bg-pink-500"/>
                <p className="font-medium text-sm">20</p>
              </div>
            </div>

            {/* Not Connected */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Waves className="h-5 w-5 text-orange-500" />
                <h1 className="text-sm font-medium text-black/60 ">Not Connected</h1>
              </div>
              <div className="flex items-center gap-3 w-2/3">
                <Progress value={10} className="h-2 bg-gray-200" indicatorColor="bg-orange-500"/>
                <p className="font-medium text-sm">10</p>
              </div>
            </div>
          </TabsContent>
        </Tabs>
            </div>
          </div>
        )}
        {/* Toggle Button (Right side) */}
        <button
          className="absolute -right-3 top-5 bg-white rounded-full p-2 shadow  transition border-[#E7E8E9]"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <ChevronsLeft size={16} /> : <ChevronsRight size={16} />}
        </button>
      </div>
    </div>
  );
}
