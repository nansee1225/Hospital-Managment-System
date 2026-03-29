// Page navigation
function showPage(name, el) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
  document.getElementById('page-' + name).classList.add('active');
  const titles = {
    dashboard:'Dashboard', patients:'Patients', doctors:'Doctors',
    appointments:'Appointments', billing:'Billing',
    rooms:'Rooms', medicine:'Medicine', reports:'Reports'
  };
  document.getElementById('pageTitle').textContent = titles[name] || name;
  if (el) el.classList.add('active');
}

// Weekly chart
const days=['Mon','Tue','Wed','Thu','Fri','Sat','Sun'];
const vals=[1,2,1,1,0,0,1], max=3;
const colors=['#FF4D6D','#4361EE','#06D6A0','#FFD166','#4CC9F0','#7B2FBE','#F72585'];
const chart=document.getElementById('chart');
days.forEach((d,i)=>{
  const h=Math.round((vals[i]/max)*100);
  chart.innerHTML+=`<div class="bar-group"><div class="bar" style="height:${h}%;background:${colors[i]};opacity:0.85" title="${vals[i]} appointments"></div><div class="bar-label">${d}</div></div>`;
});

// Department bars
const depts=[
  {name:'Cardiology',pct:40,color:'#FF4D6D'},{name:'Neurology',pct:20,color:'#4361EE'},
  {name:'Orthopedics',pct:20,color:'#06D6A0'},{name:'Pediatrics',pct:20,color:'#FFD166'},
  {name:'Emergency',pct:0,color:'#4CC9F0'}
];
function buildDeptBars(elId){
  const el=document.getElementById(elId);
  if(!el) return;
  depts.forEach(d=>{
    el.innerHTML+=`<div style="margin-bottom:14px"><div style="display:flex;justify-content:space-between;font-size:12px;margin-bottom:5px"><span style="color:var(--text)">${d.name}</span><span style="color:var(--text2)">${d.pct}%</span></div><div class="progress-bar"><div class="progress-fill" style="width:${d.pct}%;background:${d.color}"></div></div></div>`;
  });
}
buildDeptBars('deptList');
buildDeptBars('reportDeptList');

// Patient filter
const filterBtns=document.querySelectorAll('#page-patients .filter-btn');
const patientCards=document.querySelectorAll('#page-patients .patient-card');
filterBtns.forEach(btn=>{
  btn.addEventListener('click',()=>{
    filterBtns.forEach(b=>b.classList.remove('active'));
    btn.classList.add('active');
    const filter=btn.textContent.trim().toLowerCase();
    patientCards.forEach(card=>{
      const gender=card.querySelector('.patient-id').textContent.toLowerCase();
      const status=card.querySelector('.badge').textContent.trim().toLowerCase();
      if(filter==='all') card.style.display='block';
      else if(filter==='male'&&gender.includes('male')&&!gender.includes('female')) card.style.display='block';
      else if(filter==='female'&&gender.includes('female')) card.style.display='block';
      else if(filter==='admitted'&&status.includes('admitted')) card.style.display='block';
      else card.style.display='none';
    });
  });
});

// Appointment filter
const apptBtns=document.querySelectorAll('#page-appointments .filter-btn');
const apptCards=document.querySelectorAll('#page-appointments .appt-card');
apptBtns.forEach(btn=>{
  btn.addEventListener('click',()=>{
    apptBtns.forEach(b=>b.classList.remove('active'));
    btn.classList.add('active');
    const filter=btn.textContent.trim().toLowerCase();
    apptCards.forEach(card=>{
      const status=card.querySelector('.badge').textContent.trim().toLowerCase();
      if(filter==='all') card.style.display='flex';
      else if(status.includes(filter)) card.style.display='flex';
      else card.style.display='none';
    });
  });
});

// Input styles helper
const IS=`width:100%;background:#0A0E1A;border:1px solid rgba(255,255,255,0.1);border-radius:8px;padding:10px 12px;color:#F0F4FF;font-size:13px;outline:none;`;
const LS=`font-size:11px;color:#8892A4;display:block;margin-bottom:6px;`;

// ADD DOCTOR
document.querySelector('#page-doctors .btn-primary').addEventListener('click',()=>{
  const modal=document.createElement('div');
  modal.style.cssText=`position:fixed;top:0;left:0;width:100%;height:100%;background:rgba(0,0,0,0.7);z-index:999;display:flex;align-items:center;justify-content:center;`;
  modal.innerHTML=`<div style="background:#1A2235;border:1px solid rgba(255,255,255,0.1);border-radius:16px;padding:28px;width:480px;max-width:90%;max-height:90vh;overflow-y:auto;">
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:20px;">
      <h2 style="font-family:'Syne',sans-serif;font-size:18px;">Add New Doctor</h2>
      <span id="xDoc" style="cursor:pointer;font-size:20px;color:#8892A4;">✕</span>
    </div>
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:14px;">
      <div><label style="${LS}">FIRST NAME</label><input id="d_fn" type="text" placeholder="Rajesh" style="${IS}"/></div>
      <div><label style="${LS}">LAST NAME</label><input id="d_ln" type="text" placeholder="Sharma" style="${IS}"/></div>
      <div><label style="${LS}">SPECIALIZATION</label><input id="d_sp" type="text" placeholder="Cardiologist" style="${IS}"/></div>
      <div><label style="${LS}">DEPARTMENT</label><select id="d_dept" style="${IS}"><option>Cardiology</option><option>Neurology</option><option>Orthopedics</option><option>Pediatrics</option><option>Emergency</option></select></div>
      <div><label style="${LS}">PHONE</label><input id="d_ph" type="text" placeholder="9876543210" style="${IS}"/></div>
      <div><label style="${LS}">EXPERIENCE</label><input id="d_exp" type="text" placeholder="5yrs" style="${IS}"/></div>
    </div>
    <div style="display:flex;gap:10px;margin-top:20px;justify-content:flex-end;">
      <button id="xDocBtn" style="padding:10px 20px;border-radius:10px;border:1px solid rgba(255,255,255,0.1);background:transparent;color:#8892A4;cursor:pointer;font-size:13px;">Cancel</button>
      <button id="saveDoc" style="padding:10px 24px;border-radius:10px;border:none;background:linear-gradient(135deg,#FF4D6D,#F72585);color:#fff;cursor:pointer;font-size:13px;font-weight:500;">Save Doctor</button>
    </div>
  </div>`;
  document.body.appendChild(modal);
  document.getElementById('xDoc').addEventListener('click',()=>modal.remove());
  document.getElementById('xDocBtn').addEventListener('click',()=>modal.remove());
  document.getElementById('saveDoc').addEventListener('click',()=>{
    const fn=document.getElementById('d_fn').value.trim();
    const ln=document.getElementById('d_ln').value.trim();
    const sp=document.getElementById('d_sp').value.trim();
    const exp=document.getElementById('d_exp').value.trim();
    if(!fn||!ln||!sp){alert('Please fill First Name, Last Name and Specialization!');return;}
    const init=(fn[0]+ln[0]).toUpperCase();
    const cl=['#FF4D6D,#F72585','#4361EE,#4CC9F0','#06D6A0,#4CC9F0','#FFD166,#FF4D6D','#7B2FBE,#4361EE'];
    const rc=cl[Math.floor(Math.random()*cl.length)];
    const card=document.createElement('div');
    card.className='doctor-card';
    card.innerHTML=`<div class="doctor-banner" style="background:linear-gradient(135deg,${rc})"><div class="doctor-avatar" style="background:linear-gradient(135deg,${rc})">${init}</div></div>
    <div class="doctor-body"><div class="doctor-name">Dr. ${fn} ${ln}</div><div class="doctor-spec">${sp}</div>
    <div class="doctor-stats">
      <div class="doc-stat"><div class="doc-stat-val">0</div><div class="doc-stat-label">Patients</div></div>
      <div class="doc-stat"><div class="doc-stat-val">${exp||'N/A'}</div><div class="doc-stat-label">Experience</div></div>
      <div class="doc-stat"><div class="doc-stat-val"><span class="badge green" style="font-size:9px;padding:2px 6px">Active</span></div><div class="doc-stat-label">Status</div></div>
    </div></div>`;
    document.querySelector('.doctors-grid').appendChild(card);
    modal.remove();
  });
});

