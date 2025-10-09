function show_date(){
   const now = new Date();

   const options = {
      
        year: 'numeric',   //year
        month: 'long',     // month
        day: 'numeric',    // day in month
      
   };

   document.getElementById('date').innerHTML = now.toLocaleDateString('en-SY' , options);
}

function hours(){
    const now = new Date();

    const options = {
      hour: 'numeric',
      minute:'numeric',
    };

    document.getElementById('hour').innerHTML = now.toLocaleTimeString('en-SY' , options);

}
setInterval(hours, 1000); // كل ثانية

function clear_all(){

}

function add_task() {
  const input = document.querySelector(".input_style");
  const task = input.value.trim();

  if (task === "") {
    return;
  }

  // ابحث عن أول خانة فاضية
  const lines = document.querySelectorAll(".line_style");
  for (let line of lines) {
    const output = line.querySelector(".task_output");
    if (!output.textContent) { // إذا النص فاضي
      output.textContent = task;
      input.value = "";
      updateProgress();
      return;
    }
  }}

// delete button

  document.querySelectorAll('.clear_button').forEach(btn => {
  btn.addEventListener('click', function() {
    const line = this.closest('.line_style');
    const output = line.querySelector('.task_output');
    const checkbox = line.querySelector('.ensure_button');

    if (output) output.innerText = '';
    if (checkbox) checkbox.checked = false;
    updateProgress();
  });
})



function updateProgress() {
  const lines = document.querySelectorAll(".line_style");
  const total = lines.length;
  let completed = 0;

  lines.forEach(line => {
    const checkbox = line.querySelector(".ensure_button");
    if (checkbox && checkbox.checked) completed++;
  });

  // تحديث النص
  const progressNumbers = document.querySelector(".progress_numbers");
  if (progressNumbers) {
    progressNumbers.textContent = `${completed}/${total}`;
  }

  // تحديث عرض الشريط
  const progressBar = document.querySelector(".progress_line");
  if (progressBar) {
    const percent = (completed / total) * 100;
    progressBar.style.width = `${percent}%`;
  }
}

// ربط checkbox لتحديث التقدم تلقائيًا
document.querySelectorAll(".ensure_button").forEach(box => {
  box.addEventListener("change", updateProgress);
});





