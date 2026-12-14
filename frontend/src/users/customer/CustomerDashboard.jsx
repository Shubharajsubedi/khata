
import React from "react";
import Navbar from "@/components/Reusable/Navbar";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import {
  Wallet,
  CreditCard,
  TrendingUp,
  CalendarDays,
  ArrowUpRight,
  ArrowDownLeft,
  Clock,
  Receipt,
  Plus,
} from "lucide-react";

const transactions = [
  {
    id: 1,
    shop: "ABC Grocery Store",
    date: "Dec 12, 2026",
    amount: "Rs. 2,500",
    status: "Due",
  },
  {
    id: 2,
    shop: "XYZ Hardware",
    date: "Dec 10, 2026",
    amount: "Rs. 1,500",
    status: "Paid",
  },
  {
    id: 3,
    shop: "ABC Grocery Store",
    date: "Dec 08, 2026",
    amount: "Rs. 3,000",
    status: "Due",
  },
];

const CustomerDashboard = () => {
  return (
    <div className="min-h-screen bg-slate-50">

      <Navbar role="customer" />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8">

        {/* Welcome section */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">
              Welcome back, Customer!
            </h1>
            <p className="text-slate-500 mt-2">
              Here's an overview of your Khata account.
            </p>
          </div>

          <Button className="w-fit">
            <Plus className="w-4 h-4 mr-2" />
            View My Khata
          </Button>
        </div>

        {/* Summary cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5 mb-8">

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-500">
                    Total Outstanding
                  </p>
                  <h2 className="text-2xl font-bold mt-2">
                    Rs. 5,500
                  </h2>
                  <p className="text-xs text-red-500 mt-2">
                    Amount you need to pay
                  </p>
                </div>
                <div className="bg-red-100 p-3 rounded-xl">
                  <Wallet className="w-6 h-6 text-red-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-500">
                    Total Borrowed
                  </p>
                  <h2 className="text-2xl font-bold mt-2">
                    Rs. 12,000
                  </h2>
                  <p className="text-xs text-slate-500 mt-2">
                    Total credit received
                  </p>
                </div>
                <div className="bg-blue-100 p-3 rounded-xl">
                  <TrendingUp className="w-6 h-6 text-blue-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-500">
                    Total Paid
                  </p>
                  <h2 className="text-2xl font-bold mt-2">
                    Rs. 6,500
                  </h2>
                  <p className="text-xs text-green-600 mt-2">
                    Successfully paid
                  </p>
                </div>
                <div className="bg-green-100 p-3 rounded-xl">
                  <CreditCard className="w-6 h-6 text-green-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-500">
                    Upcoming Payments
                  </p>
                  <h2 className="text-2xl font-bold mt-2">
                    2
                  </h2>
                  <p className="text-xs text-orange-600 mt-2">
                    Payments awaiting
                  </p>
                </div>
                <div className="bg-orange-100 p-3 rounded-xl">
                  <CalendarDays className="w-6 h-6 text-orange-600" />
                </div>
              </div>
            </CardContent>
          </Card>

        </div>

        {/* Main dashboard content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

          {/* Recent transactions */}
          <Card className="lg:col-span-2">
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle>Recent Transactions</CardTitle>
                <p className="text-sm text-slate-500 mt-1">
                  Your latest Khata activities
                </p>
              </div>

              <Button variant="outline" size="sm">
                View All
              </Button>
            </CardHeader>

            <CardContent>
              <div className="space-y-5">
                {transactions.map((transaction) => (
                  <div
                    key={transaction.id}
                    className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b last:border-0 pb-4 last:pb-0"
                  >
                    <div className="flex items-center gap-3">
                      <div className="bg-slate-100 p-3 rounded-full">
                        {transaction.status === "Paid" ? (
                          <ArrowDownLeft className="w-5 h-5 text-green-600" />
                        ) : (
                          <ArrowUpRight className="w-5 h-5 text-red-600" />
                        )}
                      </div>

                      <div>
                        <h3 className="font-medium text-sm">
                          {transaction.shop}
                        </h3>
                        <p className="text-xs text-slate-500 mt-1">
                          {transaction.date}
                        </p>
                      </div>
                    </div>

                    <div className="sm:text-right">
                      <p className="font-semibold text-sm">
                        {transaction.amount}
                      </p>

                      <Badge
                        variant={
                          transaction.status === "Paid"
                            ? "default"
                            : "destructive"
                        }
                        className="mt-1"
                      >
                        {transaction.status}
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Payment reminders */}
          <Card>
            <CardHeader>
              <CardTitle>Payment Reminders</CardTitle>
              <p className="text-sm text-slate-500">
                Your upcoming due dates
              </p>
            </CardHeader>

            <CardContent className="space-y-4">

              <div className="border rounded-xl p-4">
                <div className="flex items-center gap-2 text-orange-600 mb-3">
                  <Clock className="w-4 h-4" />
                  <span className="text-xs font-medium">
                    Upcoming payment
                  </span>
                </div>

                <h3 className="font-semibold">
                  ABC Grocery Store
                </h3>

                <p className="text-sm text-slate-500 mt-1">
                  Due: December 18, 2026
                </p>

                <p className="text-xl font-bold mt-3">
                  Rs. 2,500
                </p>
              </div>

              <div className="border rounded-xl p-4">
                <div className="flex items-center gap-2 text-red-600 mb-3">
                  <Clock className="w-4 h-4" />
                  <span className="text-xs font-medium">
                    Payment pending
                  </span>
                </div>

                <h3 className="font-semibold">
                  XYZ Hardware
                </h3>

                <p className="text-sm text-slate-500 mt-1">
                  Due: December 20, 2026
                </p>

                <p className="text-xl font-bold mt-3">
                  Rs. 3,000
                </p>
              </div>

              <Button variant="outline" className="w-full">
                <Receipt className="w-4 h-4 mr-2" />
                View Payment History
              </Button>

            </CardContent>
          </Card>

        </div>

      </main>
    </div>
  );
};

export default CustomerDashboard;