// ADD PATIENT
document.querySelector('#page-patients .btn-primary').addEventListener('click',()=>{
  const modal=document.createElement('div');
  modal.style.cssText=`position:fixed;top:0;left:0;width:100%;height:100%;background:rgba(0,0,0,0.7);z-index:999;display:flex;align-items:center;justify-content:center;`;
  modal.innerHTML=`<div style="background:#1A2235;border:1px solid rgba(255,255,255,0.1);border-radius:16px;padding:28px;width:500px;max-width:90%;max-height:90vh;overflow-y:auto;">
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:20px;">
      <h2 style="font-family:'Syne',sans-serif;font-size:18px;">Add New Patient</h2>
      <span id="xPat" style="cursor:pointer;font-size:20px;color:#8892A4;">✕</span>
    </div>
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:14px;">
      <div><label style="${LS}">FIRST NAME</label><input id="p_fn" type="text" placeholder="Rahul" style="${IS}"/></div>
      <div><label style="${LS}">LAST NAME</label><input id="p_ln" type="text" placeholder="Gupta" style="${IS}"/></div>
      <div><label style="${LS}">DATE OF BIRTH</label><input id="p_dob" type="date" style="${IS}"/></div>
      <div><label style="${LS}">GENDER</label><select id="p_gen" style="${IS}"><option>Male</option><option>Female</option><option>Other</option></select></div>
      <div><label style="${LS}">BLOOD GROUP</label><select id="p_bl" style="${IS}"><option>A+</option><option>A-</option><option>B+</option><option>B-</option><option>AB+</option><option>AB-</option><option>O+</option><option>O-</option></select></div>
      <div><label style="${LS}">PHONE</label><input id="p_ph" type="text" placeholder="9811001001" style="${IS}"/></div>
      <div style="grid-column:span 2;"><label style="${LS}">ADDRESS</label><input id="p_addr" type="text" placeholder="Sector 12, Meerut" style="${IS}"/></div>
      <div style="grid-column:span 2;"><label style="${LS}">STATUS</label><select id="p_st" style="${IS}"><option value="Scheduled">Scheduled</option><option value="Admitted">Admitted</option><option value="Completed">Completed</option></select></div>
    </div>
    <div style="display:flex;gap:10px;margin-top:20px;justify-content:flex-end;">
      <button id="xPatBtn" style="padding:10px 20px;border-radius:10px;border:1px solid rgba(255,255,255,0.1);background:transparent;color:#8892A4;cursor:pointer;font-size:13px;">Cancel</button>
      <button id="savePat" style="padding:10px 24px;border-radius:10px;border:none;background:linear-gradient(135deg,#FF4D6D,#F72585);color:#fff;cursor:pointer;font-size:13px;font-weight:500;">Save Patient</button>
    </div>
  </div>`;
  document.body.appendChild(modal);
  document.getElementById('xPat').addEventListener('click',()=>modal.remove());
  document.getElementById('xPatBtn').addEventListener('click',()=>modal.remove());
  document.getElementById('savePat').addEventListener('click',()=>{
    const fn=document.getElementById('p_fn').value.trim();
    const ln=document.getElementById('p_ln').value.trim();
    const dob=document.getElementById('p_dob').value;
    const gen=document.getElementById('p_gen').value;
    const bl=document.getElementById('p_bl').value;
    const ph=document.getElementById('p_ph').value.trim();
    const st=document.getElementById('p_st').value;
    if(!fn||!ln||!ph){alert('Please fill First Name, Last Name and Phone!');return;}
    const init=(fn[0]+ln[0]).toUpperCase();
    const cl=['linear-gradient(135deg,#FF4D6D,#F72585)','linear-gradient(135deg,#4361EE,#4CC9F0)','linear-gradient(135deg,#06D6A0,#4CC9F0)','linear-gradient(135deg,#FFD166,#F72585)','linear-gradient(135deg,#7B2FBE,#4361EE)'];
    const rc=cl[Math.floor(Math.random()*cl.length)];
    const dobFmt=dob?new Date(dob).toLocaleDateString('en-GB',{day:'2-digit',month:'short',year:'numeric'}):'N/A';
    const bc=st==='Admitted'?'green':st==='Completed'?'yellow':'blue';
    const count=document.querySelectorAll('#page-patients .patient-card').length+1;
    const pid='PID-'+String(count).padStart(3,'0');
    const card=document.createElement('div');
    card.className='patient-card';
    card.innerHTML=`<div class="patient-top"><div class="avatar" style="background:${rc}">${init}</div>
    <div><div class="patient-name">${fn} ${ln}</div><div class="patient-id">${pid} • ${gen}</div></div></div>
    <div class="patient-info">
      <div class="info-item"><div class="info-key">DOB</div><div class="info-val">${dobFmt}</div></div>
      <div class="info-item"><div class="info-key">Blood</div><div class="info-val" style="color:#FF4D6D">${bl}</div></div>
      <div class="info-item"><div class="info-key">Phone</div><div class="info-val">${ph}</div></div>
      <div class="info-item"><div class="info-key">Status</div><div class="info-val"><span class="badge ${bc}" style="font-size:10px">${st}</span></div></div>
    </div>`;
    document.querySelector('.patients-grid').appendChild(card);
    modal.remove();
  });
});

