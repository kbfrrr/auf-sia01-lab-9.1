const SUPABASE_URL  = 'https://waltlnwzkhlfkyimmjos.supabase.co';
const SUPABASE_ANON = 'sb_publishable_DYJjyHQMrIeKkD0w_voMRA_nqmKw_uq';

const HEADERS = {
  'apikey':        SUPABASE_ANON,
  'Authorization': `Bearer ${SUPABASE_ANON}`
};
 
if (document.getElementById('jobList')) {
  fetch(`${SUPABASE_URL}/rest/v1/jobs`, { headers: HEADERS })
    .then(res => res.json())
    .then(jobs => {
      document.getElementById('jobList').innerHTML = jobs.map(job => `
        <div class="col">
          <div class="card h-100 shadow-sm">
            <div class="card-body d-flex flex-column">
            <small class="text-muted d-block">Posted: ${new Date(job.created_at).toLocaleDateString()}</small>
              <h5 class="card-title mb-1">${job.position}</h5>
              <p class="text-muted small mb-3">${job.description}</p>
              <span class="badge bg-success mb-2 align-self-start">₱${Number(job.salary).toLocaleString()}</span>
              <small class="badge bg-warning mb-2 align-self-start">Ends: ${new Date(job.ends_at).toLocaleDateString()}</small>
              <a href="single_job_page.html?id=${job.id}" class="btn btn-primary btn-sm mt-auto align-self-center">View Job</a>
            </div>
          </div>
        </div>
      `).join('');
    })
    .catch(err => {
      console.error(err);
      document.getElementById('errorMsg').classList.remove('d-none');
    });
}
 
if (document.getElementById('jobDetail')) {
  const id = new URLSearchParams(window.location.search).get('id');
 
  fetch(`${SUPABASE_URL}/rest/v1/jobs?id=eq.${id}`, { headers: HEADERS })
    .then(res => res.json())
    .then(data => {
      const job = data[0];
 
      if (!job) {
        document.getElementById('errorMsg').classList.remove('d-none');
        return;
      }
 
      document.title = job.position;
 
      document.getElementById('jobDetail').innerHTML = `
        <div class="card shadow-sm">
          <div class="card-body">
          <small class="text-muted d-block">Posted: ${new Date(job.created_at).toLocaleDateString()}</small>
            <h3 class="card-title mb-1">${job.position}</h3>
            <p class="text-muted small mb-3">${job.description}</p>
            <span class="badge bg-success mb-2">₱${Number(job.salary).toLocaleString()}</span>
            <small class="badge bg-warning mb-2 align-self-start">Ends: ${new Date(job.ends_at).toLocaleDateString()}</small>

          </div>
        </div>
      `;
 
      document.getElementById('jobDetail').classList.remove('d-none');
    })
    .catch(err => {
      console.error(err);
      document.getElementById('errorMsg').classList.remove('d-none');
    });
}