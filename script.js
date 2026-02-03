// Registration Form Functions - SIMPLIFIED VERSION
function nextStep(step) {
    // Simple validation - only check if fields are not empty
    if (step === 2) {
        const fullName = document.getElementById('fullName');
        const phone = document.getElementById('phone');
        const email = document.getElementById('email');
        
        if (!fullName.value.trim() || !phone.value.trim() || !email.value.trim()) {
            alert('يرجى ملء الحقول الأساسية (الاسم، الهاتف، البريد الإلكتروني)');
            return;
        }
    }
    
    if (step === 3) {
        const governorate = document.getElementById('governorate');
        const address = document.getElementById('address');
        
        if (!governorate.value || !address.value.trim()) {
            alert('يرجى اختيار المحافظة وإدخال العنوان');
            return;
        }
    }
    
    document.getElementById(`step${currentStep}-form`).classList.remove('active');
    document.getElementById(`step${currentStep}`).classList.remove('active');
    
    currentStep = step;
    
    document.getElementById(`step${currentStep}-form`).classList.add('active');
    document.getElementById(`step${currentStep}`).classList.add('active');
    document.getElementById(`step${currentStep}`).classList.add('completed');
    
    updateProgressBar();
}

function prevStep(step) {
    document.getElementById(`step${currentStep}-form`).classList.remove('active');
    document.getElementById(`step${currentStep}`).classList.remove('active');
    
    currentStep = step;
    
    document.getElementById(`step${currentStep}-form`).classList.add('active');
    document.getElementById(`step${currentStep}`).classList.add('active');
    
    updateProgressBar();
}

function updateProgressBar() {
    const progress = (currentStep / 3) * 100;
    document.getElementById('progress-bar').style.width = `${progress}%`;
}

// Make ID upload optional
function handleIdUpload(input) {
    const file = input.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = function(e) {
            document.getElementById('idPreviewImage').src = e.target.result;
            document.getElementById('idPreview').style.display = 'block';
            idUploaded = true;
        }
        reader.readAsDataURL(file);
    }
}

function selectPayment(method) {
    selectedPayment = method;
    
    // Remove selected class from all
    document.querySelectorAll('.payment-method').forEach(el => {
        el.classList.remove('selected');
    });
    
    // Add selected class to clicked
    event.currentTarget.classList.add('selected');
}

function submitRegistration() {
    const terms = document.getElementById('terms');
    if (!terms.checked) {
        alert('يجب الموافقة على الشروط والأحكام');
        return;
    }
    
    if (!selectedPayment) {
        alert('يرجى اختيار طريقة الدفع');
        return;
    }
    
    // Show success screen
    document.getElementById('step3-form').classList.remove('active');
    document.getElementById('success-screen').classList.add('active');
    
    // In a real app, you would send the data to your server here
    console.log('Registration submitted successfully!');
    showToast('تم إنشاء حسابك بنجاح! يمكنك الآن إتمام الشراء');
}
// Replace the registration-related JavaScript with this:

// Registration State
let currentStep = 1;
let selectedPayment = 'cash'; // Default to cash on delivery

// Simplified next step function
function nextStep(step) {
    // Simple validation
    if (step === 2) {
        const fullName = document.getElementById('fullName');
        const phone = document.getElementById('phone');
        
        if (!fullName.value.trim()) {
            alert('يرجى إدخال الاسم بالكامل');
            fullName.focus();
            return;
        }
        
        if (!phone.value.trim()) {
            alert('يرجى إدخال رقم الهاتف');
            phone.focus();
            return;
        }
    }
    
    if (step === 3) {
        const governorate = document.getElementById('governorate');
        const address = document.getElementById('address');
        const city = document.getElementById('city');
        
        if (!governorate.value) {
            alert('يرجى اختيار المحافظة');
            return;
        }
        
        if (!address.value.trim()) {
            alert('يرجى إدخال العنوان التفصيلي');
            address.focus();
            return;
        }
        
        if (!city.value.trim()) {
            alert('يرجى إدخال المدينة');
            city.focus();
            return;
        }
        
        // Update order summary with customer info
        updateOrderSummary();
    }
    
    // Change steps
    document.getElementById(`step${currentStep}-form`).classList.remove('active');
    document.getElementById(`step${currentStep}`).classList.remove('active');
    
    currentStep = step;
    
    document.getElementById(`step${currentStep}-form`).classList.add('active');
    document.getElementById(`step${currentStep}`).classList.add('active');
    document.getElementById(`step${currentStep}`).classList.add('completed');
    
    updateProgressBar();
}

function prevStep(step) {
    document.getElementById(`step${currentStep}-form`).classList.remove('active');
    document.getElementById(`step${currentStep}`).classList.remove('active');
    
    currentStep = step;
    
    document.getElementById(`step${currentStep}-form`).classList.add('active');
    document.getElementById(`step${currentStep}`).classList.add('active');
    
    updateProgressBar();
}

function updateProgressBar() {
    const progress = (currentStep / 3) * 100;
    document.getElementById('progress-bar').style.width = `${progress}%`;
}