// ADD APPOINTMENT
document.querySelector('#page-appointments .btn-primary').addEventListener('click',()=>{
  const modal=document.createElement('div');
  modal.style.cssText=`position:fixed;top:0;left:0;width:100%;height:100%;background:rgba(0,0,0,0.7);z-index:999;display:flex;align-items:center;justify-content:center;`;
  modal.innerHTML=`<div style="background:#1A2235;border:1px solid rgba(255,255,255,0.1);border-radius:16px;padding:28px;width:500px;max-width:90%;max-height:90vh;overflow-y:auto;">
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:20px;">
      <h2 style="font-family:'Syne',sans-serif;font-size:18px;">New Appointment</h2>
      <span id="xAppt" style="cursor:pointer;font-size:20px;color:#8892A4;">✕</span>
    </div>
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:14px;">
      <div style="grid-column:span 2;"><label style="${LS}">PATIENT</label><select id="a_pat" style="${IS}"><option>Rahul Gupta</option><option>Anita Sharma</option><option>Mohit Agarwal</option><option>Pooja Singh</option><option>Deepak Yadav</option></select></div>
      <div style="grid-column:span 2;"><label style="${LS}">DOCTOR</label><select id="a_doc" style="${IS}"><option>Dr. Rajesh Sharma — Cardiology</option><option>Dr. Priya Mehta — Neurology</option><option>Dr. Anil Kumar — Orthopedics</option><option>Dr. Sunita Rao — Pediatrics</option><option>Dr. Vikram Singh — Emergency</option></select></div>
      <div><label style="${LS}">DATE</label><input id="a_dt" type="date" style="${IS}"/></div>
      <div><label style="${LS}">TIME</label><input id="a_tm" type="time" style="${IS}"/></div>
      <div style="grid-column:span 2;"><label style="${LS}">REASON</label><input id="a_rs" type="text" placeholder="e.g. Chest pain" style="${IS}"/></div>
      <div style="grid-column:span 2;"><label style="${LS}">STATUS</label><select id="a_st" style="${IS}"><option value="Scheduled">Scheduled</option><option value="Completed">Completed</option><option value="Cancelled">Cancelled</option></select></div>
    </div>
    <div style="display:flex;gap:10px;margin-top:20px;justify-content:flex-end;">
      <button id="xApptBtn" style="padding:10px 20px;border-radius:10px;border:1px solid rgba(255,255,255,0.1);background:transparent;color:#8892A4;cursor:pointer;font-size:13px;">Cancel</button>
      <button id="saveAppt" style="padding:10px 24px;border-radius:10px;border:none;background:linear-gradient(135deg,#FF4D6D,#F72585);color:#fff;cursor:pointer;font-size:13px;font-weight:500;">Save Appointment</button>
    </div>
  </div>`;
  document.body.appendChild(modal);
  document.getElementById('xAppt').addEventListener('click',()=>modal.remove());
  document.getElementById('xApptBtn').addEventListener('click',()=>modal.remove());
  document.getElementById('saveAppt').addEventListener('click',()=>{
    const pat=document.getElementById('a_pat').value;
    const doc=document.getElementById('a_doc').value;
    const dt=document.getElementById('a_dt').value;
    const tm=document.getElementById('a_tm').value;
    const rs=document.getElementById('a_rs').value.trim();
    const st=document.getElementById('a_st').value;
    if(!dt||!tm){alert('Please fill Date and Time!');return;}
    const dateObj=new Date(dt);
    const day=dateObj.getDate();
    const month=dateObj.toLocaleString('en',{month:'short'}).toUpperCase();
    const [h,m]=tm.split(':');
    const hour=parseInt(h);
    const ampm=hour>=12?'PM':'AM';
    const h12=hour%12||12;
    const timeFmt=`${h12}:${m} ${ampm}`;
    const bc=st==='Completed'?'yellow':st==='Cancelled'?'red':'blue';
    const cs=st==='Scheduled'?'border-color:rgba(67,97,238,0.4);background:#1E2A3E;':'';
    const ds=st==='Scheduled'?'background:rgba(67,97,238,0.2);':'';
    const dys=st==='Scheduled'?'color:#4361EE;':'';
    const card=document.createElement('div');
    card.className='appt-card';
    card.style.cssText=cs;
    card.innerHTML=`<div class="appt-date" style="${ds}"><div class="appt-day" style="${dys}">${day}</div><div class="appt-month">${month}</div></div>
    <div class="appt-info"><div class="appt-patient">${pat}</div><div class="appt-doctor">${doc}</div><div class="appt-time">⏰ ${timeFmt} • ${rs||'General checkup'}</div></div>
    <span class="badge ${bc}">${st}</span>
    <div class="appt-actions"><div class="icon-btn">👁</div><div class="icon-btn">✏️</div></div>`;
    document.querySelector('.appt-list').appendChild(card);
    modal.remove();
  });
});

