"use client";

import { useState, useEffect } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Loader2 } from "lucide-react";

type SettingsState = Record<string, string>;

export default function LandingPageSettings() {
  const [settings, setSettings] = useState<SettingsState>({});
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    async function loadCurrent() {
      try {
        const res = await fetch("/api/admin/settings");
        if (!res.ok) throw new Error("Failed to load");
        const data = await res.json() as { key: string; value: string }[];
        const map: SettingsState = {};
        data.forEach(item => {
          map[item.key] = item.value;
        });
        setSettings(map);
      } catch {
        toast.error("Failed to load settings.");
      } finally {
        setLoading(false);
      }
    }
    loadCurrent();
  }, []);

  const handleChange = (key: string, value: string) => {
    setSettings(prev => ({ ...prev, [key]: value }));
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      const res = await fetch("/api/admin/settings/bulk", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ settings }),
      });
      if (!res.ok) throw new Error("Save failed");
      toast.success("Landing page settings saved!");
    } catch {
      toast.error("Save failed. Please try again.");
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <div className="flex justify-center p-8"><Loader2 className="animate-spin" /></div>;

  const renderInput = (key: string, label: string) => (
    <div className="space-y-1">
      <Label>{label}</Label>
      <Input value={settings[key] || ""} onChange={e => handleChange(key, e.target.value)} />
    </div>
  );

  const renderTextarea = (key: string, label: string) => (
    <div className="space-y-1">
      <Label>{label}</Label>
      <Textarea value={settings[key] || ""} onChange={e => handleChange(key, e.target.value)} />
    </div>
  );

  return (
    <div className="pb-24">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold">Landing Page Settings</h1>
          <p className="text-sm text-muted-foreground">Manage text for all sections on the homepage.</p>
        </div>
        <Button onClick={handleSave} disabled={saving}>
          {saving && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
          Save Changes
        </Button>
      </div>

      <div className="grid gap-6">
        <Card>
          <CardHeader><CardTitle>Section 1 & 2: Top Bar & Navbar</CardTitle></CardHeader>
          <CardContent className="grid gap-4 sm:grid-cols-2">
            {renderInput("sticky_text", "Sticky Top Bar Text")}
            {renderInput("navbar_cta", "Navbar Button Text")}
          </CardContent>
        </Card>

        <Card>
          <CardHeader><CardTitle>Section 3: Hero Section</CardTitle></CardHeader>
          <CardContent className="grid gap-4">
            <div className="grid sm:grid-cols-2 gap-4">
              {renderInput("hero_badge", "Hero Badge (Pill)")}
              {renderInput("hero_cta", "Primary CTA Button")}
              {renderInput("hero_micro_text", "Text below CTA")}
            </div>
            {renderTextarea("hero_h1", "Main Headline (H1)")}
            {renderTextarea("hero_subheadline", "Subheadline")}
          </CardContent>
        </Card>

        <Card>
          <CardHeader><CardTitle>Section 4: Social Proof Stats</CardTitle></CardHeader>
          <CardContent className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="space-y-2 border p-3 rounded-md">
              {renderInput("proof_1_value", "Stat 1 Value")}
              {renderInput("proof_1_label", "Stat 1 Label")}
            </div>
            <div className="space-y-2 border p-3 rounded-md">
              {renderInput("proof_2_value", "Stat 2 Value")}
              {renderInput("proof_2_label", "Stat 2 Label")}
            </div>
            <div className="space-y-2 border p-3 rounded-md">
              {renderInput("proof_3_value", "Stat 3 Value")}
              {renderInput("proof_3_label", "Stat 3 Label")}
            </div>
            <div className="space-y-2 border p-3 rounded-md">
              {renderInput("proof_4_value", "Stat 4 Value")}
              {renderInput("proof_4_label", "Stat 4 Label")}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader><CardTitle>Section 5: Pain Section</CardTitle></CardHeader>
          <CardContent className="grid gap-4">
            {renderInput("pain_h2", "Section Heading (H2)")}
            <div className="grid sm:grid-cols-2 gap-4">
              {renderInput("pain_callout_big", "Callout Box - Big Text")}
              {renderInput("pain_callout_small", "Callout Box - Small Text")}
            </div>
            {renderTextarea("pain_body", "Body Paragraph")}
            {renderInput("pain_rhetorical", "Rhetorical Question Text")}
          </CardContent>
        </Card>

        <Card>
          <CardHeader><CardTitle>Section 6: Solutions</CardTitle></CardHeader>
          <CardContent className="grid gap-4">
            <div className="grid sm:grid-cols-2 gap-4">
              {renderInput("solution_h2", "Section Heading (H2)")}
              {renderInput("solution_subtext", "Subheading text")}
            </div>
            <p className="text-sm text-muted-foreground">Note: Solution cards text is hardcoded per the brief. Let me know if you need these editable.</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader><CardTitle>Section 7: How it Works</CardTitle></CardHeader>
          <CardContent className="grid gap-4">
            {renderInput("how_it_works_h2", "Section Heading (H2)")}
            <div className="grid gap-4 border p-4 rounded-md">
              {renderInput("how_it_works_step1_title", "Step 1 Title")}
              {renderTextarea("how_it_works_step1_desc", "Step 1 Description")}
            </div>
            <div className="grid gap-4 border p-4 rounded-md">
              {renderInput("how_it_works_step2_title", "Step 2 Title")}
              {renderTextarea("how_it_works_step2_desc", "Step 2 Description")}
            </div>
            <div className="grid gap-4 border p-4 rounded-md">
              {renderInput("how_it_works_step3_title", "Step 3 Title")}
              {renderTextarea("how_it_works_step3_desc", "Step 3 Description")}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader><CardTitle>Section 8 & 9: Testimonials & FAQ</CardTitle></CardHeader>
          <CardContent className="grid sm:grid-cols-2 gap-4">
            {renderInput("testimonials_h2", "Testimonials Heading (H2)")}
            {renderInput("faq_h2", "FAQ Heading (H2)")}
          </CardContent>
        </Card>

        <Card>
          <CardHeader><CardTitle>Section 10: Final CTA</CardTitle></CardHeader>
          <CardContent className="grid gap-4">
            {renderInput("final_h2", "Final CTA Heading (H2)")}
            {renderInput("final_subtext", "Final Subtext")}
            <div className="grid sm:grid-cols-3 gap-4 border p-3 rounded-md">
              {renderInput("final_usp_1", "USP Item 1")}
              {renderInput("final_usp_2", "USP Item 2")}
              {renderInput("final_usp_3", "USP Item 3")}
            </div>
            <div className="grid sm:grid-cols-2 gap-4">
              {renderInput("final_cta", "CTA Button Text")}
              {renderInput("final_micro_text", "Micro text below button")}
            </div>
          </CardContent>
        </Card>
      </div>
      
      <div className="fixed bottom-0 left-0 md:left-64 right-0 p-4 bg-background border-t flex justify-end z-10">
        <Button size="lg" onClick={handleSave} disabled={saving}>
          {saving && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
          Save Landing Page Settings
        </Button>
      </div>
    </div>
  );
}
