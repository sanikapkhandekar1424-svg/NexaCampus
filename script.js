
// ==========================================
// NEXACAMPUS - SMART CAMPUS MANAGEMENT
// ==========================================

const $ = id => document.getElementById(id);
const STORAGE = "nexacampus_data_v1";

const departmentsList = [
  "Computer Science",
  "Electronics & Communication",
  "Mechanical Engineering",
  "Civil Engineering",
  "Business Administration",
  "Arts & Humanities"
];

const initialData = {
  students: [
    {id:1,name:"Aarav Sharma",email:"aarav@college.edu",phone:"9876543210",department:"Computer Science",year:"3rd Year",status:"Active"},
    {id:2,name:"Ananya Patel",email:"ananya@college.edu",phone:"9876543211",department:"Electronics & Communication",year:"2nd Year",status:"Active"},
    {id:3,name:"Rohan Deshmukh",email:"rohan@college.edu",phone:"9876543212",department:"Mechanical Engineering",year:"1st Year",status:"Enrolled"},
    {id:4,name:"Priya Singh",email:"priya@college.edu",phone:"9876543213",department:"Civil Engineering",year:"4th Year",status:"Active"},
    {id:5,name:"Kabir Joshi",email:"kabir@college.edu",phone:"9876543214",department:"Business Administration",year:"2nd Year",status:"On Leave"},
    {id:6,name:"Meera Shah",email:"meera@college.edu",phone:"9876543215",department:"Arts & Humanities",year:"3rd Year",status:"Active"}
  ],
  faculty: [
    {id:1,name:"Dr. Neha Kulkarni",email:"neha@college.edu",department:"Computer Science",qualification:"Ph.D.",designation:"Professor"},
    {id:2,name:"Prof. Amit Verma",email:"amit@college.edu",department:"Electronics & Communication",qualification:"M.Tech",designation:"Associate Professor"},
    {id:3,name:"Dr. Sneha Rao",email:"sneha@college.edu",department:"Mechanical Engineering",qualification:"Ph.D.",designation:"HOD"},
    {id:4,name:"Prof. Rahul Mehta",email:"rahul@college.edu",department:"Civil Engineering",qualification:"M.E.",designation:"Assistant Professor"},
    {id:5,name:"Dr. Pooja Nair",email:"pooja@college.edu",department:"Business Administration",qualification:"Ph.D.",designation:"Professor"},
    {id:6,name:"Prof. Karan Shah",email:"karan@college.edu",department:"Arts & Humanities",qualification:"M.A.",designation:"Lecturer"}
  ],
  courses: [
    {id:1,name:"Data Structures & Algorithms",code:"CS301",department:"Computer Science",credits:4,faculty:"Dr. Neha Kulkarni"},
    {id:2,name:"Database Management Systems",code:"CS302",department:"Computer Science",credits:3,faculty:"Dr. Neha Kulkarni"},
    {id:3,name:"Web Development",code:"CS303",department:"Computer Science",credits:3,faculty:"Dr. Neha Kulkarni"},
    {id:4,name:"Machine Learning",code:"CS401",department:"Computer Science",credits:4,faculty:"Prof. Amit Verma"},
    {id:5,name:"Business Analytics",code:"BA201",department:"Business Administration",credits:3,faculty:"Dr. Pooja Nair"},
    {id:6,name:"Digital Marketing",code:"BA202",department:"Business Administration",credits:2,faculty:"Dr. Pooja Nair"}
  ],
  departments: [
    {id:1,name:"Computer Science",head:"Dr. Neha Kulkarni",established:2005,description:"Computing and technology"},
    {id:2,name:"Electronics & Communication",head:"Prof. Amit Verma",established:2008,description:"Electronics and communication"},
    {id:3,name:"Mechanical Engineering",head:"Dr. Sneha Rao",established:2004,description:"Mechanical systems and design"},
    {id:4,name:"Civil Engineering",head:"Prof. Rahul Mehta",established:2006,description:"Construction and infrastructure"},
    {id:5,name:"Business Administration",head:"Dr. Pooja Nair",established:2010,description:"Management and business"},
    {id:6,name:"Arts & Humanities",head:"Prof. Karan Shah",established:2012,description:"Arts and humanities"}
  ],
  attendance: [
    {id:1,student:"Aarav Sharma",course:"Web Development",date:"2026-12-10",status:"Present"},
    {id:2,student:"Ananya Patel",course:"Database Management Systems",date:"2026-12-10",status:"Present"},
    {id:3,student:"Rohan Deshmukh",course:"Machine Learning",date:"2026-12-10",status:"Absent"},
    {id:4,student:"Priya Singh",course:"Data Structures & Algorithms",date:"2026-12-11",status:"Present"},
    {id:5,student:"Kabir Joshi",course:"Business Analytics",date:"2026-12-11",status:"Absent"},
    {id:6,student:"Meera Shah",course:"Digital Marketing",date:"2026-12-11",status:"Present"}
  ],
  timetable: [
    {id:1,day:"Monday",time:"09:00 AM",course:"Web Development",department:"Computer Science",room:"Lab 01"},
    {id:2,day:"Monday",time:"11:00 AM",course:"Database Management Systems",department:"Computer Science",room:"Room 204"},
    {id:3,day:"Tuesday",time:"10:00 AM",course:"Machine Learning",department:"Computer Science",room:"Lab 02"},
    {id:4,day:"Wednesday",time:"12:00 PM",course:"Business Analytics",department:"Business Administration",room:"Room 105"},
    {id:5,day:"Thursday",time:"09:00 AM",course:"Data Structures & Algorithms",department:"Computer Science",room:"Room 201"},
    {id:6,day:"Friday",time:"02:00 PM",course:"Digital Marketing",department:"Business Administration",room:"Room 105"}
  ],
  grades: [
    {id:1,student:"Aarav Sharma",course:"Web Development",marks:92,grade:"A+",semester:"Semester 5"},
    {id:2,student:"Ananya Patel",course:"Database Management Systems",marks:85,grade:"A",semester:"Semester 3"},
    {id:3,student:"Rohan Deshmukh",course:"Machine Learning",marks:76,grade:"B+",semester:"Semester 1"},
    {id:4,student:"Priya Singh",course:"Data Structures & Algorithms",marks:89,grade:"A",semester:"Semester 7"},
    {id:5,student:"Kabir Joshi",course:"Business Analytics",marks:68,grade:"B",semester:"Semester 3"},
    {id:6,student:"Meera Shah",course:"Digital Marketing",marks:95,grade:"A+",semester:"Semester 5"}
  ],
  fees: [
    {id:1,student:"Aarav Sharma",amount:65000,status:"Paid",dueDate:"2026-12-01",paymentMode:"Online"},
    {id:2,student:"Ananya Patel",amount:60000,status:"Pending",dueDate:"2026-12-20",paymentMode:"Not Paid"},
    {id:3,student:"Rohan Deshmukh",amount:55000,status:"Paid",dueDate:"2026-12-01",paymentMode:"UPI"},
    {id:4,student:"Priya Singh",amount:65000,status:"Pending",dueDate:"2026-12-25",paymentMode:"Not Paid"},
    {id:5,student:"Kabir Joshi",amount:60000,status:"Paid",dueDate:"2026-12-01",paymentMode:"Online"},
    {id:6,student:"Meera Shah",amount:58000,status:"Paid",dueDate:"2026-12-01",paymentMode:"UPI"}
  ],
  notices: [
    {id:1,title:"Semester Examination Schedule",category:"Examination",date:"2026-12-10",description:"The semester examination timetable is available at the academic office."},
    {id:2,title:"Library Timing Update",category:"Announcement",date:"2026-12-11",description:"The central library will remain open until 8 PM."},
    {id:3,title:"Project Submission Deadline",category:"Academic",date:"2026-12-12",description:"Students should submit their project reports before the deadline."},
    {id:4,title:"Campus Cleanliness Drive",category:"Event",date:"2026-12-13",description:"All students are invited to participate in the campus cleanliness drive."},
    {id:5,title:"Holiday Announcement",category:"Announcement",date:"2026-12-14",description:"Please check the academic calendar for holiday information."},
    {id:6,title:"Placement Registration",category:"Placement",date:"2026-12-14",description:"Eligible students can register with the placement cell."}
  ],
  events: [
    {id:1,name:"TechFest 2026",date:"2026-12-18",venue:"Main Auditorium",organizer:"Computer Science"},
    {id:2,name:"Annual Sports Meet",date:"2026-12-20",venue:"Sports Ground",organizer:"Sports Committee"},
    {id:3,name:"Innovation Expo",date:"2026-12-22",venue:"Exhibition Hall",organizer:"Innovation Cell"},
    {id:4,name:"Cultural Night",date:"2026-12-24",venue:"Open Stage",organizer:"Cultural Committee"},
    {id:5,name:"Career Guidance Seminar",date:"2026-12-26",venue:"Seminar Hall",organizer:"Placement Cell"},
    {id:6,name:"Alumni Meet",date:"2026-12-28",venue:"Main Auditorium",organizer:"Alumni Association"}
  ]
};