// ADD BILLING
document.querySelector('#page-billing .btn-primary').addEventListener('click',()=>{
  const modal=document.createElement('div');
  modal.style.cssText=`position:fixed;top:0;left:0;width:100%;height:100%;background:rgba(0,0,0,0.7);z-index:999;display:flex;align-items:center;justify-content:center;`;
  modal.innerHTML=`<div style="background:#1A2235;border:1px solid rgba(255,255,255,0.1);border-radius:16px;padding:28px;width:520px;max-width:90%;max-height:90vh;overflow-y:auto;">
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:20px;">
      <h2 style="font-family:'Syne',sans-serif;font-size:18px;">New Bill</h2>
      <span id="xBill" style="cursor:pointer;font-size:20px;color:#8892A4;">✕</span>
    </div>
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:14px;">
      <div style="grid-column:span 2;"><label style="${LS}">PATIENT</label><select id="b_pat" style="${IS}"><option>Rahul Gupta</option><option>Anita Sharma</option><option>Mohit Agarwal</option><option>Pooja Singh</option><option>Deepak Yadav</option></select></div>
      <div style="grid-column:span 2;"><label style="${LS}">BILL DATE</label><input id="b_dt" type="date" style="${IS}"/></div>
      <div><label style="${LS}">ROOM (₹)</label><input id="b_rm" type="number" placeholder="0" style="${IS}"/></div>
      <div><label style="${LS}">DOCTOR (₹)</label><input id="b_dr" type="number" placeholder="0" style="${IS}"/></div>
      <div><label style="${LS}">MEDICINE (₹)</label><input id="b_md" type="number" placeholder="0" style="${IS}"/></div>
      <div><label style="${LS}">LAB (₹)</label><input id="b_lb" type="number" placeholder="0" style="${IS}"/></div>
      <div><label style="${LS}">OTHER (₹)</label><input id="b_ot" type="number" placeholder="0" style="${IS}"/></div>
      <div><label style="${LS}">PAID (₹)</label><input id="b_pd" type="number" placeholder="0" style="${IS}"/></div>
      <div style="grid-column:span 2;"><label style="${LS}">PAYMENT MODE</label><select id="b_mo" style="${IS}"><option value="💳 Card">💳 Card</option><option value="💵 Cash">💵 Cash</option><option value="📱 UPI">📱 UPI</option><option value="🏥 Insurance">🏥 Insurance</option></select></div>
      <div style="grid-column:span 2;background:#0A0E1A;border-radius:10px;padding:14px;border:1px solid rgba(255,255,255,0.07);">
        <div style="display:flex;justify-content:space-between;align-items:center;">
          <span style="font-size:13px;color:#8892A4;">Total Amount</span>
          <span id="b_tot" style="font-family:'Syne',sans-serif;font-size:20px;font-weight:700;color:#4CC9F0;">₹0</span>
        </div>
        <div style="display:flex;justify-content:space-between;align-items:center;margin-top:8px;">
          <span style="font-size:13px;color:#8892A4;">Payment Status</span>
          <span id="b_sts" style="font-size:13px;font-weight:600;color:#FFD166;">Pending</span>
        </div>
      </div>
    </div>
    <div style="display:flex;gap:10px;margin-top:20px;justify-content:flex-end;">
      <button id="xBillBtn" style="padding:10px 20px;border-radius:10px;border:1px solid rgba(255,255,255,0.1);background:transparent;color:#8892A4;cursor:pointer;font-size:13px;">Cancel</button>
      <button id="saveBill" style="padding:10px 24px;border-radius:10px;border:none;background:linear-gradient(135deg,#FF4D6D,#F72585);color:#fff;cursor:pointer;font-size:13px;font-weight:500;">Save Bill</button>
    </div>
  </div>`;
  document.body.appendChild(modal);

  ['b_rm','b_dr','b_md','b_lb','b_ot','b_pd'].forEach(id=>{
    document.getElementById(id).addEventListener('input',()=>{
      const rm=parseFloat(document.getElementById('b_rm').value)||0;
      const dr=parseFloat(document.getElementById('b_dr').value)||0;
      const md=parseFloat(document.getElementById('b_md').value)||0;
      const lb=parseFloat(document.getElementById('b_lb').value)||0;
      const ot=parseFloat(document.getElementById('b_ot').value)||0;
      const pd=parseFloat(document.getElementById('b_pd').value)||0;
      const tot=rm+dr+md+lb+ot;
      document.getElementById('b_tot').textContent='₹'+tot.toLocaleString();
      let st='Pending',sc='#FFD166';
      if(pd>=tot&&tot>0){st='Paid';sc='#06D6A0';}
      else if(pd>0&&pd<tot){st='Partial';sc='#FFD166';}
      document.getElementById('b_sts').textContent=st;
      document.getElementById('b_sts').style.color=sc;
    });
  });

  document.getElementById('xBill').addEventListener('click',()=>modal.remove());
  document.getElementById('xBillBtn').addEventListener('click',()=>modal.remove());
  document.getElementById('saveBill').addEventListener('click',()=>{
    const pat=document.getElementById('b_pat').value;
    const dt=document.getElementById('b_dt').value;
    const rm=parseFloat(document.getElementById('b_rm').value)||0;
    const dr=parseFloat(document.getElementById('b_dr').value)||0;
    const md=parseFloat(document.getElementById('b_md').value)||0;
    const lb=parseFloat(document.getElementById('b_lb').value)||0;
    const ot=parseFloat(document.getElementById('b_ot').value)||0;
    const pd=parseFloat(document.getElementById('b_pd').value)||0;
    const mo=document.getElementById('b_mo').value;
    const tot=rm+dr+md+lb+ot;
    if(!dt){alert('Please select a Bill Date!');return;}
    const dtFmt=new Date(dt).toLocaleDateString('en-GB',{day:'2-digit',month:'short',year:'numeric'});
    let st='Pending',bc='red';
    if(pd>=tot&&tot>0){st='Paid';bc='green';}
    else if(pd>0){st='Partial';bc='yellow';}
    const count=document.querySelectorAll('.billing-table tbody tr').length+1;
    const billId='#'+String(count).padStart(3,'0');
    const row=document.createElement('tr');
    row.innerHTML=`<td>${billId}</td><td class="td-name">${pat}</td><td>${dtFmt}</td><td>₹${rm.toLocaleString()}</td><td>₹${dr.toLocaleString()}</td><td>₹${md.toLocaleString()}</td><td>₹${lb.toLocaleString()}</td><td>₹${tot.toLocaleString()}</td><td>₹${pd.toLocaleString()}</td><td><span class="badge ${bc}">${st}</span></td><td>${mo}</td>`;
    document.querySelector('.billing-table tbody').appendChild(row);
    const cel=document.querySelector('#page-billing .page-header div');
    if(cel) cel.textContent=count+' bills generated';
    modal.remove();
  });
});

// ===== DARK / LIGHT MODE TOGGLE =====
const toggleBtn = document.createElement('div');
toggleBtn.id = 'themeToggle';
toggleBtn.style.cssText = `
  position:fixed; bottom:20px; right:20px; width:44px; height:44px;
  background:linear-gradient(135deg,#FF4D6D,#F72585);
  border-radius:50%; display:flex; align-items:center;
  justify-content:center; cursor:pointer; z-index:999;
  box-shadow:0 4px 16px rgba(255,77,109,0.4);
  font-size:20px; transition:all 0.3s;
`;
toggleBtn.innerHTML = '☀️';
document.body.appendChild(toggleBtn);

