"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"

export function ProfileNotifications() {
  const [notifications, setNotifications] = useState({
    emailOrders: true,
    emailNewArrivals: true,
    emailPromotions: false,
    emailNewsletter: true,
    pushOrders: true,
    pushMessages: true,
    smsOrders: false,
  })

  const handleToggle = (key: keyof typeof notifications) => {
    setNotifications({ ...notifications, [key]: !notifications[key] })
  }

  return (
    <div className="space-y-6">
      {/* Email Notifications */}
      <Card className="border-border">
        <CardHeader>
          <CardTitle>Email Notifications</CardTitle>
          <CardDescription>Choose what emails you want to receive</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center gap-3">
            <Checkbox
              id="emailOrders"
              checked={notifications.emailOrders}
              onCheckedChange={() => handleToggle("emailOrders")}
            />
            <Label htmlFor="emailOrders" className="cursor-pointer">
              <span className="font-medium">Order Updates</span>
              <p className="text-sm text-muted-foreground">Get notified about your order status</p>
            </Label>
          </div>

          <div className="flex items-center gap-3">
            <Checkbox
              id="emailNewArrivals"
              checked={notifications.emailNewArrivals}
              onCheckedChange={() => handleToggle("emailNewArrivals")}
            />
            <Label htmlFor="emailNewArrivals" className="cursor-pointer">
              <span className="font-medium">New Arrivals</span>
              <p className="text-sm text-muted-foreground">Be the first to know about new items</p>
            </Label>
          </div>

          <div className="flex items-center gap-3">
            <Checkbox
              id="emailPromotions"
              checked={notifications.emailPromotions}
              onCheckedChange={() => handleToggle("emailPromotions")}
            />
            <Label htmlFor="emailPromotions" className="cursor-pointer">
              <span className="font-medium">Promotions & Offers</span>
              <p className="text-sm text-muted-foreground">Receive exclusive deals and discounts</p>
            </Label>
          </div>

          <div className="flex items-center gap-3">
            <Checkbox
              id="emailNewsletter"
              checked={notifications.emailNewsletter}
              onCheckedChange={() => handleToggle("emailNewsletter")}
            />
            <Label htmlFor="emailNewsletter" className="cursor-pointer">
              <span className="font-medium">Newsletter</span>
              <p className="text-sm text-muted-foreground">Weekly collecting tips and stories</p>
            </Label>
          </div>
        </CardContent>
      </Card>

      {/* Push Notifications */}
      <Card className="border-border">
        <CardHeader>
          <CardTitle>Push Notifications</CardTitle>
          <CardDescription>Manage browser and app notifications</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center gap-3">
            <Checkbox
              id="pushOrders"
              checked={notifications.pushOrders}
              onCheckedChange={() => handleToggle("pushOrders")}
            />
            <Label htmlFor="pushOrders" className="cursor-pointer">
              <span className="font-medium">Order Notifications</span>
              <p className="text-sm text-muted-foreground">Real-time order updates</p>
            </Label>
          </div>

          <div className="flex items-center gap-3">
            <Checkbox
              id="pushMessages"
              checked={notifications.pushMessages}
              onCheckedChange={() => handleToggle("pushMessages")}
            />
            <Label htmlFor="pushMessages" className="cursor-pointer">
              <span className="font-medium">Messages</span>
              <p className="text-sm text-muted-foreground">Seller and support messages</p>
            </Label>
          </div>
        </CardContent>
      </Card>

      {/* SMS Notifications */}
      <Card className="border-border">
        <CardHeader>
          <CardTitle>SMS Notifications</CardTitle>
          <CardDescription>Text message alerts for important updates</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center gap-3">
            <Checkbox
              id="smsOrders"
              checked={notifications.smsOrders}
              onCheckedChange={() => handleToggle("smsOrders")}
            />
            <Label htmlFor="smsOrders" className="cursor-pointer">
              <span className="font-medium">Order Alerts</span>
              <p className="text-sm text-muted-foreground">Critical order updates via SMS</p>
            </Label>
          </div>
        </CardContent>
      </Card>

      {/* Save Button */}
      <div className="flex justify-end">
        <Button>Save Preferences</Button>
      </div>
    </div>
  )
}
