const form = document.getElementById("leaveForm");
const tableBody = document.getElementById("tableBody");

form.addEventListener("submit", function(e){
    e.preventDefault();

    const empId = document.getElementById("empId").value;
    const empName = document.getElementById("empName").value;
    const leaveType = document.getElementById("leaveType").value;
    const fromDate = document.getElementById("fromDate").value;
    const toDate = document.getElementById("toDate").value;

    const row = document.createElement("tr");

    row.innerHTML = `
        <td>${empId}</td>
        <td>${empName}</td>
        <td>${leaveType}</td>
        <td>${fromDate}</td>
        <td>${toDate}</td>
        <td>
            <button onclick="deleteRow(this)">
                Delete
            </button>
        </td>
    `;

    tableBody.appendChild(row);

    form.reset();
});

function deleteRow(btn){
    btn.parentElement.parentElement.remove();
}