let isLight = false;
toggleBtn.addEventListener('click', () => {
  isLight = !isLight;
  if (isLight) {
    document.documentElement.style.setProperty('--bg',    '#F0F4FF');
    document.documentElement.style.setProperty('--bg2',   '#FFFFFF');
    document.documentElement.style.setProperty('--bg3',   '#E8EDF8');
    document.documentElement.style.setProperty('--card',  '#FFFFFF');
    document.documentElement.style.setProperty('--card2', '#F5F7FF');
    document.documentElement.style.setProperty('--text',  '#0A0E1A');
    document.documentElement.style.setProperty('--text2', '#4A5568');
    document.documentElement.style.setProperty('--text3', '#718096');
    document.documentElement.style.setProperty('--border','rgba(0,0,0,0.08)');
    toggleBtn.innerHTML = '🌙';
    toggleBtn.style.background = 'linear-gradient(135deg,#4361EE,#4CC9F0)';
    toggleBtn.style.boxShadow  = '0 4px 16px rgba(67,97,238,0.4)';
  } else {
    document.documentElement.style.setProperty('--bg',    '#0A0E1A');
    document.documentElement.style.setProperty('--bg2',   '#111827');
    document.documentElement.style.setProperty('--bg3',   '#1A2235');
    document.documentElement.style.setProperty('--card',  '#141B2D');
    document.documentElement.style.setProperty('--card2', '#1E2A3E');
    document.documentElement.style.setProperty('--text',  '#F0F4FF');
    document.documentElement.style.setProperty('--text2', '#8892A4');
    document.documentElement.style.setProperty('--text3', '#5A6478');
    document.documentElement.style.setProperty('--border','rgba(255,255,255,0.07)');
    toggleBtn.innerHTML = '☀️';
    toggleBtn.style.background = 'linear-gradient(135deg,#FF4D6D,#F72585)';
    toggleBtn.style.boxShadow  = '0 4px 16px rgba(255,77,109,0.4)';
  }
});

// ===== SEARCH FUNCTIONALITY =====
document.querySelector('.search-box input').addEventListener('input', function() {
  const query = this.value.trim().toLowerCase();
  if (query.length < 2) {
    const dd = document.getElementById('searchDropdown');
    if (dd) dd.remove();
    return;
  }
  const results = [];
  document.querySelectorAll('#page-patients .patient-card').forEach(card => {
    const name = card.querySelector('.patient-name').textContent.toLowerCase();
    if (name.includes(query)) results.push({ type:'Patient', name:card.querySelector('.patient-name').textContent, page:'patients' });
  });
  document.querySelectorAll('#page-doctors .doctor-card').forEach(card => {
    const name = card.querySelector('.doctor-name').textContent.toLowerCase();
    if (name.includes(query)) results.push({ type:'Doctor', name:card.querySelector('.doctor-name').textContent, page:'doctors' });
  });
  let dropdown = document.getElementById('searchDropdown');
  if (!dropdown) {
    dropdown = document.createElement('div');
    dropdown.id = 'searchDropdown';
    dropdown.style.cssText = `position:absolute;top:64px;right:80px;width:280px;background:#1A2235;border:1px solid rgba(255,255,255,0.1);border-radius:12px;z-index:999;overflow:hidden;box-shadow:0 8px 24px rgba(0,0,0,0.4);`;
    document.body.appendChild(dropdown);
  }
  if (results.length === 0) {
    dropdown.innerHTML = `<div style="padding:16px;font-size:13px;color:#8892A4;text-align:center;">No results found</div>`;
  } else {
    dropdown.innerHTML = results.map(r => `
      <div onclick="showPage('${r.page}',null);document.getElementById('searchDropdown').remove();document.querySelector('.search-box input').value='';"
      style="padding:12px 16px;cursor:pointer;border-bottom:1px solid rgba(255,255,255,0.05);display:flex;align-items:center;gap:10px;"
      onmouseover="this.style.background='#252F45'" onmouseout="this.style.background='transparent'">
        <span style="font-size:10px;padding:3px 8px;border-radius:6px;background:rgba(255,77,109,0.15);color:#FF4D6D;font-weight:600;">${r.type}</span>
        <span style="font-size:13px;color:#F0F4FF;">${r.name}</span>
      </div>`).join('');
  }
});

document.addEventListener('click', e => {
  if (!e.target.closest('.search-box') && !e.target.closest('#searchDropdown')) {
    const dd = document.getElementById('searchDropdown');
    if (dd) dd.remove();
  }
});

// ===== NOTIFICATION BELL =====
const notifications = [
  { icon:'🧑‍⚕️', title:'New Patient Added', msg:'Rahul Gupta admitted to Room 101', time:'2 min ago', color:'#FF4D6D' },
  { icon:'📅', title:'Appointment Scheduled', msg:'Deepak Yadav — 25 Mar 10:30 AM', time:'1 hr ago', color:'#4361EE' },
  { icon:'💳', title:'Payment Pending', msg:'Anita Sharma bill partially paid', time:'3 hrs ago', color:'#FFD166' },
  { icon:'💊', title:'Low Stock Alert', msg:'Amoxicillin 500mg — only 400 left', time:'5 hrs ago', color:'#06D6A0' },
  { icon:'🏥', title:'Room Available', msg:'Room 301 ICU is now available', time:'1 day ago', color:'#4CC9F0' },
];

document.querySelector('.notif-btn').addEventListener('click', function(e) {
  e.stopPropagation();
  let panel = document.getElementById('notifPanel');
  if (panel) { panel.remove(); return; }
  panel = document.createElement('div');
  panel.id = 'notifPanel';
  panel.style.cssText = `position:fixed;top:64px;right:16px;width:320px;background:#1A2235;border:1px solid rgba(255,255,255,0.1);border-radius:16px;z-index:999;box-shadow:0 8px 32px rgba(0,0,0,0.5);overflow:hidden;`;
  panel.innerHTML = `
    <div style="padding:16px 18px;border-bottom:1px solid rgba(255,255,255,0.07);display:flex;justify-content:space-between;align-items:center;">
      <span style="font-family:'Syne',sans-serif;font-size:15px;font-weight:700;">Notifications</span>
      <span style="font-size:11px;color:#FF4D6D;cursor:pointer;font-weight:600;">Mark all read</span>
    </div>
    ${notifications.map(n=>`
      <div style="padding:14px 18px;border-bottom:1px solid rgba(255,255,255,0.05);display:flex;gap:12px;align-items:flex-start;cursor:pointer;"
      onmouseover="this.style.background='#252F45'" onmouseout="this.style.background='transparent'">
        <div style="width:36px;height:36px;border-radius:10px;background:rgba(255,255,255,0.05);display:flex;align-items:center;justify-content:center;font-size:16px;flex-shrink:0;">${n.icon}</div>
        <div style="flex:1;">
          <div style="font-size:13px;font-weight:600;color:#F0F4FF;margin-bottom:3px;">${n.title}</div>
          <div style="font-size:11px;color:#8892A4;margin-bottom:4px;">${n.msg}</div>
          <div style="font-size:10px;color:${n.color};">${n.time}</div>
        </div>
      </div>`).join('')}
    <div style="padding:12px;text-align:center;">
      <span style="font-size:12px;color:#4361EE;cursor:pointer;font-weight:500;">View all notifications</span>
    </div>`;
  document.body.appendChild(panel);
  const dot = document.querySelector('.notif-dot');
  if (dot) dot.style.display = 'none';
});

