import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useTheme } from "@/components/theme-provider"
import { Bell, Globe, Shield, Palette, Save, Check } from "lucide-react"

export function SettingsPage() {
    const { theme, setTheme } = useTheme()
    const [saved, setSaved] = useState(false)
    const [settings, setSettings] = useState({
        notifications: true,
        emailAlerts: false,
        autoRefresh: true,
        refreshInterval: "30",
        timezone: "UTC",
        dataRetention: "90",
        twoFactor: false,
        apiLogging: true
    })

    const handleSave = () => {
        setSaved(true)
        setTimeout(() => setSaved(false), 2000)
    }

    const updateSetting = (key: string, value: any) => {
        setSettings(prev => ({ ...prev, [key]: value }))
    }

    return (
        <div className="space-y-6 max-w-4xl mx-auto">
            <div>
                <h1 className="text-2xl font-bold">Settings</h1>
                <p className="text-muted-foreground">Manage your dashboard preferences and configurations.</p>
            </div>

            <div className="grid gap-6">
                {/* Appearance */}
                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <Palette className="h-5 w-5" />
                            Appearance
                        </CardTitle>
                        <CardDescription>Customize how the dashboard looks</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="flex items-center justify-between">
                            <div>
                                <Label>Theme</Label>
                                <p className="text-sm text-muted-foreground">Select your preferred color scheme</p>
                            </div>
                            <Select value={theme} onValueChange={(v: any) => setTheme(v)}>
                                <SelectTrigger className="w-32">
                                    <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="light">Light</SelectItem>
                                    <SelectItem value="dark">Dark</SelectItem>
                                    <SelectItem value="system">System</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                    </CardContent>
                </Card>

                {/* Notifications */}
                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <Bell className="h-5 w-5" />
                            Notifications
                        </CardTitle>
                        <CardDescription>Configure alert preferences</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="flex items-center justify-between">
                            <div>
                                <Label>Push Notifications</Label>
                                <p className="text-sm text-muted-foreground">Receive in-app notifications</p>
                            </div>
                            <Switch checked={settings.notifications} onCheckedChange={(v) => updateSetting("notifications", v)} />
                        </div>
                        <div className="flex items-center justify-between">
                            <div>
                                <Label>Email Alerts</Label>
                                <p className="text-sm text-muted-foreground">Get critical alerts via email</p>
                            </div>
                            <Switch checked={settings.emailAlerts} onCheckedChange={(v) => updateSetting("emailAlerts", v)} />
                        </div>
                    </CardContent>
                </Card>

                {/* Data & Sync */}
                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <Globe className="h-5 w-5" />
                            Data & Sync
                        </CardTitle>
                        <CardDescription>Control data refresh and storage</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="flex items-center justify-between">
                            <div>
                                <Label>Auto Refresh</Label>
                                <p className="text-sm text-muted-foreground">Automatically update dashboard data</p>
                            </div>
                            <Switch checked={settings.autoRefresh} onCheckedChange={(v) => updateSetting("autoRefresh", v)} />
                        </div>
                        <div className="flex items-center justify-between">
                            <div>
                                <Label>Refresh Interval</Label>
                                <p className="text-sm text-muted-foreground">How often to fetch new data</p>
                            </div>
                            <Select value={settings.refreshInterval} onValueChange={(v) => updateSetting("refreshInterval", v)}>
                                <SelectTrigger className="w-32">
                                    <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="10">10 seconds</SelectItem>
                                    <SelectItem value="30">30 seconds</SelectItem>
                                    <SelectItem value="60">1 minute</SelectItem>
                                    <SelectItem value="300">5 minutes</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                        <div className="flex items-center justify-between">
                            <div>
                                <Label>Data Retention</Label>
                                <p className="text-sm text-muted-foreground">How long to keep historical data</p>
                            </div>
                            <Select value={settings.dataRetention} onValueChange={(v) => updateSetting("dataRetention", v)}>
                                <SelectTrigger className="w-32">
                                    <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="30">30 days</SelectItem>
                                    <SelectItem value="90">90 days</SelectItem>
                                    <SelectItem value="180">180 days</SelectItem>
                                    <SelectItem value="365">1 year</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                    </CardContent>
                </Card>

                {/* Security */}
                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <Shield className="h-5 w-5" />
                            Security
                        </CardTitle>
                        <CardDescription>Manage security settings</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="flex items-center justify-between">
                            <div>
                                <Label>Two-Factor Authentication</Label>
                                <p className="text-sm text-muted-foreground">Add an extra layer of security</p>
                            </div>
                            <Switch checked={settings.twoFactor} onCheckedChange={(v) => updateSetting("twoFactor", v)} />
                        </div>
                        <div className="flex items-center justify-between">
                            <div>
                                <Label>API Request Logging</Label>
                                <p className="text-sm text-muted-foreground">Log all API requests for auditing</p>
                            </div>
                            <Switch checked={settings.apiLogging} onCheckedChange={(v) => updateSetting("apiLogging", v)} />
                        </div>
                    </CardContent>
                </Card>
            </div>

            {/* Save Button */}
            <div className="flex justify-end">
                <Button onClick={handleSave} className="gap-2">
                    {saved ? <Check className="h-4 w-4" /> : <Save className="h-4 w-4" />}
                    {saved ? "Saved!" : "Save Changes"}
                </Button>
            </div>
        </div>
    )
}