let data = loadData();
let currentPage = "dashboard";
let currentModule = "";
let editingId = null;
let registerMode = false;
let toastTimer;

// MODULE CONFIGURATION

const configs = {
  students: {
    title:"Student Hub",
    subtitle:"Manage student profiles and enrollment",
    singular:"Student",
    fields:[
      ["name","Full Name","text"],
      ["email","Email Address","email"],
      ["phone","Phone Number","tel"],
      ["department","Department","select",departmentsList],
      ["year","Academic Year","select",["1st Year","2nd Year","3rd Year","4th Year"]],
      ["status","Student Status","select",["Active","Enrolled","Graduated","On Leave","Dropped"]]
    ]
  },
  faculty: {
    title:"Faculty Hub",
    subtitle:"Manage teaching staff and departments",
    singular:"Faculty",
    fields:[
      ["name","Full Name","text"],
      ["email","Email Address","email"],
      ["department","Department","select",departmentsList],
      ["qualification","Qualification","text"],
      ["designation","Designation","select",["Professor","Associate Professor","Assistant Professor","HOD","Lecturer"]]
    ]
  },
  courses: {
    title:"Course Studio",
    subtitle:"Manage academic courses and faculty allocation",
    singular:"Course",
    fields:[
      ["name","Course Name","text"],
      ["code","Course Code","text"],
      ["department","Department","select",departmentsList],
      ["credits","Credits","number"],
      ["faculty","Assigned Faculty","text"]
    ]
  },
  departments: {
    title:"Departments",
    subtitle:"Organize departments and academic leadership",
    singular:"Department",
    fields:[
      ["name","Department Name","text"],
      ["head","Department Head","text"],
      ["established","Established Year","number"],
      ["description","Description","textarea"]
    ]
  },
  attendance: {
    title:"Attendance Center",
    subtitle:"Track and manage daily student attendance",
    singular:"Attendance",
    fields:[
      ["student","Student Name","select",null,"students"],
      ["course","Course","select",null,"courses"],
      ["date","Attendance Date","date"],
      ["status","Attendance Status","select",["Present","Absent","Late"]]
    ]
  },
  timetable: {
    title:"Smart Timetable",
    subtitle:"Organize classes, timings and classrooms",
    singular:"Schedule",
    fields:[
      ["day","Day","select",["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"]],
      ["time","Class Time","text"],
      ["course","Course","select",null,"courses"],
      ["department","Department","select",departmentsList],
      ["room","Classroom","text"]
    ]
  },
  grades: {
    title:"Grade Center",
    subtitle:"Manage student academic performance",
    singular:"Grade",
    fields:[
      ["student","Student Name","select",null,"students"],
      ["course","Course","select",null,"courses"],
      ["marks","Marks (out of 100)","number"],
      ["grade","Grade","select",["A+","A","B+","B","C","D","F"]],
      ["semester","Semester","text"]
    ]
  },
  fees: {
    title:"Fee Manager",
    subtitle:"Track student fees and payment status",
    singular:"Fee Record",
    fields:[
      ["student","Student Name","select",null,"students"],
      ["amount","Amount (₹)","number"],
      ["status","Payment Status","select",["Paid","Pending","Overdue"]],
      ["dueDate","Due Date","date"],
      ["paymentMode","Payment Mode","select",["Online","UPI","Cash","Bank Transfer","Not Paid"]]
    ]
  },
  notices: {
    title:"Notice Board",
    subtitle:"Publish important campus announcements",
    singular:"Notice",
    fields:[
      ["title","Notice Title","text"],
      ["category","Category","select",["Academic","Examination","Announcement","Event","Placement"]],
      ["date","Publish Date","date"],
      ["description","Description","textarea"]
    ]
  },
  events: {
    title:"Campus Events",
    subtitle:"Manage upcoming college activities",
    singular:"Event",
    fields:[
      ["name","Event Name","text"],
      ["date","Event Date","date"],
      ["venue","Venue","text"],
      ["organizer","Organizer","text"]
    ]
  }
};

