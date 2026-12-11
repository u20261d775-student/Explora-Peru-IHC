let selectedTour = { title: '', price: '' };

// Cambiar entre la sección de Turista y la sección de Empresa
function switchRole(role) {
  const viewTurista = document.getElementById('view-turista');
  const viewEmpresa = document.getElementById('view-empresa');
  const cardTurista = document.getElementById('card-role-turista');
  const cardEmpresa = document.getElementById('card-role-empresa');

  const badgeTurista = cardTurista.querySelector('.role-badge-select');
  const badgeEmpresa = cardEmpresa.querySelector('.role-badge-select');

  if (role === 'turista') {
    viewTurista.classList.remove('hidden');
    viewEmpresa.classList.add('hidden');

    cardTurista.classList.add('active');
    cardEmpresa.classList.remove('active');

    badgeTurista.textContent = 'Vista activa';
    badgeEmpresa.textContent = 'Cambiar a Empresa';
  } else {
    viewTurista.classList.add('hidden');
    viewEmpresa.classList.remove('hidden');

    cardTurista.classList.remove('active');
    cardEmpresa.classList.add('active');

    badgeTurista.textContent = 'Cambiar a Turista';
    badgeEmpresa.textContent = 'Vista activa';
  }
}

// Abrir / Cerrar menú lateral (3 rayas horizontales)
function toggleDrawer(drawerId) {
  const drawer = document.getElementById(drawerId);
  drawer.classList.toggle('open');
}

// Abrir y cerrar modales
function openModal(modalId) {
  document.getElementById(modalId).classList.remove('hidden');
}

function closeModal(modalId) {
  document.getElementById(modalId).classList.add('hidden');
}

// Modal informativo dinámico
function openInfoModal(title, message) {
  document.getElementById('info-modal-title').textContent = title;
  document.getElementById('info-modal-body').textContent = message;
  openModal('modal-info');
}

// Desplazar al inicio
function scrollToTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Buscador en tiempo real ("Busca tu tour")
function filterTours(mode) {
  if (mode === 'turista') {
    const query = document.getElementById('search-turista').value.toLowerCase();
    const items = document.querySelectorAll('.searchable-item');
    items.forEach(item => {
      const title = item.getAttribute('data-title').toLowerCase();
      item.style.display = title.includes(query) ? 'block' : 'none';
    });
  } else {
    const query = document.getElementById('search-empresa').value.toLowerCase();
    const items = document.querySelectorAll('.searchable-empresa');
    items.forEach(item => {
      const title = item.getAttribute('data-title').toLowerCase();
      item.style.display = title.includes(query) ? 'block' : 'none';
    });
  }
}

// Abrir detalle de tour ("Conoce más")
function openTourDetail(title, price, description) {
  selectedTour = { title, price };
  document.getElementById('detail-title').textContent = title;
  document.getElementById('detail-price').textContent = price;
  document.getElementById('detail-desc').textContent = description;
  openModal('modal-tour-detail');
}

// Agregar tour a la maleta del turista
function reservarTour() {
  const lista = document.getElementById('lista-paquetes-adquiridos');
  const countBadge = document.getElementById('turista-bag-count');

  const newItem = document.createElement('div');
  newItem.className = 'list-item';
  newItem.innerHTML = `
    <div>
      <strong>${selectedTour.title}</strong>
      <small>Reserva reciente • ${selectedTour.price}</small>
    </div>
    <span class="status-pill">Confirmado</span>
  `;
  lista.prepend(newItem);

  countBadge.textContent = parseInt(countBadge.textContent, 10) + 1;
  closeModal('modal-tour-detail');
  openModal('modal-maleta-turista');
}

// Simulador de Asistente IA
function sendIaMessage(event) {
  event.preventDefault();
  const input = document.getElementById('ia-input');
  const chatBox = document.getElementById('chat-box');
  const userText = input.value.trim();
  if (!userText) return;

  const userDiv = document.createElement('div');
  userDiv.className = 'user-msg';
  userDiv.textContent = userText;
  chatBox.appendChild(userDiv);

  const botDiv = document.createElement('div');
  botDiv.className = 'bot-msg';
  const lower = userText.toLowerCase();

  if (lower.includes('selva') || lower.includes('iquitos') || lower.includes('tambopata')) {
    botDiv.textContent = 'Para la selva te recomiendo llevar ropa ligera de manga larga, repelente, bloqueador y poncho de lluvia. ¡Nuestro tour "Aventura en la selva" incluye botas de caminata!';
  } else if (lower.includes('cusco') || lower.includes('machu') || lower.includes('frio')) {
    botDiv.textContent = 'En Cusco las mañanas y noches son frías. Lleva casaca cortaviento, gorro y tómate el primer día con calma para aclimatarte.';
  } else if (lower.includes('precio') || lower.includes('pago')) {
    botDiv.textContent = 'Nuestros paquetes van desde S/ 280 hasta S/ 520 por persona e incluyen guías certificados y traslados.';
  } else {
    botDiv.textContent = '¡Excelente consulta! Nuestros tours incluyen asistencia permanente. Puedes revisar disponibilidad en "Destinos" o escribirnos al Centro de Ayuda.';
  }

  setTimeout(() => {
    chatBox.appendChild(botDiv);
    chatBox.scrollTop = chatBox.scrollHeight;
  }, 350);

  input.value = '';
  chatBox.scrollTop = chatBox.scrollHeight;
}

// Envío genérico de formularios
function submitSimpleForm(event, modalId, successMessage) {
  event.preventDefault();
  event.target.reset();
  closeModal(modalId);
  openInfoModal('Confirmación', successMessage);
}

// Actualizar barra de contacto de empresa
function updateContactInfo(event) {
  event.preventDefault();
  const newText = document.getElementById('input-contact-text').value;
  document.getElementById('empresa-contact-text').textContent = newText;
  closeModal('modal-edit-contacto');
  openInfoModal('Datos Actualizados', 'La barra de información de contacto de tu empresa ha sido actualizada.');
}