document.addEventListener('click', e => {
  if (!e.target.closest('.notif-btn') && !e.target.closest('#notifPanel')) {
    const panel = document.getElementById('notifPanel');
    if (panel) panel.remove();
  }
});

// ===== ADMIN PROFILE BUTTON =====
document.querySelector('.user-card').addEventListener('click', function(e) {
  e.stopPropagation();
  let panel = document.getElementById('adminPanel');
  if (panel) { panel.remove(); return; }
  panel = document.createElement('div');
  panel.id = 'adminPanel';
  panel.style.cssText = `position:fixed;bottom:80px;left:16px;width:220px;background:#1A2235;border:1px solid rgba(255,255,255,0.1);border-radius:16px;z-index:999;box-shadow:0 8px 32px rgba(0,0,0,0.5);overflow:hidden;`;
  panel.innerHTML = `
    <div style="padding:16px 18px;border-bottom:1px solid rgba(255,255,255,0.07);text-align:center;">
      <div style="width:52px;height:52px;border-radius:50%;background:linear-gradient(135deg,#4361EE,#4CC9F0);display:flex;align-items:center;justify-content:center;font-weight:700;font-size:20px;color:#fff;margin:0 auto 10px;">A</div>
      <div style="font-size:14px;font-weight:600;color:#F0F4FF;">Admin</div>
      <div style="font-size:11px;color:#8892A4;margin-top:2px;">Super Admin</div>
      <div style="font-size:11px;color:#4CC9F0;margin-top:2px;">admin@medicare.com</div>
    </div>
    <div id="adminMenuItem1" style="padding:12px 18px;cursor:pointer;display:flex;align-items:center;gap:10px;border-bottom:1px solid rgba(255,255,255,0.05);"
      onmouseover="this.style.background='#252F45'" onmouseout="this.style.background='transparent'">
      <span style="font-size:16px;">👤</span><span style="font-size:13px;color:#F0F4FF;">My Profile</span>
    </div>
    <div style="padding:12px 18px;cursor:pointer;display:flex;align-items:center;gap:10px;border-bottom:1px solid rgba(255,255,255,0.05);"
      onmouseover="this.style.background='#252F45'" onmouseout="this.style.background='transparent'">
      <span style="font-size:16px;">⚙️</span><span style="font-size:13px;color:#F0F4FF;">Settings</span>
    </div>
    <div style="padding:12px 18px;cursor:pointer;display:flex;align-items:center;gap:10px;border-bottom:1px solid rgba(255,255,255,0.05);"
      onmouseover="this.style.background='#252F45'" onmouseout="this.style.background='transparent'">
      <span style="font-size:16px;">🔒</span><span style="font-size:13px;color:#F0F4FF;">Change Password</span>
    </div>
    <div style="padding:12px 18px;cursor:pointer;display:flex;align-items:center;gap:10px;"
      onmouseover="this.style.background='#252F45'" onmouseout="this.style.background='transparent'"
      onclick="if(confirm('Are you sure you want to logout?')){document.body.innerHTML='<div style=\'display:flex;align-items:center;justify-content:center;height:100vh;background:#0A0E1A;flex-direction:column;gap:16px;\'><div style=\'font-family:Syne,sans-serif;font-size:28px;font-weight:800;color:#FF4D6D;\'>M+</div><div style=\'font-size:16px;color:#F0F4FF;\'>Logged out successfully!</div></div>';setTimeout(()=>window.location.href='login.html',2000);}">
      <span style="font-size:16px;">🚪</span><span style="font-size:13px;color:#FF4D6D;font-weight:500;">Logout</span>
    </div>`;
  document.body.appendChild(panel);

  document.getElementById('adminMenuItem1').addEventListener('click', () => {
    panel.remove();
    const modal = document.createElement('div');
    modal.style.cssText = `position:fixed;top:0;left:0;width:100%;height:100%;background:rgba(0,0,0,0.7);z-index:999;display:flex;align-items:center;justify-content:center;`;
    modal.innerHTML = `
      <div style="background:#1A2235;border:1px solid rgba(255,255,255,0.1);border-radius:16px;padding:28px;width:400px;max-width:90%;">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:20px;">
          <h2 style="font-family:'Syne',sans-serif;font-size:18px;">My Profile</h2>
          <span id="closeProfile" style="cursor:pointer;font-size:20px;color:#8892A4;">✕</span>
        </div>
        <div style="text-align:center;margin-bottom:20px;">
          <div style="width:70px;height:70px;border-radius:50%;background:linear-gradient(135deg,#4361EE,#4CC9F0);display:flex;align-items:center;justify-content:center;font-weight:700;font-size:26px;color:#fff;margin:0 auto 12px;">A</div>
          <div style="font-size:16px;font-weight:600;color:#F0F4FF;">Admin</div>
          <div style="font-size:12px;color:#4CC9F0;margin-top:4px;">Super Admin</div>
        </div>
        <div style="display:flex;flex-direction:column;gap:10px;">
          <div style="display:flex;justify-content:space-between;padding:10px 14px;background:#0A0E1A;border-radius:8px;"><span style="font-size:12px;color:#8892A4;">Email</span><span style="font-size:12px;color:#F0F4FF;">admin@medicare.com</span></div>
          <div style="display:flex;justify-content:space-between;padding:10px 14px;background:#0A0E1A;border-radius:8px;"><span style="font-size:12px;color:#8892A4;">Role</span><span style="font-size:12px;color:#F0F4FF;">Super Admin</span></div>
          <div style="display:flex;justify-content:space-between;padding:10px 14px;background:#0A0E1A;border-radius:8px;"><span style="font-size:12px;color:#8892A4;">Phone</span><span style="font-size:12px;color:#F0F4FF;">9876500000</span></div>
          <div style="display:flex;justify-content:space-between;padding:10px 14px;background:#0A0E1A;border-radius:8px;"><span style="font-size:12px;color:#8892A4;">Joined</span><span style="font-size:12px;color:#F0F4FF;">01 Jan 2024</span></div>
          <div style="display:flex;justify-content:space-between;padding:10px 14px;background:#0A0E1A;border-radius:8px;"><span style="font-size:12px;color:#8892A4;">Hospital</span><span style="font-size:12px;color:#F0F4FF;">MediCare Hospital</span></div>
        </div>
        <div style="margin-top:20px;text-align:center;">
          <button id="closeProfileBtn" style="padding:10px 24px;border-radius:10px;border:none;background:linear-gradient(135deg,#FF4D6D,#F72585);color:#fff;cursor:pointer;font-size:13px;font-weight:500;">Close</button>
        </div>
      </div>`;
    document.body.appendChild(modal);
    document.getElementById('closeProfile').addEventListener('click', () => modal.remove());
    document.getElementById('closeProfileBtn').addEventListener('click', () => modal.remove());
  });
});

