import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export default function JobForm({ job, onSubmit, onCancel }) {
  const [formData, setFormData] = useState(job || {
    job_name: "",
    location: "",
    bureau: "",
    required_staff: 1,
    start_time: "",
    end_time: "",
    days: [],
    description: "",
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
  };

  const handleChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleDayToggle = (day) => {
    setFormData(prev => {
      const days = prev.days || [];
      if (days.includes(day)) {
        return { ...prev, days: days.filter(d => d !== day) };
      } else {
        return { ...prev, days: [...days, day] };
      }
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid md:grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="job_name">仕事名 <span className="text-red-500">*</span></Label>
          <Input
            id="job_name"
            value={formData.job_name}
            onChange={(e) => handleChange('job_name', e.target.value)}
            placeholder="例: 正門テント運営"
            required
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="location">場所</Label>
          <Input
            id="location"
            value={formData.location}
            onChange={(e) => handleChange('location', e.target.value)}
            placeholder="例: 正門前"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="bureau">担当局 <span className="text-red-500">*</span></Label>
          <Select value={formData.bureau} onValueChange={(v) => handleChange('bureau', v)} required>
            <SelectTrigger>
              <SelectValue placeholder="選択してください" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="執行">執行</SelectItem>
              <SelectItem value="事務">事務</SelectItem>
              <SelectItem value="広報">広報</SelectItem>
              <SelectItem value="施設">施設</SelectItem>
              <SelectItem value="企画">企画</SelectItem>
              <SelectItem value="装飾">装飾</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="required_staff">必要人数（同時） <span className="text-red-500">*</span></Label>
          <Input
            id="required_staff"
            type="number"
            min="1"
            value={formData.required_staff}
            onChange={(e) => handleChange('required_staff', parseInt(e.target.value))}
            required
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="start_time">開始時刻</Label>
          <Input
            id="start_time"
            type="time"
            value={formData.start_time}
            onChange={(e) => handleChange('start_time', e.target.value)}
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="end_time">終了時刻</Label>
          <Input
            id="end_time"
            type="time"
            value={formData.end_time}
            onChange={(e) => handleChange('end_time', e.target.value)}
          />
        </div>

        <div className="space-y-2 md:col-span-2">
          <Label>実施日</Label>
          <div className="flex gap-6 p-4 border rounded-lg bg-gray-50">
            <div className="flex items-center space-x-2">
              <Checkbox
                id="day1"
                checked={formData.days?.includes("Day1")}
                onCheckedChange={() => handleDayToggle("Day1")}
              />
              <label
                htmlFor="day1"
                className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 cursor-pointer"
              >
                1日目
              </label>
            </div>
            <div className="flex items-center space-x-2">
              <Checkbox
                id="day2"
                checked={formData.days?.includes("Day2")}
                onCheckedChange={() => handleDayToggle("Day2")}
              />
              <label
                htmlFor="day2"
                className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 cursor-pointer"
              >
                2日目
              </label>
            </div>
            <div className="flex items-center space-x-2">
              <Checkbox
                id="day3"
                checked={formData.days?.includes("Day3")}
                onCheckedChange={() => handleDayToggle("Day3")}
              />
              <label
                htmlFor="day3"
                className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 cursor-pointer"
              >
                3日目
              </label>
            </div>
          </div>
        </div>

        <div className="space-y-2 md:col-span-2">
          <Label htmlFor="description">仕事内容の説明</Label>
          <Textarea
            id="description"
            value={formData.description}
            onChange={(e) => handleChange('description', e.target.value)}
            placeholder="仕事の詳細な内容を記入してください"
            rows={4}
          />
        </div>
      </div>

      <div className="flex justify-end gap-3 pt-4">
        <Button type="button" variant="outline" onClick={onCancel}>
          キャンセル
        </Button>
        <Button type="submit" className="bg-gradient-to-r from-orange-500 to-pink-500">
          {job ? '更新' : '登録'}
        </Button>
      </div>
    </form>
  );
}