$(document).ready(function () {
  const apiUrl = "http://localhost:3001/employee";
  let editId = localStorage.getItem("editId");

  if (editId !== null) {
    $.get(`${apiUrl}/${editId}`)
      .done(function (emp) {
        $('.input-field').first().val(emp.name);
        $(`input[name='profile'][value='${emp.profile}']`).prop("checked", true);
        $(`input[name='gender'][value='${emp.gender.toLowerCase()}']`).prop("checked", true);

        $('.inline-options').eq(1).find("input").each(function () {
          if (emp.department.includes($(this).val())) {
            $(this).prop("checked", true);
          }
        });

        $('.input-salary').val(emp.salary);
        const [date, month, year] = emp.startdate.split(" ");
        $('.date-group input').eq(0).val(date);
        $('.date-group select').val(month);
        $('.date-group input').eq(1).val(year);
        $('.input-field').last().val(emp.notes);
      })
      .fail(function () {
        localStorage.removeItem("editId");
        editId = null;
      });
  }

  // Form validation
function validateForm() {
  let isValid = true;

  // Clear previous errors
  $('.error').removeClass('error');
  $('.error-message').remove();

  const nameInput = $('.input-field').first();
  const name = nameInput.val().trim();
  const namePattern = /^[A-Z][a-zA-Z\s]{2,}$/;
  if (!namePattern.test(name)) {
    nameInput.addClass('error');
    nameInput.after('<span class="error-message error-name">Name should start with a capital and be at least 3 letters.</span>');
    isValid = false;
  }

  const profile = $("input[name='profile']:checked").val();
  if (!profile) {
    $('.profile-options').after('<span class="error-message error-profile">Please select a profile image.</span>');
    isValid = false;
  }

  const gender = $("input[name='gender']:checked").val();
  if (!gender) {
    $('.inline-options').eq(0).after('<span class="error-message error-gender">Please select gender.</span>');
    isValid = false;
  }

  const departments = $('.inline-options').eq(1).find("input:checked");
  if (departments.length === 0) {
    $('.inline-options').eq(1).after('<span class="error-message error-department">Select at least one department.</span>');
    isValid = false;
  }

  const salaryInput = $('.input-salary');
  const salary = salaryInput.val();
  if (!salary || salary.includes("Select")) {
    salaryInput.addClass('error');
    salaryInput.after('<span class="error-message error-salary">Please select a salary.</span>');
    isValid = false;
  }

  const date = $('.date-group input').eq(0).val();
  const month = $('.date-group select').val();
  const year = $('.date-group input').eq(1).val();
  if (!date || !month || !year) {
    $('.date-group').after('<span class="error-message error-date">Please complete the start date.</span>');
    isValid = false;
  }

  return isValid;
}


  // Real-time validation fix
  $('.input-field').first().on('input', function () {
    $(this).removeClass('error').siblings('.error-name').remove();
  });

  $("input[name='profile']").on('change', function () {
    $('.error-profile').remove();
  });

  $("input[name='gender']").on('change', function () {
    $('.error-gender').remove();
  });

  $('.inline-options').eq(1).find("input").on('change', function () {
    $('.error-department').remove();
  });

  $('.input-salary').on('change', function () {
    $(this).removeClass('error').siblings('.error-salary').remove();
  });

  $('.date-group input, .date-group select').on('input change', function () {
    $('.error-date').remove();
  });

  $('#form').submit(function (e) {
    e.preventDefault();
    if (!validateForm()) return;

    const name = $('.input-field').first().val();
    const profile = $("input[name='profile']:checked").val();
    const gender = $("input[name='gender']:checked").val();
    const departments = [];
    $('.inline-options').eq(1).find("input:checked").each(function () {
      departments.push($(this).val());
    });

    const salary = $('.input-salary').val();
    const date = $('.date-group input').eq(0).val();
    const monthText = $('.date-group select option:selected').text();
    const year = $('.date-group input').eq(1).val();
    const startdate = `${date} ${monthText} ${year}`;
    const notes = $('.input-field').last().val();

    const employeeData = {
      ...(editId ? { id: Number(editId) } : {}),
      name,
      profile,
      gender: gender.charAt(0).toUpperCase() + gender.slice(1),
      department: departments,
      salary,
      startdate,
      notes
    };

    const method = editId !== null ? "PUT" : "POST";
    const url = editId !== null ? `${apiUrl}/${editId}` : apiUrl;

    $.ajax({
      url,
      type: method,
      data: JSON.stringify(employeeData),
      contentType: "application/json",
      success: function () {
        localStorage.removeItem("editId");
        window.location.href = "EmpTable.html";
      }
    });
  });

  $('.cancel').on('click', function () {
    localStorage.removeItem("editId");
    window.location.href = "EmpTable.html";
  });
});
