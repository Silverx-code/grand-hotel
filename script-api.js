/* ================================================
   script-api.js  –  Guest-facing booking app
   ================================================ */
const API_URL = 'api';  // PHP backend

let token      = null;
let currentUser = null;
let selectedRoom = null;
let currentTab   = 'all';
let allBookings  = [];

/* ================================================
   AUTH GUARD  –  runs immediately
   ================================================ */
(function authGuard() {
  token       = sessionStorage.getItem('token');
  const raw   = sessionStorage.getItem('user');
  currentUser = raw ? JSON.parse(raw) : null;

  if (!token || !currentUser) {
    window.location.href = 'login.html';
    return;
  }
  document.getElementById('username').textContent = '👤 ' + currentUser.name;
})();

/* ================================================
   DATE CONSTRAINTS
   ================================================ */
const today = new Date().toISOString().split('T')[0];
document.getElementById('checkin').min  = today;
document.getElementById('checkout').min = today;

document.getElementById('checkin').addEventListener('change', function() {
  const d = new Date(this.value);
  d.setDate(d.getDate() + 1);
  document.getElementById('checkout').min = d.toISOString().split('T')[0];
});

/* ================================================
   HELPERS
   ================================================ */
function authHeaders() {
  return { 'Authorization': `Bearer ${token}`, 'Content-Type': 'application/json' };
}

function fmt(n) {                          // Naira formatter
  return '₦' + Number(n).toLocaleString();
}

function nights(ci, co) {
  return Math.ceil((new Date(co) - new Date(ci)) / 86400000);
}

function showSuccessMessage(msg) {
  const el = document.getElementById('successMessage');
  el.textContent = msg;
  el.classList.add('active');
  setTimeout(() => el.classList.remove('active'), 5000);
}

function logout() {
  sessionStorage.removeItem('token');
  sessionStorage.removeItem('user');
  window.location.href = 'login.html';
}

/* ================================================
   SEARCH ROOMS
   ================================================ */
async function searchRooms() {
  const checkin  = document.getElementById('checkin').value;
  const checkout = document.getElementById('checkout').value;
  const roomType = document.getElementById('roomType').value;
  const guests   = document.getElementById('guests').value;

  if (!checkin || !checkout) {
    alert('⚠️ Please select both check-in and check-out dates');
    return;
  }
  if (new Date(checkout) <= new Date(checkin)) {
    alert('⚠️ Check-out must be after check-in');
    return;
  }

  try {
    const url = `${API_URL}/rooms/search.php?checkin=${checkin}&checkout=${checkout}&roomType=${roomType}&guests=${guests}`;
    const res = await fetch(url);
    displayRooms(await res.json());
  } catch(e) {
    alert('Failed to search – make sure PHP server is running.');
  }
}

/* ================================================
   DISPLAY ROOMS
   ================================================ */
function displayRooms(roomsList) {
  const grid = document.getElementById('roomsGrid');

  if (!roomsList || !roomsList.length) {
    grid.innerHTML = '<div class="empty-state"><h3>No rooms available</h3><p>Try different dates or filters</p></div>';
    return;
  }

  grid.innerHTML = `
    <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(300px,1fr));gap:20px;margin-top:24px;">
      ${roomsList.map(room => `
        <div class="room-card" style="background:#fff;border-radius:12px;overflow:hidden;box-shadow:0 4px 12px rgba(0,0,0,0.08);transition:transform .3s;" onmouseover="this.style.transform='translateY(-4px)'" onmouseout="this.style.transform='translateY(0)'">
          <div style="width:100%;height:200px;overflow:hidden;background:#f0f0f0;">
            <img src="${room.image_url}" alt="${room.room_type} ${room.room_number}"
                 style="width:100%;height:100%;object-fit:cover;"
                 onerror="this.onerror=null;this.parentElement.style.background='linear-gradient(135deg,#8e44ad,#6c3483)';this.style.display='none';this.parentElement.innerHTML+='<div style=\\'width:100%;height:100%;display:flex;align-items:center;justify-content:center;color:#fff;font-size:48px;\\'>🛏️</div>'">
          </div>
          <div style="padding:18px;">
            <div style="display:flex;justify-content:space-between;align-items:flex-start;">
              <h3 style="color:#8e44ad;font-size:18px;margin:0;">${room.room_type} Room</h3>
              <span style="font-size:11px;background:#eee;padding:3px 8px;border-radius:12px;color:#666;">#${room.room_number}</span>
            </div>
            <p style="color:#888;font-size:13px;margin:8px 0 4px;">👥 Up to ${room.capacity} guest${room.capacity>1?'s':''}</p>
            <p style="color:#888;font-size:13px;margin:0 0 12px;">✨ ${room.amenities}</p>
            <div style="display:flex;justify-content:space-between;align-items:flex-end;">
              <div>
                <span style="font-size:24px;color:#8e44ad;font-weight:700;">${fmt(room.price_per_night)}</span>
                <span style="font-size:12px;color:#aaa;">/night</span>
              </div>
              <button class="btn btn-primary" onclick='openBookingModal(${JSON.stringify(room).replace(/'/g,"&#39;")})' style="padding:10px 18px;">Book Now</button>
            </div>
          </div>
        </div>
      `).join('')}
    </div>`;
}

