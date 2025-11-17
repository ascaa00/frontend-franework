// --- Chart.js line chart with gradient + sample data --- //
document.addEventListener('DOMContentLoaded', function () {
  const ctx = document.getElementById('trendChart').getContext('2d');

  // Create gradient for the dataset
  const gradient = ctx.createLinearGradient(0, 0, 0, 350);
  gradient.addColorStop(0, 'rgba(48,81,255,0.18)');
  gradient.addColorStop(1, 'rgba(48,81,255,0.02)');

  // Sample data (mimics the wireframe shape)
  const labels = Array.from({length: 24}, (_, i) => i); // 0..23 hours
  const todayData = [5,8,12,9,11,20,35,22,18,12,9,6,8,18,38,46,42,36,30,28,24,22,18,10];
  const yesterdayData = [3,6,10,8,10,15,22,32,26,18,10,7,5,12,30,40,36,28,24,22,18,16,12,8];

  const trendChart = new Chart(ctx, {
    type: 'line',
    data: {
      labels: labels,
      datasets: [
        {
          label: 'Today',
          data: todayData,
          tension: 0.4,
          color: '#3051FF',
          borderWidth: 3,
          borderColor: '#3051FF',
          backgroundColor: gradient,
          fill: true,
          pointRadius: 4,
          pointBackgroundColor: '#fff',
          pointBorderColor: '#3051FF',
          pointHoverRadius: 6
        },
        {
          label: 'Yesterday',
          data: yesterdayData,
          tension: 0.4,
          borderWidth: 2,
          borderColor: 'rgba(100,100,120,0.18)',
          backgroundColor: 'rgba(100,100,120,0.05)',
          fill: true,
          pointRadius: 0
        }
      ]
    },
    options: {
      maintainAspectRatio: false,
      plugins: {
        legend: { display: false },
        tooltip: {
          mode: 'index',
          intersect: false
        }
      },
      scales: {
        x: {
          grid: { display: false },
          ticks: { autoSkip: true, maxRotation: 0 }
        },
        y: {
          grid: {
            color: 'rgba(15,23,42,0.03)',
            drawBorder: false
          },
          ticks: { stepSize: 10, color: '#9aa0ad' }
        }
      },
      interaction: { intersect: false, mode: 'index' }
    }
  });


  // --- Simple tasks list logic --- //
  const tasksList = document.getElementById('tasksList');
  const addTaskBtn = document.getElementById('addTaskBtn');
  const newTaskInput = document.getElementById('newTaskInput');
  const createTaskForm = document.getElementById('createTaskForm');

  function createTaskElement(title, tag = 'default', completed = false) {
    const item = document.createElement('div');
    item.className = 'list-group-item d-flex align-items-center justify-content-between';

    const left = document.createElement('div');
    left.className = 'form-check';
    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.className = 'form-check-input me-2';
    checkbox.checked = completed;

    const label = document.createElement('label');
    label.className = 'form-check-label';
    label.textContent = title;

    left.appendChild(checkbox);
    left.appendChild(label);

    const badge = document.createElement('span');
    badge.className = 'badge rounded-pill';
    badge.style.minWidth = '56px';
    badge.style.textAlign = 'center';

    if (tag === 'urgent') {
      badge.classList.add('bg-warning', 'text-dark');
      badge.textContent = 'URGENT';
    } else if (tag === 'new') {
      badge.classList.add('bg-success');
      badge.textContent = 'NEW';
    } else {
      badge.classList.add('bg-secondary');
      badge.textContent = 'DEFAULT';
    }

    item.appendChild(left);
    item.appendChild(badge);

    return item;
  }

  addTaskBtn.addEventListener('click', function () {
    const val = newTaskInput.value.trim();
    if (!val) return;
    tasksList.prepend(createTaskElement(val, 'default'));
    newTaskInput.value = '';
  });

  // Modal create task handler
  createTaskForm.addEventListener('submit', function (ev) {
    ev.preventDefault();
    const title = document.getElementById('taskTitle').value.trim();
    const tag = document.getElementById('taskTag').value;
    const important = document.getElementById('taskImportant').checked;
    if (!title) return;

    const tagType = important ? 'urgent' : tag;
    tasksList.prepend(createTaskElement(title, tagType));
    // close modal
    const modalEl = document.getElementById('createTaskModal');
    const modal = bootstrap.Modal.getInstance(modalEl) || new bootstrap.Modal(modalEl);
    modal.hide();

    // reset form
    createTaskForm.reset();
  });

  // small improvement: toggle checking to add line-through style
  tasksList.addEventListener('change', function (e) {
    if (e.target && e.target.matches('.form-check-input')) {
      const label = e.target.nextElementSibling;
      if (e.target.checked) label.classList.add('text-decoration-line-through', 'text-muted');
      else label.classList.remove('text-decoration-line-through', 'text-muted');
    }
  });
});