function loadData() {
  try {
    const saved = localStorage.getItem(STORAGE);
    return saved ? {...initialData,...JSON.parse(saved)} : structuredClone(initialData);
  } catch(error) {
    console.error("Data loading error:",error);
    return structuredClone(initialData);
  }
}

function saveData() {
  localStorage.setItem(STORAGE,JSON.stringify(data));
}

function esc(value) {
  return String(value ?? "").replace(/[&<>"']/g,c => ({
    "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"
  })[c]);
}

function showToast(message) {
  $("toast").textContent = message;
  $("toast").classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(()=>$("toast").classList.remove("show"),2600);
}

// AUTHENTICATION

function getUsers() {
  try {
    return JSON.parse(localStorage.getItem("nexacampus_users")) || [
      {username:"admin",password:"admin123",name:"Administrator"}
    ];
  } catch {
    return [{username:"admin",password:"admin123",name:"Administrator"}];
  }
}

function setupAuth() {
  $("switchAuth").addEventListener("click",()=>{
    registerMode = !registerMode;
    $("authName").classList.toggle("hidden",!registerMode);
    $("nameLabel").classList.toggle("hidden",!registerMode);
    $("authName").required = registerMode;
    $("authHeading").textContent = registerMode ? "Create your account" : "Sign in to your campus";
    $("authEyebrow").textContent = registerMode ? "JOIN NEXACAMPUS" : "WELCOME BACK";
    $("authDescription").textContent = registerMode ? "Register to access your campus portal." : "Enter your details to access your dashboard.";
    $("authSubmit").innerHTML = registerMode ? "Create Account" : 'Sign In <i class="fa-solid fa-arrow-right"></i>';
    $("switchText").textContent = registerMode ? "Already have an account?" : "New to NexaCampus?";
    $("switchAuth").textContent = registerMode ? "Sign in" : "Create account";
    $("authMessage").textContent = "";
  });

  $("authForm").addEventListener("submit",e=>{
    e.preventDefault();
    const username = $("authUsername").value.trim();
    const password = $("authPassword").value;
    const users = getUsers();

    if(registerMode) {
      const name = $("authName").value.trim();
      if(!name || !username || password.length < 6) {
        $("authMessage").textContent = "Enter all details. Password must contain at least 6 characters.";
        return;
      }
      if(users.some(u=>u.username.toLowerCase()===username.toLowerCase())) {
        $("authMessage").textContent = "Username already exists.";
        return;
      }
      users.push({username,password,name});
      localStorage.setItem("nexacampus_users",JSON.stringify(users));
      registerMode = false;
      $("authMessage").style.color = "green";
      $("authMessage").textContent = "Account created. Please sign in.";
      $("authName").value = "";
      $("authUsername").value = "";
      $("authPassword").value = "";
      $("switchAuth").click();
      return;
    }

    const user = users.find(u=>u.username===username && u.password===password);
    if(!user) {
      $("authMessage").textContent = "Incorrect username or password.";
      return;
    }
    localStorage.setItem("nexacampus_session",JSON.stringify({name:user.name,username:user.username}));
    enterApp(user.name);
  });
}

