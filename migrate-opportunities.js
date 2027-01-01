/**
 * MIGRATE OPPORTUNITIES TO DATABASE
 * ==================================
 * 
 * Script to migrate all mock opportunities data to Supabase database
 */

import { createClient } from '@supabase/supabase-js';
import { OPPORTUNITIES_DATA } from './src/data/opportunities.ts';

// Supabase credentials from .env
const supabaseUrl = 'https://tegsmahtigsrgjvsnzef.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InRlZ3NtYWh0aWdzcmdqdnNuemVmIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODgyNDI4NjAsImV4cCI6MjEwMzgxODg2MH0.LuIjUaFfyd59NzSpC6DgiXXjL1Jn0WtXEMohMhX2uzY';

const supabase = createClient(supabaseUrl, supabaseKey);

async function migrateOpportunities() {
  console.log(`🚀 Starting migration of ${OPPORTUNITIES_DATA.length} opportunities...\n`);
  
  let successCount = 0;
  let errorCount = 0;
  const errors = [];

  for (const opportunity of OPPORTUNITIES_DATA) {
    try {
      // Remove the string id and let database generate UUID
      const { id, ...oppData } = opportunity;
      
      // Insert into database
      const { data, error } = await supabase
        .from('opportunities')
        .insert([
          {
            ...oppData,
            status: 'approved', // Auto-approve mock data
            is_active: true,
            posted_by: null, // System-generated opportunities
          }
        ])
        .select();

      if (error) throw error;

      successCount++;
      console.log(`✅ ${successCount}. ${opportunity.title}`);
      
    } catch (error) {
      errorCount++;
      errors.push({ title: opportunity.title, error: error.message });
      console.log(`❌ Failed: ${opportunity.title} - ${error.message}`);
    }
  }

  console.log(`\n📊 Migration Summary:`);
  console.log(`✅ Success: ${successCount}`);
  console.log(`❌ Failed: ${errorCount}`);
  
  if (errors.length > 0) {
    console.log(`\n🔍 Errors:`);
    errors.forEach(e => console.log(`  - ${e.title}: ${e.error}`));
  }
}

// Run migration
migrateOpportunities()
  .then(() => {
    console.log('\n✨ Migration complete!');
    process.exit(0);
  })
  .catch((error) => {
    console.error('\n💥 Migration failed:', error);
    process.exit(1);
  });
