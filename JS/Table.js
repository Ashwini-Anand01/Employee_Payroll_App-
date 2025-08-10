//json-server --watch db.json --port 3001

$(document).ready(function () {
      const apiUrl = "http://localhost:3001/employee";

      // Toggle search bar
      $('.search-toggle-btn').on('click', function () {
        $('.search-box').toggleClass('visible').focus();
      });

      // Load all employees
      function loadEmployees() {
        $.get(apiUrl, function (employees) {
          const table = $('#employee-data');
          table.empty();

          if (employees.length === 0) {
            table.append('<tr><td colspan="6" style="text-align:center;">No employees found</td></tr>');
            return;
          }

          employees.forEach((emp) => {
            const row = `
              <tr>
               <td>
                <img src="${emp.profile}" class="profile-img" />
                </td>
               <td>${emp.name}</td>
                <td>${emp.gender}</td>
                <td class="emp-department">${emp.department.map(dep => `<span class="department-label">${dep}</span>`).join(' ')}</td>
                <td>${emp.salary}</td>
                <td>${emp.startdate}</td>
                <td>
                  <img src="https://img.icons8.com/material-outlined/24/000000/trash--v1.png"
                       class="action-icon delete-btn"
                       data-id="${emp.id}" alt="Delete" />
                  <img src="https://img.icons8.com/material-outlined/24/000000/edit--v1.png"
                       class="action-icon edit-btn"
                       data-id="${emp.id}" alt="Edit" />
                </td>
              </tr>
            `;
            table.append(row);
          });
        });
      }

      // Load on page load
      loadEmployees();

      // Search filter
      $('.search-box').on('input', function () {
  const keyword = $(this).val().toLowerCase();

  $('#employee-data tr').each(function () {
    const name = $(this).find('td').eq(2).text().toLowerCase();
    const gender = $(this).find('td').eq(3).text().toLowerCase();
     const department = $(this).find('.emp-department').text().toLowerCase();

    const combined = `${name} ${gender} ${department}`;
    $(this).toggle(combined.includes(keyword));
  });
});

      // Delete employee
      $(document).on("click", ".delete-btn", function () {
        const id = $(this).data("id");

        if (confirm("Are you sure you want to delete this employee?")) {
          $.ajax({
            url: `${apiUrl}/${id}`,
            type: "DELETE",
            success: function () {
              loadEmployees(); // Refresh table
            },
            error: function () {
              alert("Failed to delete employee.");
            }
          });
        }
      });

      // Edit employee
      $(document).on("click", ".edit-btn", function () {
        const id = $(this).data("id");
        localStorage.setItem("editId", id);
      location.href="EmpForms.html";
      });
    });