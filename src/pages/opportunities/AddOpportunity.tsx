/**
 * ADD OPPORTUNITY PAGE
 * ====================
 * Form for posting new opportunities (jobs, scholarships, internships, grants)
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
import { Loader2, Plus, X, Briefcase } from 'lucide-react';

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
  duration: string;
  description: string;
  long_description: string;
  requirements: string[];
  benefits: string[];
  application_url: string;
  application_instructions: string;
  contact_email: string;
  organization_website: string;
  tags: string[];
}

const AddOpportunity = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const { user } = useAuth();
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  // Form state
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
    duration: '',
    description: '',
    long_description: '',
    requirements: [''],
    benefits: [''],
    application_url: '',
    application_instructions: '',
    contact_email: '',
    organization_website: '',
    tags: [''],
  });

  // Handle input changes
  const handleChange = (field: keyof FormData, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  // Handle array field changes
  const handleArrayChange = (field: 'requirements' | 'benefits' | 'tags', index: number, value: string) => {
    const newArray = [...formData[field]];
    newArray[index] = value;
    setFormData(prev => ({ ...prev, [field]: newArray }));
  };

  // Add array item
  const addArrayItem = (field: 'requirements' | 'benefits' | 'tags') => {
    setFormData(prev => ({ ...prev, [field]: [...prev[field], ''] }));
  };

  // Remove array item
  const removeArrayItem = (field: 'requirements' | 'benefits' | 'tags', index: number) => {
    setFormData(prev => ({
      ...prev,
      [field]: prev[field].filter((_, i) => i !== index)
    }));
  };

  // Submit form
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!user) {
      toast({
        title: 'Authentication Required',
        description: 'Please sign in to post an opportunity',
        variant: 'destructive',
      });
      navigate('/signin');
      return;
    }

    setIsSubmitting(true);

    try {
      // Clean up arrays (remove empty strings)
      const cleanRequirements = formData.requirements.filter(r => r.trim() !== '');
      const cleanBenefits = formData.benefits.filter(b => b.trim() !== '');
      const cleanTags = formData.tags.filter(t => t.trim() !== '');

      // Insert into database
      const { data, error } = await supabase
        .from('opportunities')
        .insert([
          {
            ...formData,
            requirements: cleanRequirements,
            benefits: cleanBenefits,
            tags: cleanTags,
            posted_by: user.id,
            status: 'pending', // Will need admin approval
            is_active: true,
          }
        ])
        .select()
        .single();

      if (error) throw error;

      toast({
        title: 'Success!',
        description: 'Your opportunity has been submitted for review. It will be visible after admin approval.',
      });

      // Redirect to opportunities page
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
    <div className="min-h-screen bg-gray-50">
      <Navigation />
      
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        <Card>
          <CardHeader>
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
                <Briefcase className="h-6 w-6 text-primary" />
              </div>
              <div>
                <CardTitle className="text-2xl">Post New Opportunity</CardTitle>
                <CardDescription>
                  Share job, scholarship, internship, or grant opportunities with the community
                </CardDescription>
              </div>
            </div>
          </CardHeader>

          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Basic Information */}
              <div className="space-y-4">
                <h3 className="text-lg font-semibold">Basic Information</h3>
                
                <div>
                  <Label htmlFor="title">Opportunity Title *</Label>
                  <Input
                    id="title"
                    required
                    value={formData.title}
                    onChange={(e) => handleChange('title', e.target.value)}
                    placeholder="e.g., Software Engineering Internship"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="type">Type *</Label>
                    <Select value={formData.type} onValueChange={(value) => handleChange('type', value)}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="job">Job</SelectItem>
                        <SelectItem value="scholarship">Scholarship</SelectItem>
                        <SelectItem value="internship">Internship</SelectItem>
                        <SelectItem value="field_opportunity">Field Opportunity</SelectItem>
                        <SelectItem value="grant">Grant & Funding</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label htmlFor="organization_name">Organization Name *</Label>
                    <Input
                      id="organization_name"
                      required
                      value={formData.organization_name}
                      onChange={(e) => handleChange('organization_name', e.target.value)}
                      placeholder="e.g., Vodacom Tanzania"
                    />
                  </div>
                </div>

                <div>
                  <Label htmlFor="organization_logo">Organization Logo URL</Label>
                  <Input
                    id="organization_logo"
                    type="url"
                    value={formData.organization_logo}
                    onChange={(e) => handleChange('organization_logo', e.target.value)}
                    placeholder="https://example.com/logo.png"
                  />
                </div>
              </div>

              {/* Location */}
              <div className="space-y-4">
                <h3 className="text-lg font-semibold">Location</h3>
                
                <div>
                  <Label htmlFor="location">Location *</Label>
                  <Input
                    id="location"
                    required
                    value={formData.location}
                    onChange={(e) => handleChange('location', e.target.value)}
                    placeholder="e.g., Dar es Salaam, Tanzania"
                  />
                </div>

                <div className="flex items-center space-x-2">
                  <Switch
                    id="is_remote"
                    checked={formData.is_remote}
                    onCheckedChange={(checked) => handleChange('is_remote', checked)}
                  />
                  <Label htmlFor="is_remote">Remote opportunity</Label>
                </div>
              </div>

              {/* Compensation */}
              <div className="space-y-4">
                <h3 className="text-lg font-semibold">Compensation</h3>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="compensation_type">Compensation Type</Label>
                    <Select 
                      value={formData.compensation_type} 
                      onValueChange={(value) => handleChange('compensation_type', value)}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="paid">Paid</SelectItem>
                        <SelectItem value="unpaid">Unpaid</SelectItem>
                        <SelectItem value="stipend">Stipend</SelectItem>
                        <SelectItem value="full_scholarship">Full Scholarship</SelectItem>
                        <SelectItem value="partial_scholarship">Partial Scholarship</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label htmlFor="compensation_amount">Amount/Details</Label>
                    <Input
                      id="compensation_amount"
                      value={formData.compensation_amount}
                      onChange={(e) => handleChange('compensation_amount', e.target.value)}
                      placeholder="e.g., TZS 1,000,000/month"
                    />
                  </div>
                </div>
              </div>

              {/* Deadline & Duration */}
              <div className="space-y-4">
                <h3 className="text-lg font-semibold">Timeline</h3>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="application_deadline">Application Deadline *</Label>
                    <Input
                      id="application_deadline"
                      required
                      value={formData.application_deadline}
                      onChange={(e) => handleChange('application_deadline', e.target.value)}
                      placeholder="e.g., 2027-12-31 or 'Rolling applications'"
                    />
                    <p className="mt-1 text-xs text-gray-500">Date (YYYY-MM-DD) or text like "Rolling"</p>
                  </div>

                  <div>
                    <Label htmlFor="duration">Duration</Label>
                    <Input
                      id="duration"
                      value={formData.duration}
                      onChange={(e) => handleChange('duration', e.target.value)}
                      placeholder="e.g., 12 months"
                    />
                  </div>
                </div>
              </div>

              {/* Descriptions */}
              <div className="space-y-4">
                <h3 className="text-lg font-semibold">Description</h3>
                
                <div>
                  <Label htmlFor="description">Short Description * (for cards)</Label>
                  <Textarea
                    id="description"
                    required
                    rows={3}
                    value={formData.description}
                    onChange={(e) => handleChange('description', e.target.value)}
                    placeholder="Brief description (2-3 sentences)"
                    maxLength={300}
                  />
                  <p className="mt-1 text-xs text-gray-500">{formData.description.length}/300 characters</p>
                </div>

                <div>
                  <Label htmlFor="long_description">Full Description (optional)</Label>
                  <Textarea
                    id="long_description"
                    rows={8}
                    value={formData.long_description}
                    onChange={(e) => handleChange('long_description', e.target.value)}
                    placeholder="Detailed description with all information"
                  />
                </div>
              </div>

              {/* Requirements */}
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-semibold">Requirements</h3>
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => addArrayItem('requirements')}
                  >
                    <Plus className="mr-1 h-4 w-4" />
                    Add Requirement
                  </Button>
                </div>
                
                {formData.requirements.map((req, index) => (
                  <div key={index} className="flex gap-2">
                    <Input
                      value={req}
                      onChange={(e) => handleArrayChange('requirements', index, e.target.value)}
                      placeholder="e.g., Bachelor's degree in Computer Science"
                    />
                    {formData.requirements.length > 1 && (
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        onClick={() => removeArrayItem('requirements', index)}
                      >
                        <X className="h-4 w-4" />
                      </Button>
                    )}
                  </div>
                ))}
              </div>

              {/* Benefits */}
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-semibold">Benefits</h3>
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => addArrayItem('benefits')}
                  >
                    <Plus className="mr-1 h-4 w-4" />
                    Add Benefit
                  </Button>
                </div>
                
                {formData.benefits.map((benefit, index) => (
                  <div key={index} className="flex gap-2">
                    <Input
                      value={benefit}
                      onChange={(e) => handleArrayChange('benefits', index, e.target.value)}
                      placeholder="e.g., Competitive salary package"
                    />
                    {formData.benefits.length > 1 && (
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        onClick={() => removeArrayItem('benefits', index)}
                      >
                        <X className="h-4 w-4" />
                      </Button>
                    )}
                  </div>
                ))}
              </div>

              {/* Application Details */}
              <div className="space-y-4">
                <h3 className="text-lg font-semibold">Application Details</h3>
                
                <div>
                  <Label htmlFor="application_url">Application URL *</Label>
                  <Input
                    id="application_url"
                    type="url"
                    required
                    value={formData.application_url}
                    onChange={(e) => handleChange('application_url', e.target.value)}
                    placeholder="https://example.com/apply"
                  />
                </div>

                <div>
                  <Label htmlFor="application_instructions">Application Instructions</Label>
                  <Textarea
                    id="application_instructions"
                    rows={4}
                    value={formData.application_instructions}
                    onChange={(e) => handleChange('application_instructions', e.target.value)}
                    placeholder="How to apply..."
                  />
                </div>
              </div>

              {/* Contact Information */}
              <div className="space-y-4">
                <h3 className="text-lg font-semibold">Contact Information</h3>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="contact_email">Contact Email</Label>
                    <Input
                      id="contact_email"
                      type="email"
                      value={formData.contact_email}
                      onChange={(e) => handleChange('contact_email', e.target.value)}
                      placeholder="contact@example.com"
                    />
                  </div>

                  <div>
                    <Label htmlFor="organization_website">Organization Website</Label>
                    <Input
                      id="organization_website"
                      type="url"
                      value={formData.organization_website}
                      onChange={(e) => handleChange('organization_website', e.target.value)}
                      placeholder="https://example.com"
                    />
                  </div>
                </div>
              </div>

              {/* Tags */}
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-semibold">Tags</h3>
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => addArrayItem('tags')}
                  >
                    <Plus className="mr-1 h-4 w-4" />
                    Add Tag
                  </Button>
                </div>
                
                {formData.tags.map((tag, index) => (
                  <div key={index} className="flex gap-2">
                    <Input
                      value={tag}
                      onChange={(e) => handleArrayChange('tags', index, e.target.value)}
                      placeholder="e.g., Technology, Remote, Full-time"
                    />
                    {formData.tags.length > 1 && (
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        onClick={() => removeArrayItem('tags', index)}
                      >
                        <X className="h-4 w-4" />
                      </Button>
                    )}
                  </div>
                ))}
              </div>

              {/* Submit Button */}
              <div className="flex gap-4 pt-6">
                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="flex-1"
                >
                  {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                  {isSubmitting ? 'Submitting...' : 'Submit Opportunity'}
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => navigate('/opportunities')}
                >
                  Cancel
                </Button>
              </div>

              <p className="text-sm text-gray-500">
                * Required fields. Your opportunity will be reviewed by our team before being published.
              </p>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default AddOpportunity;