function enterApp(name) {
  $("authScreen").classList.add("hidden");
  $("app").classList.remove("hidden");
  $("sideUser").textContent = name;
  document.querySelector(".user-avatar").textContent = name.charAt(0).toUpperCase();
  document.querySelector(".top-avatar").textContent = name.charAt(0).toUpperCase();
  $("todayDate").textContent = new Date().toLocaleDateString("en-IN",{day:"numeric",month:"short",year:"numeric"});
  renderPage();
}

$("logoutBtn").addEventListener("click",()=>{
  localStorage.removeItem("nexacampus_session");
  $("app").classList.add("hidden");
  $("authScreen").classList.remove("hidden");
  $("authForm").reset();
  showToast("Logged out successfully");
});

// NAVIGATION

$("navigation").addEventListener("click",e=>{
  const button = e.target.closest("[data-page]");
  if(!button) return;
  currentPage = button.dataset.page;
  document.querySelectorAll(".nav-item[data-page]").forEach(b=>b.classList.remove("active"));
  button.classList.add("active");
  $("sidebar").classList.remove("open");
  renderPage();
});

$("menuBtn").addEventListener("click",()=>$("sidebar").classList.toggle("open"));

$("themeBtn").addEventListener("click",()=>{
  document.body.classList.toggle("dark");
  const dark = document.body.classList.contains("dark");
  localStorage.setItem("nexacampus_dark",dark);
  $("themeBtn").innerHTML = dark
    ? '<i class="fa-solid fa-sun"></i><span>Light Mode</span>'
    : '<i class="fa-solid fa-moon"></i><span>Dark Mode</span>';
});

