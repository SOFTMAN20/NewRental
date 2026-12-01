/**
 * ADMIN - MANAGE OPPORTUNITIES
 * =============================
 * Page for admins to approve/reject pending opportunities
 */

import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useToast } from '@/hooks/use-toast';
import { supabase } from '@/lib/integrations/supabase/client';
import { useAuth } from '@/hooks/useAuth';
import Navigation from '@/components/layout/Navigation';
import { Loader2, Check, X, Eye, Sparkles, Trash2 } from 'lucide-react';
import { Link } from 'react-router-dom';

interface Opportunity {
  id: string;
  title: string;
  type: string;
  organization_name: string;
  location: string;
  description: string;
  status: 'pending' | 'approved' | 'rejected';
  is_featured: boolean;
  created_at: string;
  posted_by: string;
}

const ManageOpportunities = () => {
  const { toast } = useToast();
  const { user, profile } = useAuth();
  const [opportunities, setOpportunities] = useState<Opportunity[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState<string | null>(null);

  // Check if user is admin
  const isAdmin = profile?.role === 'admin';

  // Fetch all opportunities (admin can see all)
  useEffect(() => {
    if (!isAdmin) return;
    
    fetchOpportunities();
  }, [isAdmin]);

  const fetchOpportunities = async () => {
    try {
      setIsLoading(true);
      
      const { data, error } = await supabase
        .from('opportunities')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;

      setOpportunities(data || []);
    } catch (error: any) {
      console.error('Error fetching opportunities:', error);
      toast({
        title: 'Error',
        description: 'Failed to load opportunities',
        variant: 'destructive',
      });
    } finally {
      setIsLoading(false);
    }
  };

  // Approve opportunity
  const handleApprove = async (id: string) => {
    setActionLoading(id);
    try {
      const { error } = await supabase
        .from('opportunities')
        .update({ status: 'approved' })
        .eq('id', id);

      if (error) throw error;

      toast({
        title: 'Approved!',
        description: 'Opportunity has been approved and is now visible to users.',
      });

      fetchOpportunities();
    } catch (error: any) {
      toast({
        title: 'Error',
        description: error.message,
        variant: 'destructive',
      });
    } finally {
      setActionLoading(null);
    }
  };

  // Reject opportunity
  const handleReject = async (id: string) => {
    setActionLoading(id);
    try {
      const { error } = await supabase
        .from('opportunities')
        .update({ status: 'rejected' })
        .eq('id', id);

      if (error) throw error;

      toast({
        title: 'Rejected',
        description: 'Opportunity has been rejected.',
      });

      fetchOpportunities();
    } catch (error: any) {
      toast({
        title: 'Error',
        description: error.message,
        variant: 'destructive',
      });
    } finally {
      setActionLoading(null);
    }
  };

  // Toggle featured
  const handleToggleFeatured = async (id: string, currentStatus: boolean) => {
    setActionLoading(id);
    try {
      const { error } = await supabase
        .from('opportunities')
        .update({ is_featured: !currentStatus })
        .eq('id', id);

      if (error) throw error;

      toast({
        title: 'Updated',
        description: `Opportunity ${!currentStatus ? 'featured' : 'unfeatured'}.`,
      });

      fetchOpportunities();
    } catch (error: any) {
      toast({
        title: 'Error',
        description: error.message,
        variant: 'destructive',
      });
    } finally {
      setActionLoading(null);
    }
  };

  // Delete opportunity
  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this opportunity? This action cannot be undone.')) {
      return;
    }

    setActionLoading(id);
    try {
      const { error } = await supabase
        .from('opportunities')
        .delete()
        .eq('id', id);

      if (error) throw error;

      toast({
        title: 'Deleted',
        description: 'Opportunity has been permanently deleted.',
      });

      fetchOpportunities();
    } catch (error: any) {
      toast({
        title: 'Error',
        description: error.message,
        variant: 'destructive',
      });
    } finally {
      setActionLoading(null);
    }
  };

  if (!isAdmin) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navigation />
        <div className="container mx-auto px-4 py-16 text-center">
          <h1 className="text-2xl font-bold text-red-600">Access Denied</h1>
          <p className="mt-2 text-gray-600">You do not have permission to access this page.</p>
        </div>
      </div>
    );
  }

  const pendingCount = opportunities.filter(o => o.status === 'pending').length;
  const approvedCount = opportunities.filter(o => o.status === 'approved').length;
  const rejectedCount = opportunities.filter(o => o.status === 'rejected').length;

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold">Manage Opportunities</h1>
          <p className="mt-2 text-gray-600">Review and approve posted opportunities</p>
        </div>

        {/* Stats */}
        <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-gray-600">Pending Review</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-amber-600">{pendingCount}</div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-gray-600">Approved</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-green-600">{approvedCount}</div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-gray-600">Rejected</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-red-600">{rejectedCount}</div>
            </CardContent>
          </Card>
        </div>

        {/* Opportunities List */}
        {isLoading ? (
          <div className="flex items-center justify-center py-16">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
          </div>
        ) : opportunities.length === 0 ? (
          <Card>
            <CardContent className="py-16 text-center">
              <p className="text-gray-500">No opportunities found</p>
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-4">
            {opportunities.map((opportunity) => (
              <Card key={opportunity.id} className={`${
                opportunity.status === 'pending' ? 'border-l-4 border-l-amber-500' :
                opportunity.status === 'approved' ? 'border-l-4 border-l-green-500' :
                'border-l-4 border-l-red-500'
              }`}>
                <CardContent className="p-6">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1">
                      <div className="mb-2 flex items-center gap-2">
                        <h3 className="text-xl font-bold">{opportunity.title}</h3>
                        {opportunity.is_featured && (
                          <Badge className="bg-purple-100 text-purple-700">
                            <Sparkles className="mr-1 h-3 w-3" />
                            Featured
                          </Badge>
                        )}
                      </div>
                      
                      <div className="mb-3 flex flex-wrap items-center gap-3 text-sm text-gray-600">
                        <span className="font-medium">{opportunity.organization_name}</span>
                        <span>•</span>
                        <span>{opportunity.location}</span>
                        <span>•</span>
                        <Badge variant="outline" className="capitalize">{opportunity.type.replace('_', ' ')}</Badge>
                        <span>•</span>
                        <Badge 
                          variant="outline"
                          className={
                            opportunity.status === 'pending' ? 'border-amber-300 bg-amber-50 text-amber-700' :
                            opportunity.status === 'approved' ? 'border-green-300 bg-green-50 text-green-700' :
                            'border-red-300 bg-red-50 text-red-700'
                          }
                        >
                          {opportunity.status}
                        </Badge>
                      </div>

                      <p className="mb-4 text-gray-700">{opportunity.description}</p>

                      <p className="text-xs text-gray-500">
                        Posted: {new Date(opportunity.created_at).toLocaleDateString('en-US', {
                          month: 'short',
                          day: 'numeric',
                          year: 'numeric',
                          hour: '2-digit',
                          minute: '2-digit'
                        })}
                      </p>
                    </div>

                    <div className="flex flex-col gap-2">
                      {/* View Button */}
                      <Link to={`/opportunities/${opportunity.id}`}>
                        <Button variant="outline" size="sm">
                          <Eye className="mr-1 h-4 w-4" />
                          View
                        </Button>
                      </Link>

                      {/* Approve/Reject Buttons (only for pending) */}
                      {opportunity.status === 'pending' && (
                        <>
                          <Button
                            variant="default"
                            size="sm"
                            onClick={() => handleApprove(opportunity.id)}
                            disabled={actionLoading === opportunity.id}
                            className="bg-green-600 hover:bg-green-700"
                          >
                            {actionLoading === opportunity.id ? (
                              <Loader2 className="mr-1 h-4 w-4 animate-spin" />
                            ) : (
                              <Check className="mr-1 h-4 w-4" />
                            )}
                            Approve
                          </Button>
                          <Button
                            variant="destructive"
                            size="sm"
                            onClick={() => handleReject(opportunity.id)}
                            disabled={actionLoading === opportunity.id}
                          >
                            {actionLoading === opportunity.id ? (
                              <Loader2 className="mr-1 h-4 w-4 animate-spin" />
                            ) : (
                              <X className="mr-1 h-4 w-4" />
                            )}
                            Reject
                          </Button>
                        </>
                      )}

                      {/* Feature Toggle (only for approved) */}
                      {opportunity.status === 'approved' && (
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handleToggleFeatured(opportunity.id, opportunity.is_featured)}
                          disabled={actionLoading === opportunity.id}
                        >
                          {actionLoading === opportunity.id ? (
                            <Loader2 className="mr-1 h-4 w-4 animate-spin" />
                          ) : (
                            <Sparkles className="mr-1 h-4 w-4" />
                          )}
                          {opportunity.is_featured ? 'Unfeature' : 'Feature'}
                        </Button>
                      )}

                      {/* Delete Button */}
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleDelete(opportunity.id)}
                        disabled={actionLoading === opportunity.id}
                        className="text-red-600 hover:bg-red-50 hover:text-red-700"
                      >
                        {actionLoading === opportunity.id ? (
                          <Loader2 className="mr-1 h-4 w-4 animate-spin" />
                        ) : (
                          <Trash2 className="mr-1 h-4 w-4" />
                        )}
                        Delete
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default ManageOpportunities;
