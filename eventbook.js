
        const form = document.getElementById('bookingForm');
        const modal = document.getElementById('successModal');
        const ticketTypeSelect = document.getElementById('ticketType');
        const quantityInput = document.getElementById('quantity');
        const vipLimitGroup = document.getElementById('vipLimitGroup');
        
        // ตรวจสอบประเภทตั๋วและแสดงข้อความเตือน
        ticketTypeSelect.addEventListener('change', function() {
            const selectedType = this.value;
            if (selectedType === 'VIP' || selectedType === 'Premium') {
                vipLimitGroup.style.display = 'block';
                quantityInput.max = 2;
            } else {
                vipLimitGroup.style.display = 'none';
                quantityInput.max = 5;
            }
        });
        
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // รีเซ็ตข้อความแสดงข้อผิดพลาด
            clearErrors();
            
            // ดึงค่าจากฟอร์ม
            const name = document.getElementById('eventName').value.trim();
            const phone = document.getElementById('eventDate').value.trim();
            const ticketType = document.getElementById('ticketType').value;
            const quantity = parseInt(document.getElementById('quantity').value);
            
            let hasError = false;
            
            // ตรวจสอบชื่อ-นามสกุล (อย่างน้อย 2 คำ)
            if (!name || name.split(' ').filter(word => word.length > 0).length < 2) {
                showError('nameError', 'eventName');
                hasError = true;
            }
            
            // ตรวจสอบเบอร์โทรศัพท์ (10 หลัก ขึ้นต้นด้วย 0)
            const phoneRegex = /^0\d{9}$/;
            if (!phone || !phoneRegex.test(phone)) {
                showError('phoneError', 'eventDate');
                hasError = true;
            }
            
            // ตรวจสอบประเภทตั๋ง
            if (!ticketType) {
                showError('typeError', 'ticketType');
                hasError = true;
            }
            
            // ตรวจสอบจำนวน
            if (!quantity || quantity < 1 || quantity > 5) {
                showError('quantityError', 'quantity');
                hasError = true;
            }
            
            // ตรวจสอบเงื่อนไข VIP/Premium
            if ((ticketType === 'VIP' || ticketType === 'Premium') && quantity > 2) {
                showError('quantityError', 'quantity');
                document.getElementById('quantityError').textContent = 'สำหรับประเภท VIP หรือ Premium จำนวนต้องไม่เกิน 2';
                hasError = true;
            }
            
            if (!hasError) {
                showSuccessModal(name, phone, ticketType, quantity);
            }
        });
        
        function showError(errorId, inputId) {
            document.getElementById(errorId).style.display = 'block';
            document.getElementById(inputId).classList.add('input-error');
            
            // เอาคลาส error ออกหลัง animation เสร็จ
            setTimeout(() => {
                document.getElementById(inputId).classList.remove('input-error');
            }, 500);
        }
        
        function clearErrors() {
            const errorMessages = document.querySelectorAll('.error-message');
            errorMessages.forEach(msg => msg.style.display = 'none');
            
            const inputs = document.querySelectorAll('.form-input, .form-select');
            inputs.forEach(input => input.classList.remove('input-error'));
        }
        
        function showSuccessModal(name, phone, type, quantity) {
            const details = `
                <strong>รายละเอียดการจอง:</strong><br>
                ชื่อ: ${name}<br>
                เบอร์โทร: ${phone}<br>
                ประเภท: ${type}<br>
                จำนวน: ${quantity} ตั๋ว
            `;
            document.getElementById('bookingDetails').innerHTML = details;
            modal.style.display = 'block';
            
            // รีเซ็ตฟอร์ม
            form.reset();
            vipLimitGroup.style.display = 'none';
            quantityInput.max = 5;
        }
        
        function closeModal() {
            modal.style.display = 'none';
        }
        
        // ปิด modal เมื่อคลิกนอกพื้นที่
        window.addEventListener('click', function(e) {
            if (e.target === modal) {
                closeModal();
            }
        });
        
        // เคลียร์ error message เมื่อผู้ใช้พิมพ์
        document.querySelectorAll('.form-input, .form-select').forEach(input => {
            input.addEventListener('input', function() {
                const errorElements = this.parentNode.querySelectorAll('.error-message');
                errorElements.forEach(error => error.style.display = 'none');
            });
        });