if(localStorage.getItem("nexacampus_dark")==="true") {
  document.body.classList.add("dark");
  $("themeBtn").innerHTML = '<i class="fa-solid fa-sun"></i><span>Light Mode</span>';
}

// PAGE RENDERING

function renderPage() {
  if(currentPage==="dashboard") {
    $("pageTitle").textContent = "Overview";
    $("pageSubtitle").textContent = "Your campus at a glance";
    renderDashboard();
  } else if(currentPage==="reports") {
    $("pageTitle").textContent = "Reports & Analytics";
    $("pageSubtitle").textContent = "College performance and statistics";
    renderReports();
  } else {
    const config = configs[currentPage];
    if(!config) return;
    $("pageTitle").textContent = config.title;
    $("pageSubtitle").textContent = config.subtitle;
    renderModule(currentPage);
  }
}

function renderDashboard() {
  const totalStudents = data.students.length;
  const activeStudents = data.students.filter(s=>s.status==="Active").length;
  const totalFaculty = data.faculty.length;
  const totalCourses = data.courses.length;
  const present = data.attendance.filter(a=>a.status==="Present").length;
  const attendanceRate = data.attendance.length
    ? Math.round(present/data.attendance.length*100) : 0;

  const departments = data.departments.length;
  const upcoming = data.events.filter(e=>e.date>=new Date().toISOString().slice(0,10));

  const months = ["Jan","Feb","Mar","Apr","May","Jun"];
  const values = [35,55,43,75,60,90];

  $("pageContainer").innerHTML = `
    <div class="welcome-banner">
      <div><h1>Welcome back, ${esc(JSON.parse(localStorage.getItem("nexacampus_session")||'{"name":"Admin"}').name)} ✨</h1>
      <p>Your campus is connected. Here's what's happening today.</p></div>
      <i class="fa-solid fa-graduation-cap"></i>
    </div>

    <div class="stats-grid">
      ${statCard("fa-user-graduate","Total Students",totalStudents,"blue")}
      ${statCard("fa-chalkboard-user","Faculty Members",totalFaculty,"green")}
      ${statCard("fa-book-open","Active Courses",totalCourses,"purple")}
      ${statCard("fa-building-columns","Departments",departments,"orange")}
    </div>

    <div class="dashboard-grid">
      <div class="panel">
        <div class="panel-heading"><div><h3>Campus Overview</h3><p>Sample monthly activity visualization</p></div><span class="status">Live Data</span></div>
        <div class="chart-bars">
          ${values.map((v,i)=>`<div class="bar-group"><div class="bar" style="height:${v}%"></div><span>${months[i]}</span></div>`).join("")}
        </div>
      </div>
      <div class="panel">
        <div class="panel-heading"><div><h3>Quick Actions</h3><p>Frequently used tools</p></div></div>
        <div class="quick-grid">
          ${quickAction("fa-user-plus","Add Student","students")}
          ${quickAction("fa-chalkboard-user","Add Faculty","faculty")}
          ${quickAction("fa-calendar-check","Attendance","attendance")}
          ${quickAction("fa-chart-pie","View Reports","reports")}
        </div>
      </div>
      <div class="panel">
        <div class="panel-heading"><div><h3>Student Overview</h3><p>Current enrollment statistics</p></div></div>
        <h2>${activeStudents} <span class="muted">active students</span></h2>
        <p class="muted" style="margin-top:10px">Attendance recorded: ${attendanceRate}%</p>
        <div class="progress-track"><div class="progress-value" style="width:${attendanceRate}%"></div></div>
      </div>
      <div class="panel">
        <div class="panel-heading"><div><h3>Upcoming Events</h3><p>Campus activities</p></div></div>
        ${upcoming.slice(0,4).map(e=>`<div class="event-line"><div class="event-dot"></div><div><b>${esc(e.name)}</b><small>${esc(e.date)} · ${esc(e.venue)}</small></div></div>`).join("") || '<p class="muted">No upcoming events.</p>'}
      </div>
    </div>`;
}

