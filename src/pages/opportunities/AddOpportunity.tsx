/**
 * ADD OPPORTUNITY PAGE
 * ====================
 * Simple form for posting opportunities with only essential fields
 */

import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Switch } from '@/components/ui/switch';
import { useToast } from '@/hooks/use-toast';
import { supabase } from '@/lib/integrations/supabase/client';
import { useAuth } from '@/hooks/useAuth';
import Navigation from '@/components/layout/Navigation';
import { Loader2, ArrowLeft, Upload, X } from 'lucide-react';

interface FormData {
  title: string;
  type: string;
  organization_name: string;
  organization_logo: string;
  location: string;
  is_remote: boolean;
  compensation_type: string;
  compensation_amount: string;
  application_deadline: string;
  description: string;
  application_url: string;
}

const AddOpportunity = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const { user } = useAuth();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  
  // Simple form state with only card fields
  const [formData, setFormData] = useState<FormData>({
    title: '',
    type: 'job',
    organization_name: '',
    organization_logo: '',
    location: '',
    is_remote: false,
    compensation_type: 'paid',
    compensation_amount: '',
    application_deadline: '',
    description: '',
    application_url: '',
  });

  // Handle input changes
  const handleChange = (field: keyof FormData, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  // Handle image upload
  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Validate file type
    if (!file.type.startsWith('image/')) {
      toast({
        title: 'Invalid File',
        description: 'Please upload an image file',
        variant: 'destructive',
      });
      return;
    }

    // Validate file size (max 5MB)
    if (file.size > 5 * 1024 * 1024) {
      toast({
        title: 'File Too Large',
        description: 'Image must be less than 5MB',
        variant: 'destructive',
      });
      return;
    }

    setIsUploading(true);

    try {
      // Create unique file name
      const fileExt = file.name.split('.').pop();
      const fileName = `${Math.random().toString(36).substring(2)}-${Date.now()}.${fileExt}`;
      const filePath = `opportunity-logos/${fileName}`;

      // Upload to Supabase storage
      const { error: uploadError } = await supabase.storage
        .from('opportunity-logos')
        .upload(filePath, file);

      if (uploadError) throw uploadError;

      // Get public URL
      const { data: { publicUrl } } = supabase.storage
        .from('opportunity-logos')
        .getPublicUrl(filePath);

      handleChange('organization_logo', publicUrl);

      toast({
        title: 'Success',
        description: 'Logo uploaded successfully',
      });
    } catch (error: any) {
      console.error('Error uploading image:', error);
      toast({
        title: 'Upload Failed',
        description: error.message || 'Failed to upload image',
        variant: 'destructive',
      });
    } finally {
      setIsUploading(false);
    }
  };

  // Remove uploaded logo
  const removeLogo = () => {
    handleChange('organization_logo', '');
  };

  // Submit form
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validate required fields
    if (!formData.title || !formData.organization_name || !formData.location || 
        !formData.application_deadline || !formData.description || !formData.application_url) {
      toast({
        title: 'Missing Fields',
        description: 'Please fill in all required fields',
        variant: 'destructive',
      });
      return;
    }

    if (!user) {
      toast({
        title: 'Authentication Required',
        description: 'Please login to post an opportunity',
        variant: 'destructive',
      });
      navigate('/signin');
      return;
    }

    setIsSubmitting(true);

    try {
      const { data, error } = await supabase
        .from('opportunities')
        .insert([
          {
            ...formData,
            posted_by: user.id,
            status: 'pending',
            is_active: true,
          }
        ]);

      if (error) throw error;

      toast({
        title: 'Success!',
        description: 'Your opportunity has been posted successfully!',
      });

      navigate('/opportunities');
    } catch (error: any) {
      console.error('Error posting opportunity:', error);
      toast({
        title: 'Error',
        description: error.message || 'Failed to post opportunity. Please try again.',
        variant: 'destructive',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      <Navigation />
      
      <div className="container mx-auto px-4 py-8 pt-24 max-w-3xl">
        {/* Back Button */}
        <Button
          variant="ghost"
          onClick={() => navigate(-1)}
          className="mb-6"
        >
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back
        </Button>

        <Card className="shadow-xl">
          <CardHeader className="bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-t-xl">
            <CardTitle className="text-2xl sm:text-3xl">Post an Opportunity</CardTitle>
            <CardDescription className="text-white/90">
              Share opportunities with students - only essential information needed
            </CardDescription>
          </CardHeader>

          <CardContent className="mt-6">
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Title */}
              <div>
                <Label htmlFor="title" className="text-base font-semibold">Title *</Label>
                <Input
                  id="title"
                  required
                  value={formData.title}
                  onChange={(e) => handleChange('title', e.target.value)}
                  placeholder="e.g., Software Engineering Internship"
                  className="mt-2"
                />
              </div>

              {/* Type & Organization */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="type" className="text-base font-semibold">Type *</Label>
                  <Select value={formData.type} onValueChange={(value) => handleChange('type', value)}>
                    <SelectTrigger className="mt-2">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="job">💼 Job</SelectItem>
                      <SelectItem value="scholarship">🎓 Scholarship</SelectItem>
                      <SelectItem value="internship">🏢 Internship</SelectItem>
                      <SelectItem value="field_opportunity">🌍 Field Opportunity</SelectItem>
                      <SelectItem value="grant">💰 Grant & Funding</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label htmlFor="organization_name" className="text-base font-semibold">Organization *</Label>
                  <Input
                    id="organization_name"
                    required
                    value={formData.organization_name}
                    onChange={(e) => handleChange('organization_name', e.target.value)}
                    placeholder="e.g., Vodacom Tanzania"
                    className="mt-2"
                  />
                </div>
              </div>

              {/* Organization Logo */}
              <div>
                <Label htmlFor="organization_logo" className="text-base font-semibold">
                  Organization Logo (Optional)
                </Label>
                <p className="text-xs text-gray-500 mt-1 mb-3">
                  Upload a logo or poster for the organization (Max 5MB)
                </p>
                
                {formData.organization_logo ? (
                  <div className="relative inline-block">
                    <img
                      src={formData.organization_logo}
                      alt="Organization logo"
                      className="h-32 w-32 object-cover rounded-xl border-2 border-gray-200 shadow-md"
                    />
                    <Button
                      type="button"
                      variant="destructive"
                      size="icon"
                      className="absolute -top-2 -right-2 h-8 w-8 rounded-full shadow-lg"
                      onClick={removeLogo}
                    >
                      <X className="h-4 w-4" />
                    </Button>
                  </div>
                ) : (
                  <div className="relative">
                    <input
                      type="file"
                      id="organization_logo"
                      accept="image/*"
                      onChange={handleImageUpload}
                      className="hidden"
                      disabled={isUploading}
                    />
                    <Label
                      htmlFor="organization_logo"
                      className={`flex flex-col items-center justify-center w-full h-32 border-2 border-dashed rounded-xl cursor-pointer transition-colors ${
                        isUploading 
                          ? 'border-gray-300 bg-gray-50 cursor-not-allowed' 
                          : 'border-gray-300 hover:border-purple-400 hover:bg-purple-50/50'
                      }`}
                    >
                      {isUploading ? (
                        <>
                          <Loader2 className="h-8 w-8 text-purple-500 animate-spin mb-2" />
                          <span className="text-sm text-gray-600">Uploading...</span>
                        </>
                      ) : (
                        <>
                          <Upload className="h-8 w-8 text-purple-500 mb-2" />
                          <span className="text-sm font-medium text-gray-700">Click to upload logo</span>
                          <span className="text-xs text-gray-500 mt-1">PNG, JPG up to 5MB</span>
                        </>
                      )}
                    </Label>
                  </div>
                )}
              </div>

              {/* Location & Remote */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-end">
                <div>
                  <Label htmlFor="location" className="text-base font-semibold">Location *</Label>
                  <Input
                    id="location"
                    required
                    value={formData.location}
                    onChange={(e) => handleChange('location', e.target.value)}
                    placeholder="e.g., Dar es Salaam, Tanzania"
                    className="mt-2"
                  />
                </div>

                <div className="flex items-center space-x-2 pb-2">
                  <Switch
                    id="is_remote"
                    checked={formData.is_remote}
                    onCheckedChange={(checked) => handleChange('is_remote', checked)}
                  />
                  <Label htmlFor="is_remote">Remote Opportunity</Label>
                </div>
              </div>

              {/* Compensation */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="compensation_type" className="text-base font-semibold">Compensation</Label>
                  <Select 
                    value={formData.compensation_type} 
                    onValueChange={(value) => handleChange('compensation_type', value)}
                  >
                    <SelectTrigger className="mt-2">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="paid">💵 Paid</SelectItem>
                      <SelectItem value="unpaid">❌ Unpaid</SelectItem>
                      <SelectItem value="stipend">💰 Stipend</SelectItem>
                      <SelectItem value="full_scholarship">🎓 Full Scholarship</SelectItem>
                      <SelectItem value="partial_scholarship">📚 Partial Scholarship</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label htmlFor="compensation_amount" className="text-base font-semibold">Amount (Optional)</Label>
                  <Input
                    id="compensation_amount"
                    value={formData.compensation_amount}
                    onChange={(e) => handleChange('compensation_amount', e.target.value)}
                    placeholder="e.g., 500,000 TZS/month"
                    className="mt-2"
                  />
                </div>
              </div>

              {/* Deadline */}
              <div>
                <Label htmlFor="application_deadline" className="text-base font-semibold">Application Deadline *</Label>
                <Input
                  id="application_deadline"
                  type="date"
                  required
                  value={formData.application_deadline}
                  onChange={(e) => handleChange('application_deadline', e.target.value)}
                  className="mt-2"
                />
              </div>

              {/* Description */}
              <div>
                <Label htmlFor="description" className="text-base font-semibold">Description *</Label>
                <Textarea
                  id="description"
                  required
                  rows={5}
                  value={formData.description}
                  onChange={(e) => handleChange('description', e.target.value)}
                  placeholder="Describe the opportunity, requirements, and benefits..."
                  className="mt-2"
                />
                <p className="mt-1 text-xs text-gray-500">
                  {formData.description.length} characters
                </p>
              </div>

              {/* Application URL */}
              <div>
                <Label htmlFor="application_url" className="text-base font-semibold">Application Link *</Label>
                <Input
                  id="application_url"
                  type="url"
                  required
                  value={formData.application_url}
                  onChange={(e) => handleChange('application_url', e.target.value)}
                  placeholder="https://example.com/apply"
                  className="mt-2"
                />
                <p className="mt-1 text-xs text-gray-500">
                  Where students can apply for this opportunity
                </p>
              </div>

              {/* Submit Button */}
              <div className="flex gap-4 pt-4">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => navigate(-1)}
                  className="flex-1"
                >
                  Cancel
                </Button>
                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="flex-1 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Posting...
                    </>
                  ) : (
                    'Post Opportunity'
                  )}
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default AddOpportunity;
