import React from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Search,
  SlidersHorizontal,
  Share2,
  ListFilter,
  Copy,
} from "lucide-react";

const orders = [
  {
    name: "Emily Johnson",
    date: "20/09/2025 - 8:30 pm",
    type: "Home Delivery",
    tracking: "UA-78965412-1",
    total: "$850,621",
    action: "Completed",
    status: "Completed",
  },
  {
    name: "Liam Wilson",
    date: "20/09/2025 - 5:22 pm",
    type: "Pick Up",
    tracking: "UA-78965412-1",
    total: "$850,621",
    action: "Pending",
    status: "Pending",
  },
  {
    name: "Olivia Smith",
    date: "20/09/2025 - 7:50 pm",
    type: "Home Delivery",
    tracking: "UA-78965412-1",
    total: "$850,621",
    action: "In-Progress",
    status: "In-Progress",
  },
];

export default function OrdersTable() {
  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-xl font-semibold">Customer Orders</h1>
        <div className="flex flex-wrap gap-4 items-center">
          <div className="relative">
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
            <Input
              placeholder="Search by ID / Name"
              className="pl-10 pr-30 py-2 rounded-full border border-gray-300 text-sm"
            />
          </div>
          <Button
            variant="outline"
            className="rounded-full px-4 py-2 flex items-center gap-2"
          >
            <SlidersHorizontal className="h-4 w-4" /> Filter
          </Button>
          <Button
            variant="outline"
            className="rounded-full px-4 py-2 flex items-center gap-2"
          >
            <Share2 className="h-4 w-4" /> Share
          </Button>
          <Select>
            <SelectTrigger className="rounded-full px-4 py-2 border-gray-300">
              <SelectValue placeholder="Bulk action" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="delete">Delete</SelectItem>
              <SelectItem value="export">Export</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <Card className="overflow-x-auto rounded-t-none p-0">
        <table className="min-w-full text-sm text-left">
          <thead className="bg-gray-200 text-gray-600">
            <tr>
              <th className="p-4">
                <input type="checkbox" className="p-5" />
              </th>
              {headerTitles.map((header) => (
                <th key={header.key} className=" whitespace-nowrap">
                  <Button
                    variant="none"
                    className="cursor-pointer text-gray-600 hover:text-gray-900"
                  >
                    {header.label}
                    <ListFilter className="w-4 h-4" />
                  </Button>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {orders.map((order, index) => (
              <tr key={index} className="border-b hover:bg-gray-50">
                <td className="p-4">
                  <input type="checkbox" />
                </td>
                <td className="p-4">{order.name}</td>
                <td className="p-4">{order.date}</td>
                <td className="p-4">{order.type}</td>
                <td className="p-4">
                  <div className="flex gap-2 items-center">
                    {order.tracking}
                    <Button
                      variant="ghost"
                      size="icon"
                      className="p-0 h-auto w-auto"
                    >
                      <Copy className="size-4 text-gray-400" />
                    </Button>
                  </div>
                </td>
                <td className="p-4">{order.total}</td>
                <td className="p-4">
                  <Select defaultValue={order.action.toLowerCase()}>
                    <SelectTrigger className="w-32">
                      <SelectValue placeholder="Action" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="completed">Completed</SelectItem>
                      <SelectItem value="pending">Pending</SelectItem>
                      <SelectItem value="in-progress">In-Progress</SelectItem>
                    </SelectContent>
                  </Select>
                </td>
                <td className="p-4">
                  <span
                    className={`px-2 py-1 rounded-full text-xs font-medium ${
                      order.status === "Completed"
                        ? "bg-green-100 text-green-600"
                        : order.status === "Pending"
                        ? "bg-red-100 text-red-600"
                        : "bg-blue-100 text-blue-600"
                    }`}
                  >
                    {order.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className="flex justify-between items-center p-4 text-sm text-gray-500">
          <div className="flex items-center gap-2">
            <Select defaultValue="10">
              <SelectTrigger className="w-20">
                <SelectValue placeholder="Rows" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="10">10</SelectItem>
                <SelectItem value="25">25</SelectItem>
              </SelectContent>
            </Select>
            <span>items per page</span>
            <span>1-9 of 600 items</span>
          </div>
          <div className="flex items-center gap-2">
            <Select defaultValue="1">
              <SelectTrigger className="w-16">
                <SelectValue placeholder="Page" />
              </SelectTrigger>
              <SelectContent>
                {Array.from({ length: 67 }, (_, i) => (
                  <SelectItem key={i + 1} value={(i + 1).toString()}>
                    {i + 1}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <span>of 67</span>
            <Button variant="outline" className="px-3 py-1 rounded-full">
              Previous
            </Button>
            <Button variant="outline" className="px-3 py-1 rounded-full">
              Next
            </Button>
          </div>
        </div>
      </Card>
    </div>
  );
}

const headerTitles = [
  { label: "Customer Name", key: "name" },
  { label: "Order Date", key: "date" },
  { label: "Order Type", key: "type" },
  { label: "Tracking ID", key: "tracking" },
  { label: "Order Total", key: "total" },
  { label: "Action", key: "action" },
  { label: "Status", key: "status" },
];