function statCard(icon,title,value,color) {
  return `<div class="stat-card"><div class="stat-icon ${color}"><i class="fa-solid ${icon}"></i></div><div><p>${title}</p><h2>${value}</h2></div></div>`;
}

function quickAction(icon,title,page) {
  return `<button class="quick-action" data-quick="${page}"><i class="fa-solid ${icon}"></i><span>${title}</span></button>`;
}

$("pageContainer").addEventListener("click",e=>{
  const button=e.target.closest("[data-quick]");
  if(button) navigateTo(button.dataset.quick);
});

function navigateTo(page) {
  currentPage=page;
  document.querySelectorAll(".nav-item[data-page]").forEach(b=>{
    b.classList.toggle("active",b.dataset.page===page);
  });
  renderPage();
}

// MODULE TABLES

function renderModule(module,query="") {
  const config = configs[module];
  const records = data[module] || [];
  const filtered = records.filter(row=>
    Object.values(row).some(v=>String(v).toLowerCase().includes(query.toLowerCase()))
  );

  const columns = config.fields.map(f=>f[0]);
  const heading = config.fields.map(f=>`<th>${esc(f[1])}</th>`).join("");

  const rows = filtered.map(row=>`
    <tr>
      ${columns.map(key=>{
        let value = row[key] ?? "";
        if(key==="status") return `<td><span class="status ${esc(String(value).toLowerCase().replace(/\s+/g,""))}">${esc(value)}</span></td>`;
        if(key==="amount") value="₹"+Number(value).toLocaleString("en-IN");
        if(key==="marks") value=value+"/100";
        return `<td>${esc(value)}</td>`;
      }).join("")}
      <td>
        <button class="action-btn" data-edit="${row.id}" title="Edit"><i class="fa-solid fa-pen"></i></button>
        <button class="action-btn delete" data-delete="${row.id}" title="Delete"><i class="fa-solid fa-trash"></i></button>
      </td>
    </tr>`).join("");

  $("pageContainer").innerHTML=`
    <div class="section-heading">
      <div><h2>${config.title}</h2><p>${config.subtitle}</p></div>
      <div class="toolbar">
        <div class="search-box"><i class="fa-solid fa-search"></i><input id="tableSearch" placeholder="Search records..." value="${esc(query)}"></div>
        <button class="btn btn-primary small-btn" id="addRecord"><i class="fa-solid fa-plus"></i> Add ${config.singular}</button>
      </div>
    </div>
    <div class="table-panel">
      <div class="table-scroll">
        <table>
          <thead><tr><th>ID</th>${heading}<th>Actions</th></tr></thead>
          <tbody>
            ${rows ? filtered.map(row=>`
              <tr>
                <td>#${row.id}</td>
                ${columns.map(key=>{
                  let value=row[key]??"";
                  if(key==="status") return `<td><span class="status ${esc(String(value).toLowerCase().replace(/\s+/g,""))}">${esc(value)}</span></td>`;
                  if(key==="amount") value="₹"+Number(value).toLocaleString("en-IN");
                  if(key==="marks") value=value+"/100";
                  return `<td>${esc(value)}</td>`;
                }).join("")}
                <td>
                  <button class="action-btn" data-edit="${row.id}" title="Edit"><i class="fa-solid fa-pen"></i></button>
                  <button class="action-btn delete" data-delete="${row.id}" title="Delete"><i class="fa-solid fa-trash"></i></button>
                </td>
              </tr>`).join("") : `<tr><td colspan="${columns.length+2}"><div class="empty-state"><i class="fa-solid fa-folder-open"></i>No records found.</div></td></tr>`}
          </tbody>
        </table>
      </div>
      <div class="table-footer">${filtered.length} of ${records.length} records</div>
    </div>`;

  $("addRecord").addEventListener("click",()=>openModal(module));
  $("tableSearch").addEventListener("input",e=>renderModule(module,e.target.value));

  $("pageContainer").querySelectorAll("[data-edit]").forEach(button=>{
    button.addEventListener("click",()=>openModal(module,Number(button.dataset.edit)));
  });

  $("pageContainer").querySelectorAll("[data-delete]").forEach(button=>{
    button.addEventListener("click",()=>{
      if(!confirm("Are you sure you want to delete this record?")) return;
      data[module]=data[module].filter(r=>r.id!==Number(button.dataset.delete));
      saveData();
      renderModule(module,$("tableSearch")?.value||"");
      showToast("Record deleted successfully");
    });
  });
}