document.addEventListener('click', e => {
  if (!e.target.closest('.user-card') && !e.target.closest('#adminPanel')) {
    const panel = document.getElementById('adminPanel');
    if (panel) panel.remove();
  }
});

// ===== ADD ROOM =====
document.querySelector('#page-rooms .btn-primary').addEventListener('click',()=>{
  const modal=document.createElement('div');
  modal.style.cssText=`position:fixed;top:0;left:0;width:100%;height:100%;background:rgba(0,0,0,0.7);z-index:999;display:flex;align-items:center;justify-content:center;`;
  modal.innerHTML=`<div style="background:#1A2235;border:1px solid rgba(255,255,255,0.1);border-radius:16px;padding:28px;width:480px;max-width:90%;max-height:90vh;overflow-y:auto;">
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:20px;">
      <h2 style="font-family:'Syne',sans-serif;font-size:18px;">Add New Room</h2>
      <span id="xRoom" style="cursor:pointer;font-size:20px;color:#8892A4;">✕</span>
    </div>
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:14px;">
      <div><label style="${LS}">ROOM NUMBER</label><input id="r_no" type="text" placeholder="601" style="${IS}"/></div>
      <div><label style="${LS}">ROOM TYPE</label><select id="r_type" style="${IS}"><option>General</option><option>Private</option><option>ICU</option><option>Semi-Private</option><option>Emergency</option></select></div>
      <div><label style="${LS}">DEPARTMENT</label><select id="r_dept" style="${IS}"><option>Cardiology</option><option>Neurology</option><option>Orthopedics</option><option>Pediatrics</option><option>Emergency</option></select></div>
      <div><label style="${LS}">CAPACITY (Beds)</label><input id="r_cap" type="number" placeholder="1" style="${IS}"/></div>
      <div><label style="${LS}">CHARGES/DAY (₹)</label><input id="r_charges" type="number" placeholder="500" style="${IS}"/></div>
      <div><label style="${LS}">STATUS</label><select id="r_status" style="${IS}"><option value="Available">Available</option><option value="Occupied">Occupied</option><option value="Under Maintenance">Under Maintenance</option></select></div>
    </div>
    <div style="display:flex;gap:10px;margin-top:20px;justify-content:flex-end;">
      <button id="xRoomBtn" style="padding:10px 20px;border-radius:10px;border:1px solid rgba(255,255,255,0.1);background:transparent;color:#8892A4;cursor:pointer;font-size:13px;">Cancel</button>
      <button id="saveRoom" style="padding:10px 24px;border-radius:10px;border:none;background:linear-gradient(135deg,#FF4D6D,#F72585);color:#fff;cursor:pointer;font-size:13px;font-weight:500;">Save Room</button>
    </div>
  </div>`;
  document.body.appendChild(modal);
  document.getElementById('xRoom').addEventListener('click',()=>modal.remove());
  document.getElementById('xRoomBtn').addEventListener('click',()=>modal.remove());
  document.getElementById('saveRoom').addEventListener('click',()=>{
    const no=document.getElementById('r_no').value.trim();
    const type=document.getElementById('r_type').value;
    const dept=document.getElementById('r_dept').value;
    const cap=document.getElementById('r_cap').value||'1';
    const charges=document.getElementById('r_charges').value||'0';
    const status=document.getElementById('r_status').value;
    if(!no){alert('Please enter Room Number!');return;}
    const cl=['linear-gradient(135deg,#FF4D6D,#F72585)','linear-gradient(135deg,#4361EE,#4CC9F0)','linear-gradient(135deg,#06D6A0,#4CC9F0)','linear-gradient(135deg,#FFD166,#FF4D6D)','linear-gradient(135deg,#7B2FBE,#4361EE)'];
    const rc=cl[Math.floor(Math.random()*cl.length)];
    const bc=status==='Available'?'green':status==='Occupied'?'red':'yellow';
    const card=document.createElement('div');
    card.className='patient-card';
    card.innerHTML=`<div class="patient-top"><div class="avatar" style="background:${rc}">${no}</div><div><div class="patient-name">Room ${no}</div><div class="patient-id">${type} • ${dept}</div></div></div>
    <div class="patient-info">
      <div class="info-item"><div class="info-key">Type</div><div class="info-val">${type}</div></div>
      <div class="info-item"><div class="info-key">Capacity</div><div class="info-val">${cap} Bed${cap>1?'s':''}</div></div>
      <div class="info-item"><div class="info-key">Charges/Day</div><div class="info-val" style="color:var(--green)">₹${parseInt(charges).toLocaleString()}</div></div>
      <div class="info-item"><div class="info-key">Status</div><div class="info-val"><span class="badge ${bc}" style="font-size:10px">${status}</span></div></div>
    </div>`;
    document.querySelector('#page-rooms div[style*="grid"]').appendChild(card);
    modal.remove();
  });
});