/* ================================================
   BOOKING MODAL
   ================================================ */
function openBookingModal(room) {
  const checkin  = document.getElementById('checkin').value;
  const checkout = document.getElementById('checkout').value;
  if (!checkin || !checkout) { alert('Please select dates'); return; }

  selectedRoom = room;
  const n     = nights(checkin, checkout);
  const total = room.price_per_night * n;

  document.getElementById('bookingDetails').innerHTML = `
    <div style="background:#f9f4fc;border-radius:10px;padding:18px;margin-bottom:8px;">
      <div style="display:flex;justify-content:space-between;margin-bottom:12px;">
        <h3 style="margin:0;color:#1a0a2e;">${room.room_type} – Room ${room.room_number}</h3>
        <span style="font-size:12px;background:#8e44ad;color:#fff;padding:3px 10px;border-radius:12px;">${room.capacity} guest${room.capacity>1?'s':''}</span>
      </div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;font-size:13px;color:#555;">
        <div><strong>Check-in:</strong> ${checkin}</div>
        <div><strong>Check-out:</strong> ${checkout}</div>
        <div><strong>Nights:</strong> ${n}</div>
        <div><strong>Per night:</strong> ${fmt(room.price_per_night)}</div>
      </div>
      <div style="margin-top:14px;padding-top:12px;border-top:1px solid #e8dff0;display:flex;justify-content:space-between;align-items:center;">
        <span style="font-size:14px;color:#555;font-weight:600;">Total</span>
        <span style="font-size:22px;color:#8e44ad;font-weight:700;">${fmt(total)}</span>
      </div>
    </div>
    <p style="font-size:12px;color:#999;text-align:center;">Booking will be made under <strong>${currentUser.name}</strong> (${currentUser.email})</p>`;

  document.getElementById('bookingModal').classList.add('active');
}

function closeModal() {
  document.getElementById('bookingModal').classList.remove('active');
}

/* ================================================
   CONFIRM BOOKING
   ================================================ */
async function confirmBooking() {
  const checkin  = document.getElementById('checkin').value;
  const checkout = document.getElementById('checkout').value;
  const guests   = parseInt(document.getElementById('guests').value);
  const n        = nights(checkin, checkout);
  const total    = selectedRoom.price_per_night * n;

  try {
    const res = await fetch(`${API_URL}/bookings/create.php`, {
      method: 'POST',
      headers: authHeaders(),
      body: JSON.stringify({
        roomId: selectedRoom.room_id,
        checkin, checkout, guests, total
      })
    });
    const result = await res.json();
    if (result.success) {
      closeModal();
      showSuccessMessage(`✅ Booking confirmed! ID: #${result.booking_id}`);
      showBookings();
    } else {
      alert('Booking failed: ' + (result.error || 'Unknown error'));
    }
  } catch(e) {
    alert('Failed to create booking – check server.');
  }
}

/* ================================================
   MY BOOKINGS
   ================================================ */
function showBookings() {
  document.getElementById('searchSection').style.display  = 'none';
  document.getElementById('bookingsSection').classList.add('active');
  loadBookings();
}

function backToSearch() {
  document.getElementById('searchSection').style.display = 'block';
  document.getElementById('bookingsSection').classList.remove('active');
  document.getElementById('allBookingsSection').style.display = 'none';
  document.getElementById('roomInventorySection').style.display = 'none';
}

function showTab(tab, btn) {
  currentTab = tab;
  document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
  if (btn) btn.classList.add('active');
  displayBookings(tab);
}

async function loadBookings() {
  try {
    const res = await fetch(`${API_URL}/bookings/my-bookings.php`, { headers: authHeaders() });
    allBookings = await res.json();
    displayBookings(currentTab);
  } catch(e) { console.error(e); }
}