// MODAL FORM

function openModal(module,id=null) {
  currentModule=module;
  editingId=id;
  const config=configs[module];
  const record=id ? data[module].find(r=>r.id===id) : {};

  $("modalTitle").textContent=id ? "Edit "+config.singular : "Add "+config.singular;

  $("modalFields").innerHTML=config.fields.map(field=>{
    const [key,label,type,options,source]=field;
    const value=record?.[key] ?? "";
    let input="";

    if(type==="select") {
      let choices=source
        ? data[source].map(r=>r.name)
        : (options||[]);
      input=`<select name="${key}" required>
        <option value="">Select ${esc(label)}</option>
        ${choices.map(o=>`<option value="${esc(o)}" ${o===value?"selected":""}>${esc(o)}</option>`).join("")}
      </select>`;
    } else if(type==="textarea") {
      input=`<textarea name="${key}" required>${esc(value)}</textarea>`;
    } else {
      input=`<input type="${type}" name="${key}" value="${esc(value)}" ${type==="number"?'min="0"':''} required>`;
    }

    return `<div class="form-group ${type==="textarea"?"full":""}">
      <label>${esc(label)}</label>${input}
    </div>`;
  }).join("");

  $("modalOverlay").classList.remove("hidden");
}

function closeModal() {
  $("modalOverlay").classList.add("hidden");
  $("recordForm").reset();
}

$("closeModal").addEventListener("click",closeModal);
$("cancelModal").addEventListener("click",closeModal);
$("modalOverlay").addEventListener("click",e=>{
  if(e.target===$("modalOverlay")) closeModal();
});

$("recordForm").addEventListener("submit",e=>{
  e.preventDefault();
  const formData=new FormData(e.target);
  const record={};

  for(const [key,value] of formData.entries()) {
    const field=configs[currentModule].fields.find(f=>f[0]===key);
    record[key]=field && field[2]==="number" ? Number(value) : value.trim();
  }

  if(currentModule==="grades") {
    if(record.marks>100) {
      showToast("Marks cannot exceed 100");
      return;
    }
  }

  if(editingId) {
    data[currentModule]=data[currentModule].map(r=>
      r.id===editingId ? {...r,...record} : r
    );
  } else {
    const nextId=Math.max(0,...data[currentModule].map(r=>r.id))+1;
    data[currentModule].push({id:nextId,...record});
  }

  saveData();
  closeModal();
  renderPage();
  showToast(editingId ? "Record updated successfully" : "Record added successfully");
});

// REPORTS