// ===== ADD MEDICINE =====
document.querySelector('#page-medicine .btn-primary').addEventListener('click',()=>{
  const modal=document.createElement('div');
  modal.style.cssText=`position:fixed;top:0;left:0;width:100%;height:100%;background:rgba(0,0,0,0.7);z-index:999;display:flex;align-items:center;justify-content:center;`;
  modal.innerHTML=`<div style="background:#1A2235;border:1px solid rgba(255,255,255,0.1);border-radius:16px;padding:28px;width:500px;max-width:90%;max-height:90vh;overflow-y:auto;">
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:20px;">
      <h2 style="font-family:'Syne',sans-serif;font-size:18px;">Add New Medicine</h2>
      <span id="xMed" style="cursor:pointer;font-size:20px;color:#8892A4;">✕</span>
    </div>
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:14px;">
      <div style="grid-column:span 2;"><label style="${LS}">MEDICINE NAME</label><input id="m_name" type="text" placeholder="Aspirin 75mg" style="${IS}"/></div>
      <div><label style="${LS}">CATEGORY</label><select id="m_cat" style="${IS}"><option>Antiplatelet</option><option>Analgesic</option><option>Antibiotic</option><option>NSAID</option><option>Antidiabetic</option><option>Antihypertensive</option><option>Other</option></select></div>
      <div><label style="${LS}">MANUFACTURER</label><input id="m_mfr" type="text" placeholder="Sun Pharma" style="${IS}"/></div>
      <div><label style="${LS}">UNIT PRICE (₹)</label><input id="m_price" type="number" placeholder="5.00" style="${IS}"/></div>
      <div><label style="${LS}">STOCK QTY</label><input id="m_stock" type="number" placeholder="100" style="${IS}"/></div>
      <div style="grid-column:span 2;"><label style="${LS}">EXPIRY DATE</label><input id="m_exp" type="date" style="${IS}"/></div>
    </div>
    <div style="display:flex;gap:10px;margin-top:20px;justify-content:flex-end;">
      <button id="xMedBtn" style="padding:10px 20px;border-radius:10px;border:1px solid rgba(255,255,255,0.1);background:transparent;color:#8892A4;cursor:pointer;font-size:13px;">Cancel</button>
      <button id="saveMed" style="padding:10px 24px;border-radius:10px;border:none;background:linear-gradient(135deg,#FF4D6D,#F72585);color:#fff;cursor:pointer;font-size:13px;font-weight:500;">Save Medicine</button>
    </div>
  </div>`;
  document.body.appendChild(modal);
  document.getElementById('xMed').addEventListener('click',()=>modal.remove());
  document.getElementById('xMedBtn').addEventListener('click',()=>modal.remove());
  document.getElementById('saveMed').addEventListener('click',()=>{
    const name=document.getElementById('m_name').value.trim();
    const cat=document.getElementById('m_cat').value;
    const mfr=document.getElementById('m_mfr').value.trim();
    const price=parseFloat(document.getElementById('m_price').value)||0;
    const stock=parseInt(document.getElementById('m_stock').value)||0;
    const exp=document.getElementById('m_exp').value;
    if(!name){alert('Please enter Medicine Name!');return;}
    const expFmt=exp?new Date(exp).toLocaleDateString('en-GB',{day:'2-digit',month:'short',year:'numeric'}):'N/A';
    const count=document.querySelectorAll('#page-medicine tbody tr').length+1;
    const mid='#M'+String(count).padStart(3,'0');
    const bc=stock>500?'green':stock>0?'blue':'red';
    const bt=stock>500?'In Stock':stock>0?'Low Stock':'Out of Stock';
    const row=document.createElement('tr');
    row.innerHTML=`<td>${mid}</td><td class="td-name">${name}</td><td>${cat}</td><td>${mfr||'N/A'}</td><td style="color:var(--green)">₹${price.toFixed(2)}</td><td>${stock}</td><td>${expFmt}</td><td><span class="badge ${bc}">${bt}</span></td>`;
    document.querySelector('#page-medicine tbody').appendChild(row);
    modal.remove();
  });
});

// ===== ADD REPORT =====
document.querySelector('#page-reports .btn-primary').addEventListener('click',()=>{
  const modal=document.createElement('div');
  modal.style.cssText=`position:fixed;top:0;left:0;width:100%;height:100%;background:rgba(0,0,0,0.7);z-index:999;display:flex;align-items:center;justify-content:center;`;
  modal.innerHTML=`<div style="background:#1A2235;border:1px solid rgba(255,255,255,0.1);border-radius:16px;padding:28px;width:480px;max-width:90%;max-height:90vh;overflow-y:auto;">
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:20px;">
      <h2 style="font-family:'Syne',sans-serif;font-size:18px;">Download Report</h2>
      <span id="xRep" style="cursor:pointer;font-size:20px;color:#8892A4;">✕</span>
    </div>
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:14px;">
      <div style="grid-column:span 2;"><label style="${LS}">REPORT TYPE</label><select id="rep_type" style="${IS}"><option>Patient Summary</option><option>Doctor Summary</option><option>Revenue Report</option><option>Appointment Report</option><option>Medicine Stock Report</option><option>Room Occupancy Report</option></select></div>
      <div><label style="${LS}">FROM DATE</label><input id="rep_from" type="date" style="${IS}"/></div>
      <div><label style="${LS}">TO DATE</label><input id="rep_to" type="date" style="${IS}"/></div>
      <div style="grid-column:span 2;"><label style="${LS}">FORMAT</label><select id="rep_fmt" style="${IS}"><option>PDF</option><option>Excel</option><option>CSV</option></select></div>
    </div>
    <div style="display:flex;gap:10px;margin-top:20px;justify-content:flex-end;">
      <button id="xRepBtn" style="padding:10px 20px;border-radius:10px;border:1px solid rgba(255,255,255,0.1);background:transparent;color:#8892A4;cursor:pointer;font-size:13px;">Cancel</button>
      <button id="saveRep" style="padding:10px 24px;border-radius:10px;border:none;background:linear-gradient(135deg,#FF4D6D,#F72585);color:#fff;cursor:pointer;font-size:13px;font-weight:500;">Download</button>
    </div>
  </div>`;
  document.body.appendChild(modal);
  document.getElementById('xRep').addEventListener('click',()=>modal.remove());
  document.getElementById('xRepBtn').addEventListener('click',()=>modal.remove());
  document.getElementById('saveRep').addEventListener('click',()=>{
    const type=document.getElementById('rep_type').value;
    const fmt=document.getElementById('rep_fmt').value;
    const from=document.getElementById('rep_from').value;
    const to=document.getElementById('rep_to').value;
    if(!from||!to){alert('Please select From and To dates!');return;}
    alert(`✅ ${type} (${fmt}) downloaded!\nPeriod: ${from} to ${to}`);
    modal.remove();
  });
});