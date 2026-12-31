
import { supabase } from './supabase';

export async function saveSubmission({
  type,
  data,
  status = 'New'
}) {
  const referenceId =
    `NXR-${Date.now()}-${Math.floor(Math.random() * 1000)}`;

  const result = await supabase
    .from('nexora_submissions')
    .insert({
      reference_id: referenceId,
      submission_type: type,

      company: data.company || null,

      contact_name:
        data.contactName || data.name || null,

      phone: data.phone || null,
      email: data.email || null,

      mc_number: data.mcNumber || null,

      equipment:
        data.equipment || data.equip || null,

      origin:
        data.origin || data.pickup || null,

      destination:
        data.destination || data.drop || null,

      status,

      form_data: data
    });

  if (result.error) {
    throw result.error;
  }

  return referenceId;
}
