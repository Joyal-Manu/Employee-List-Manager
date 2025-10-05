function addemployeedetails() {
let employeeid=document.getElementById('Employeeid').value;
let employename=document.getElementById('employeename').value;
let salary=document.getElementById('salary').value;
let designation=document.getElementById('Designation').value;
let phone=document.getElementById('Phone').value;
const employee={
    employeeid:employeeid,
    employename:employename,
    salary:salary,
    designation:designation,
    phone:phone
}
localStorage.setItem(employee.employeeid,JSON.stringify(employee));
displayemployee(employee);
}
window.onload = function() {
    let container = document.getElementById('displaycontent');
    container.innerHTML = '';
    
    for (let i = 0; i < localStorage.length; i++) {
        let key = localStorage.key(i);
        let employee = JSON.parse(localStorage.getItem(key));
        
        // **NEW CHECK ADDED HERE**
        // Only display if the object has the 'employeeid' property
        if (employee && employee.employeeid) {
            displayemployee(employee);
        }
    }
};
function displayemployee(employee, containerId='displaycontent') {
    let container = document.getElementById(containerId);

    let row = document.createElement('tr'); 
    row.className = "employee-row"; 


    row.innerHTML = `
        <td>${employee.employeeid}</td>
        <td>${employee.employename}</td>
        <td>${employee.salary}</td>
        <td>${employee.designation}</td>
        <td>${employee.phone}</td>
        <td>
        
            <button type="button" class="btn btn-sm btn-outline-danger delete-btn"> 
                 <i class="fas fa-trash-alt"></i> Delete 
            </button>
        </td>
    `;
    
  
    container.appendChild(row);

    row.querySelector('.delete-btn').addEventListener('click',function(){
        localStorage.removeItem(employee.employeeid);
        container.removeChild(row); //
    });
}
function searchEmployee() {
    let input=document.getElementById('searchInput').value.toLowerCase();
    let containerId='displaycontent';
    let container=document.getElementById(containerId);
    container.innerHTML='';
    for(let i=0;i<localStorage.length;i++){
        let key=localStorage.key(i);
        let employee=JSON.parse(localStorage.getItem(key));
        if(employee.employeeid.toLowerCase().includes(input)||
           employee.employename.toLowerCase().includes(input)||
           employee.salary.toLowerCase().includes(input)||
           employee.designation.toLowerCase().includes(input)||
           employee.phone.toLowerCase().includes(input)){
               displayemployee(employee, containerId);
        }
    }
}
function addemploedetails() {
    document.getElementById('Employeeid').value="";
    document.getElementById('employeename').value="";
    document.getElementById('salary').value="";
    document.getElementById('Designation').value="";
    document.getElementById('Phone').value="";
}