function renderReports() {
  const paid=data.fees.filter(f=>f.status==="Paid");
  const collected=paid.reduce((sum,f)=>sum+Number(f.amount),0);
  const pending=data.fees.filter(f=>f.status!=="Paid")
    .reduce((sum,f)=>sum+Number(f.amount),0);
  const average=data.grades.length
    ? Math.round(data.grades.reduce((sum,g)=>sum+Number(g.marks),0)/data.grades.length)
    : 0;
  const present=data.attendance.filter(a=>a.status==="Present").length;
  const attendance=data.attendance.length
    ? Math.round(present/data.attendance.length*100) : 0;

  $("pageContainer").innerHTML=`
    <div class="section-heading">
      <div><h2>College Performance</h2><p>Live summary calculated from your campus records.</p></div>
      <button class="btn btn-primary" id="exportBtn"><i class="fa-solid fa-download"></i> Export CSV</button>
    </div>
    <div class="report-cards">
      <div class="report-card"><p>Total Students</p><h2>${data.students.length}</h2></div>
      <div class="report-card"><p>Total Faculty</p><h2>${data.faculty.length}</h2></div>
      <div class="report-card"><p>Total Courses</p><h2>${data.courses.length}</h2></div>
      <div class="report-card"><p>Average Marks</p><h2>${average}%</h2></div>
      <div class="report-card"><p>Attendance Rate</p><h2>${attendance}%</h2></div>
      <div class="report-card"><p>Fees Collected</p><h2>₹${collected.toLocaleString("en-IN")}</h2></div>
    </div>
    <div class="panel">
      <div class="panel-heading"><div><h3>Financial Summary</h3><p>Based on fee records</p></div></div>
      <p>Collected: <b>₹${collected.toLocaleString("en-IN")}</b></p>
      <p style="margin-top:15px">Pending: <b>₹${pending.toLocaleString("en-IN")}</b></p>
      <div class="progress-track"><div class="progress-value" style="width:${collected+pending ? collected/(collected+pending)*100 : 0}%"></div></div>
    </div>
    <div class="panel" style="margin-top:18px">
      <div class="panel-heading"><div><h3>Student Department Distribution</h3><p>Number of students in each department</p></div></div>
      ${departmentsList.map(dep=>{
        const count=data.students.filter(s=>s.department===dep).length;
        const percent=data.students.length?count/data.students.length*100:0;
        return `<div class="distribution-row"><span>${esc(dep)}</span><b>${count}</b><div class="progress-track"><div class="progress-value" style="width:${percent}%"></div></div></div>`;
      }).join("")}
    </div>`;

  $("exportBtn").addEventListener("click",exportCSV);
}

// CSV EXPORT

function exportCSV() {
  const headers=["Module","ID","Details"];
  const rows=[];
  Object.entries(data).forEach(([module,records])=>{
    records.forEach(record=>{
      rows.push([module,record.id,Object.entries(record)
        .filter(([key])=>key!=="id")
        .map(([key,value])=>`${key}: ${value}`)
        .join(" | ")]);
    });
  });

  const csv=[headers,...rows]
    .map(row=>row.map(value=>'"'+String(value).replace(/"/g,'""')+'"').join(","))
    .join("\n");

  const blob=new Blob(["\uFEFF"+csv],{type:"text/csv;charset=utf-8;"});
  const url=URL.createObjectURL(blob);
  const link=document.createElement("a");
  link.href=url;
  link.download="NexaCampus_College_Report.csv";
  link.click();
  URL.revokeObjectURL(url);
  showToast("CSV report downloaded");
}

// EXTRA DASHBOARD STYLES

const extraStyle=document.createElement("style");
extraStyle.textContent=`
.muted {color:var(--muted);font-size:11px}
.progress-track {height:8px;background:var(--bg);border-radius:10px;overflow:hidden;margin-top:14px}
.progress-value {height:100%;background:linear-gradient(90deg,#4338ca,#60a5fa);border-radius:10px}
.event-line {display:flex;gap:12px;padding:11px 0;border-bottom:1px solid var(--border)}
.event-dot {width:9px;height:9px;border-radius:50%;background:#6366f1;margin-top:4px;flex-shrink:0}
.event-line b {display:block;font-size:11px}
.event-line small {display:block;font-size:10px;color:var(--muted);margin-top:5px}
.table-footer {padding:13px 16px;color:var(--muted);font-size:10px;border-top:1px solid var(--border)}
.distribution-row {display:grid;grid-template-columns:1fr 30px 1.2fr;align-items:center;gap:12px;margin:17px 0;font-size:11px}
.distribution-row .progress-track {margin:0}
`;
document.head.appendChild(extraStyle);

// INITIALIZATION

setupAuth();

try {
  const session=JSON.parse(localStorage.getItem("nexacampus_session"));
  if(session && session.name) enterApp(session.name);
} catch(error) {
  localStorage.removeItem("nexacampus_session");
}