function displayBookings(filter) {
  const now = new Date();
  let list  = allBookings;

  if (filter === 'upcoming')
    list = allBookings.filter(b => new Date(b.check_in_date) >= now && b.status === 'confirmed');
  else if (filter === 'past')
    list = allBookings.filter(b => new Date(b.check_out_date) < now || b.status === 'cancelled');

  const el = document.getElementById('bookingsList');

  if (!list.length) {
    el.innerHTML = '<div class="empty-state"><h3>No bookings found</h3></div>';
    return;
  }

  el.innerHTML = `
    <table>
      <thead><tr>
        <th>ID</th><th>Room</th><th>Check-in</th><th>Check-out</th><th>Nights</th><th>Total</th><th>Status</th><th>Actions</th>
      </tr></thead>
      <tbody>${list.map(b => `
        <tr>
          <td><strong>#${b.booking_id}</strong></td>
          <td>${b.room_type} – ${b.room_number}</td>
          <td>${b.check_in_date}</td>
          <td>${b.check_out_date}</td>
          <td>${nights(b.check_in_date, b.check_out_date)}</td>
          <td style="color:#8e44ad;font-weight:700;">${fmt(b.total_price)}</td>
          <td><span class="status ${b.status}">${b.status.toUpperCase()}</span></td>
          <td>
            <div style="display:flex;gap:6px;">
              ${b.status === 'confirmed' && new Date(b.check_in_date) > now
                ? `<button class="btn btn-secondary" onclick="cancelBooking(${b.booking_id})" style="padding:5px 10px;font-size:12px;">Cancel</button>` : ''}
              <button class="btn" onclick="deleteBooking(${b.booking_id})" style="padding:5px 10px;font-size:12px;background:#dc3545;color:#fff;">Delete</button>
            </div>
          </td>
        </tr>
      `).join('')}</tbody>
    </table>`;
}

/* ================================================
   CANCEL / DELETE
   ================================================ */
async function cancelBooking(id) {
  if (!confirm('Cancel booking #'+id+'?')) return;
  try {
    const r = await fetch(`${API_URL}/bookings/cancel.php`, {
      method:'PUT', headers: authHeaders(),
      body: JSON.stringify({ bookingId: id })
    });
    if ((await r.json()).success) { showSuccessMessage('✅ Booking cancelled'); await loadBookings(); }
  } catch(e) { alert('Failed'); }
}

async function deleteBooking(id) {
  if (!confirm('⚠️ Permanently delete booking #'+id+'?\nThis cannot be undone!')) return;
  try {
    const r = await fetch(`${API_URL}/bookings/delete.php`, {
      method:'DELETE', headers: authHeaders(),
      body: JSON.stringify({ bookingId: id })
    });
    if ((await r.json()).success) { showSuccessMessage('✅ Booking deleted'); await loadBookings(); }
  } catch(e) { alert('Failed'); }
}

/* ================================================
   ALL BOOKINGS HISTORY
   ================================================ */
async function showAllBookings() {
  document.getElementById('searchSection').style.display = 'none';
  document.getElementById('bookingsSection').classList.remove('active');
  document.getElementById('allBookingsSection').style.display = 'block';
  document.getElementById('roomInventorySection').style.display = 'none';
  await loadAllBookings();
}

async function loadAllBookings() {
  try {
    const res = await fetch(`${API_URL}/bookings/all-history.php`, { headers: authHeaders() });
    const bookingsList = await res.json();
    displayAllBookings(bookingsList);
  } catch(e) {
    console.error(e);
    document.getElementById('allBookingsTable').innerHTML = '<div class="empty-state"><h3>Error loading bookings</h3></div>';
  }
}