function selectPayment(method) {
    selectedPayment = method;
    
    // Remove selected class from all
    document.querySelectorAll('.payment-method').forEach(el => {
        el.classList.remove('selected');
    });
    
    // Add selected class to clicked
    event.currentTarget.classList.add('selected');
}

function updateOrderSummary() {
    // Update customer info summary
    document.getElementById('summary-name').textContent = document.getElementById('fullName').value;
    document.getElementById('summary-phone').textContent = document.getElementById('phone').value;
    
    const governorate = document.getElementById('governorate');
    const city = document.getElementById('city').value;
    const address = document.getElementById('address').value;
    document.getElementById('summary-address').textContent = `${governorate.options[governorate.selectedIndex].text} - ${city} - ${address}`;
    
    // Update order items
    const orderItemsList = document.getElementById('order-items-list');
    orderItemsList.innerHTML = '';
    
    let orderTotal = 0;
    
    cart.forEach(item => {
        const itemTotal = item.price * item.quantity;
        orderTotal += itemTotal;
        
        const orderItem = document.createElement('div');
        orderItem.className = 'order-item';
        orderItem.innerHTML = `
            <span>${item.name} (${item.quantity})</span>
            <span>${itemTotal} ج.م</span>
        `;
        orderItemsList.appendChild(orderItem);
    });
    
    // Add shipping cost
    const shippingCost = 30; // Default shipping cost
    orderTotal += shippingCost;
    
    const shippingItem = document.createElement('div');
    shippingItem.className = 'order-item';
    shippingItem.innerHTML = `
        <span>تكلفة الشحن</span>
        <span>${shippingCost} ج.م</span>
    `;
    orderItemsList.appendChild(shippingItem);
    
    document.getElementById('order-total-amount').textContent = `${orderTotal} ج.م`;
}

function submitOrder() {
    if (!selectedPayment) {
        alert('يرجى اختيار طريقة الدفع');
        return;
    }
    
    // Generate order number
    const orderNumber = 'ORD' + Date.now();
    document.getElementById('order-number').textContent = orderNumber;
    
    // Update final total
    document.getElementById('final-total').textContent = document.getElementById('order-total-amount').textContent;
    
    // Update payment method
    const paymentMethods = {
        'cash': 'الدفع عند الاستلام',
        'vodafone-cash': 'فودافون كاش'
    };
    document.getElementById('payment-method').textContent = paymentMethods[selectedPayment];
    
    // Update final customer info
    const customerInfo = `
        <div><strong>الاسم:</strong> ${document.getElementById('fullName').value}</div>
        <div><strong>الهاتف:</strong> ${document.getElementById('phone').value}</div>
        <div><strong>البريد الإلكتروني:</strong> ${document.getElementById('email').value || 'غير محدد'}</div>
        <div><strong>العنوان:</strong> ${document.getElementById('summary-address').textContent}</div>
        <div><strong>ملاحظات:</strong> ${document.getElementById('notes').value || 'لا توجد'}</div>
    `;
    document.getElementById('final-customer-info').innerHTML = customerInfo;
    
    // Show success screen
    document.getElementById('step3-form').classList.remove('active');
    document.getElementById('success-screen').classList.add('active');
    
    // In a real application, you would send this data to your server
    const orderData = {
        orderNumber: orderNumber,
        customer: {
            name: document.getElementById('fullName').value,
            phone: document.getElementById('phone').value,
            email: document.getElementById('email').value,
            address: {
                governorate: document.getElementById('governorate').value,
                city: document.getElementById('city').value,
                details: document.getElementById('address').value,
                landmark: document.getElementById('landmark').value
            }
        },
        items: cart,
        total: cartTotal + 30, // Cart total + shipping
        paymentMethod: selectedPayment,
        notes: document.getElementById('notes').value,
        timestamp: new Date().toISOString()
    };
    
    console.log('Order Data:', orderData);
    
    // Here you would typically send orderData to your backend
    // Example: 
    // fetch('/api/orders', {
    //     method: 'POST',
    //     headers: {'Content-Type': 'application/json'},
    //     body: JSON.stringify(orderData)
    // });
    
    // Clear cart after successful order
    setTimeout(() => {
        cart = [];
        updateCartCount();
        updateCartDisplay();
    }, 2000);
}

function resetRegistrationForm() {
    currentStep = 1;
    selectedPayment = 'cash';
    
    // Reset form steps
    document.querySelectorAll('.form-step').forEach(step => {
        step.classList.remove('active');
    });
    document.getElementById('step1-form').classList.add('active');
    
    document.querySelectorAll('.step').forEach(step => {
        step.classList.remove('active', 'completed');
    });
    document.getElementById('step1').classList.add('active');
    
    // Set cash as default payment
    document.querySelectorAll('.payment-method').forEach(el => {
        el.classList.remove('selected');
    });
    document.querySelector('.payment-method[onclick*="cash"]').classList.add('selected');
    
    // Reset progress bar
    updateProgressBar();
    
    // Hide success screen
    document.getElementById('success-screen').classList.remove('active');
    
    // Don't reset form fields - keep customer info for future orders
}