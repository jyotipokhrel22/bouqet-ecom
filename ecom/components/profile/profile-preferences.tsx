"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"

export function ProfilePreferences() {
  const [preferences, setPreferences] = useState({
    currency: "USD",
    language: "en",
    theme: "light",
    showPriceHistory: true,
    showRecommendations: true,
  })

  return (
    <div className="space-y-6">
      {/* Display Preferences */}
      <Card className="border-border">
        <CardHeader>
          <CardTitle>Display Preferences</CardTitle>
          <CardDescription>Customize how you view the site</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">Currency</label>
            <Select
              value={preferences.currency}
              onValueChange={(value) => setPreferences({ ...preferences, currency: value })}
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="USD">US Dollar (USD)</SelectItem>
                <SelectItem value="EUR">Euro (EUR)</SelectItem>
                <SelectItem value="GBP">British Pound (GBP)</SelectItem>
                <SelectItem value="CAD">Canadian Dollar (CAD)</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div>
            <label className="block text-sm font-medium text-foreground mb-2">Language</label>
            <Select
              value={preferences.language}
              onValueChange={(value) => setPreferences({ ...preferences, language: value })}
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="en">English</SelectItem>
                <SelectItem value="es">Spanish</SelectItem>
                <SelectItem value="fr">French</SelectItem>
                <SelectItem value="de">German</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div>
            <label className="block text-sm font-medium text-foreground mb-2">Theme</label>
            <Select
              value={preferences.theme}
              onValueChange={(value) => setPreferences({ ...preferences, theme: value })}
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="light">Light</SelectItem>
                <SelectItem value="dark">Dark</SelectItem>
                <SelectItem value="auto">Auto (System)</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Content Preferences */}
      <Card className="border-border">
        <CardHeader>
          <CardTitle>Content Preferences</CardTitle>
          <CardDescription>Control what content you see</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center gap-3">
            <Checkbox
              id="priceHistory"
              checked={preferences.showPriceHistory}
              onCheckedChange={(checked) => setPreferences({ ...preferences, showPriceHistory: checked as boolean })}
            />
            <Label htmlFor="priceHistory" className="cursor-pointer">
              <span className="font-medium">Show Price History</span>
              <p className="text-sm text-muted-foreground">Display price trends for items</p>
            </Label>
          </div>

          <div className="flex items-center gap-3">
            <Checkbox
              id="recommendations"
              checked={preferences.showRecommendations}
              onCheckedChange={(checked) => setPreferences({ ...preferences, showRecommendations: checked as boolean })}
            />
            <Label htmlFor="recommendations" className="cursor-pointer">
              <span className="font-medium">Show Recommendations</span>
              <p className="text-sm text-muted-foreground">Personalized item suggestions</p>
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