function displayAllBookings(bookingsList) {
  const container = document.getElementById('allBookingsTable');
  
  if (!bookingsList || bookingsList.length === 0) {
    container.innerHTML = '<div class="empty-state"><h3>No bookings yet</h3></div>';
    return;
  }

  container.innerHTML = `
    <div style="background: white; padding: 20px; border-radius: 10px;">
      <h3 style="margin-bottom: 15px; color: #8e44ad;">📊 Total Bookings: ${bookingsList.length}</h3>
      <div style="overflow-x: auto;">
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Guest</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Room</th>
              <th>Check-in</th>
              <th>Check-out</th>
              <th>Nights</th>
              <th>Total</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            ${bookingsList.map(booking => `
              <tr>
                <td><strong>#${booking.booking_id}</strong></td>
                <td>${booking.guest_name}</td>
                <td style="font-size:12px;">${booking.email}</td>
                <td style="font-size:12px;">${booking.phone || 'N/A'}</td>
                <td>${booking.room_type} - ${booking.room_number}</td>
                <td>${booking.check_in_date}</td>
                <td>${booking.check_out_date}</td>
                <td>${nights(booking.check_in_date, booking.check_out_date)}</td>
                <td style="color: #8e44ad; font-weight: 700;">${fmt(booking.total_price)}</td>
                <td><span class="status ${booking.status}">${booking.status.toUpperCase()}</span></td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    </div>
  `;
}

/* ================================================
   ROOM INVENTORY
   ================================================ */
async function showRoomInventory() {
  document.getElementById('searchSection').style.display = 'none';
  document.getElementById('bookingsSection').classList.remove('active');
  document.getElementById('allBookingsSection').style.display = 'none';
  document.getElementById('roomInventorySection').style.display = 'block';
  await loadRoomInventory();
}

async function loadRoomInventory() {
  try {
    const res = await fetch(`${API_URL}/rooms/inventory.php`, { headers: authHeaders() });
    const rooms = await res.json();
    displayRoomInventory(rooms);
  } catch(e) {
    console.error(e);
    document.getElementById('roomInventoryTable').innerHTML = '<div class="empty-state"><h3>Error loading inventory</h3></div>';
  }
}

function displayRoomInventory(roomsList) {
  const container = document.getElementById('roomInventoryTable');
  
  if (!roomsList || roomsList.length === 0) {
    container.innerHTML = '<div class="empty-state"><h3>No rooms</h3></div>';
    return;
  }

  const availableCount = roomsList.filter(r => r.status === 'available' && r.active_bookings == 0).length;
  const occupiedCount = roomsList.filter(r => r.active_bookings > 0).length;

  container.innerHTML = `
    <div style="background: white; padding: 20px; border-radius: 10px;">
      <h3 style="margin-bottom: 20px; color: #8e44ad;">🏨 Room Statistics</h3>
      <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 20px; margin-bottom: 30px;">
        <div style="background: #f0f0f0; padding: 20px; border-radius: 8px; text-align: center;">
          <h3 style="color: #8e44ad; font-size: 36px;">${roomsList.length}</h3>
          <p style="color: #666; font-weight: 600;">Total Rooms</p>
        </div>
        <div style="background: #d4edda; padding: 20px; border-radius: 8px; text-align: center;">
          <h3 style="color: #155724; font-size: 36px;">${availableCount}</h3>
          <p style="color: #155724; font-weight: 600;">Available</p>
        </div>
        <div style="background: #f8d7da; padding: 20px; border-radius: 8px; text-align: center;">
          <h3 style="color: #721c24; font-size: 36px;">${occupiedCount}</h3>
          <p style="color: #721c24; font-weight: 600;">Booked</p>
        </div>
      </div>
      <table>
        <thead>
          <tr>
            <th>Room</th>
            <th>Type</th>
            <th>Capacity</th>
            <th>Price</th>
            <th>Amenities</th>
            <th>Status</th>
            <th>Active Bookings</th>
            <th>Next Available</th>
          </tr>
        </thead>
        <tbody>
          ${roomsList.map(room => {
            const isAvailable = room.status === 'available' && room.active_bookings == 0;
            const statusColor = isAvailable ? '#155724' : '#721c24';
            const statusBg = isAvailable ? '#d4edda' : '#f8d7da';
            const statusText = isAvailable ? 'AVAILABLE' : 'BOOKED';
            
            return `
              <tr>
                <td><strong>${room.room_number}</strong></td>
                <td>${room.room_type}</td>
                <td>👥 ${room.capacity}</td>
                <td style="color: #8e44ad; font-weight: 700;">${fmt(room.price_per_night)}</td>
                <td style="font-size:12px;">${room.amenities}</td>
                <td>
                  <span style="background: ${statusBg}; color: ${statusColor}; padding: 5px 10px; border-radius: 15px; font-size: 12px; font-weight: 600;">
                    ${statusText}
                  </span>
                </td>
                <td style="text-align: center;">${room.active_bookings || 0}</td>
                <td style="font-size:12px;">${room.next_available || 'Now'}</td>
              </tr>
            `;
          }).join('')}
        </tbody>
      </table>
    </div>
  `;
}

/* auto-search on load */
searchRooms();
