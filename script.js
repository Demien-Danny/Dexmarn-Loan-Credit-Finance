// --------------------- Loan Application ---------------------
const loanForm = document.getElementById('loanForm');
if(loanForm){
  loanForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('name').value.trim();
    const phone = document.getElementById('phone').value.trim();
    const email = document.getElementById('email').value.trim();
    const purpose = document.getElementById('purpose').value.trim();
    const amount = parseFloat(document.getElementById('amount').value);
    const totalDue = amount * 1.4;
    const dueDate = new Date();
    dueDate.setDate(dueDate.getDate() + 14);

    let data = JSON.parse(localStorage.getItem('creditData')) || [];
    data.push({name, phone, email, purpose, amount, totalDue, dueDate: dueDate.toLocaleDateString(), paymentCompleted:false, proof:''});
    localStorage.setItem('creditData', JSON.stringify(data));
    alert("Loan application submitted successfully!");
    loanForm.reset();
  });
}

// --------------------- Search & Proof Upload ---------------------
const searchBtn = document.getElementById('searchBtn');
if(searchBtn){
  searchBtn.addEventListener('click', () => {
    const searchValue = document.getElementById('searchInput').value.trim().toLowerCase();
    const data = JSON.parse(localStorage.getItem('creditData')) || [];
    const userLoan = data.find(entry =>
      entry.name.toLowerCase() === searchValue ||
      entry.phone.toLowerCase() === searchValue ||
      entry.email.toLowerCase() === searchValue
    );
    if(userLoan){
      document.getElementById('loanDetails').style.display = 'block';
      document.getElementById('loanInfo').innerHTML = `
        Name: ${userLoan.name}<br>
        Phone: ${userLoan.phone}<br>
        Email: ${userLoan.email}<br>
        Purpose: ${userLoan.purpose}<br>
        Amount: K${userLoan.amount}<br>
        Total Due: K${userLoan.totalDue.toFixed(2)}<br>
        Due Date: ${userLoan.dueDate}<br>
        Payment Completed: ${userLoan.paymentCompleted ? '✅ Yes' : '❌ No'}
      `;
    } else {
      document.getElementById('loanDetails').style.display = 'none';
      alert("No loan found with the details provided!");
    }
  });
}

const submitProofBtn = document.getElementById('submitProofBtn');
if(submitProofBtn){
  submitProofBtn.addEventListener('click', () => {
    const searchValue = document.getElementById('searchInput').value.trim().toLowerCase();
    const proofFile = document.getElementById('repaymentProof').files[0];
    let data = JSON.parse(localStorage.getItem('creditData')) || [];
    const userIndex = data.findIndex(entry =>
      entry.name.toLowerCase() === searchValue ||
      entry.phone.toLowerCase() === searchValue ||
      entry.email.toLowerCase() === searchValue
    );
    if(userIndex === -1){ alert("No loan found!"); return; }
    if(!proofFile){ alert("Please upload proof of payment!"); return; }

    data[userIndex].paymentCompleted = true;
    data[userIndex].proof = proofFile.name;
    localStorage.setItem('creditData', JSON.stringify(data));
    document.getElementById('paymentStatus').textContent = "✅ Payment proof submitted successfully!";
    document.getElementById('loanInfo').innerHTML += `<br>Proof Uploaded: ${proofFile.name}`;
  });
}

// --------------------- Admin Login ---------------------
const adminLoginBtn = document.getElementById('adminLoginBtn');
if(adminLoginBtn){
  adminLoginBtn.addEventListener('click', () => {
    const user = document.getElementById('adminUser').value.trim();
    const pass = document.getElementById('adminPass').value.trim();
    if(user === 'Demien Danny' && pass === '1242dexmarn'){
      localStorage.setItem('adminLoggedIn', 'true');
      window.location.href = 'dashboard.html';
    } else {
      document.getElementById('loginMsg').textContent = "Invalid credentials!";
    }
  });
}

// --------------------- Admin Dashboard ---------------------
const loanTableBody = document.querySelector('#loanTable tbody');
const renderTable = () => {
  if(!loanTableBody) return;
  let data = JSON.parse(localStorage.getItem('creditData')) || [];
  loanTableBody.innerHTML = '';
  data.forEach(entry => {
    loanTableBody.innerHTML += `
      <tr>
        <td>${entry.name}</td>
        <td>${entry.phone}</td>
        <td>${entry.email}</td>
        <td>${entry.purpose}</td>
        <td>K${entry.amount}</td>
        <td>K${entry.totalDue.toFixed(2)}</td>
        <td>${entry.dueDate}</td>
        <td>${entry.paymentCompleted ? '✅ Yes' : '❌ No'}</td>
        <td>${entry.proof || ''}</td>
      </tr>
    `;
  });
}
renderTable();

const clearRecordsBtn = document.getElementById('clearRecordsBtn');
if(clearRecordsBtn){
  clearRecordsBtn.addEventListener('click', () => {
    let data = JSON.parse(localStorage.getItem('creditData')) || [];
    data = data.filter(entry => !entry.paymentCompleted);
    localStorage.setItem('creditData', JSON.stringify(data));
    renderTable();
  });
}

const logoutBtn = document.getElementById('logoutBtn');
if(logoutBtn){
  logoutBtn.addEventListener('click', () => {
    localStorage.removeItem('adminLoggedIn');
    window.location.href = 'admin.html';
  });
}
