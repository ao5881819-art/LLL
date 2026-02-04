class TaxiBookingApp {
    constructor() {
        this.map = null;
        this.pickupMarker = null;
        this.destinationMarker = null;
        this.routeLine = null;
        this.selectedDriver = null;
        this.currentBooking = null;
        this.paymentMethods = new Map();
        this.totalAmount = 0;
        
        console.log('=== TAXI BOOKING APP CONSTRUCTOR ===');
        
        this.initializeElements();
        this.attachEventListeners();
        this.setDefaultDateTime();
        this.initializeAnimations();
        this.startRealTimeClock();
        
        console.log('=== APP INITIALIZATION COMPLETE ===');
    }
    
    initializeElements() {
        console.log('Initializing elements...');
        
        // Form elements
        this.pickupInput = document.getElementById('pickupInput');
        this.destinationInput = document.getElementById('destinationInput');
        this.dateInput = document.getElementById('dateInput');
        this.timeInput = document.getElementById('timeInput');
        this.contactPhone = document.getElementById('contactPhone');
        this.searchBtn = document.getElementById('searchBtn');
        this.swapLocations = document.getElementById('swapLocations');
        
        console.log('Form elements initialized:', {
            pickupInput: !!this.pickupInput,
            destinationInput: !!this.destinationInput,
            dateInput: !!this.dateInput,
            timeInput: !!this.timeInput,
            contactPhone: !!this.contactPhone,
            searchBtn: !!this.searchBtn,
            swapLocations: !!this.swapLocations
        });
        
        // Date/Time display elements
        this.currentDateElement = document.getElementById('currentDate');
        this.currentTimeElement = document.getElementById('currentTime');
        this.addToGoogleCalendarBtn = document.getElementById('addToGoogleCalendar');
        this.setNowBtn = document.getElementById('setNow');
        this.contactPhoneDisplay = document.getElementById('contactPhoneDisplay');
        this.bookingDateTime = document.getElementById('bookingDateTime');
        
        // Sections
        this.bookingSection = document.getElementById('bookingSection');
        this.trackingSection = document.getElementById('trackingSection');
        
        // Map and booking elements
        this.mapElement = document.getElementById('map');
        this.distanceElement = document.getElementById('distance');
        this.durationElement = document.getElementById('duration');
        this.driverOptions = document.getElementById('driverOptions');
        this.confirmBookingBtn = document.getElementById('confirmBooking');
        this.cancelBookingBtn = document.getElementById('cancelBooking');
        
        console.log('Booking elements initialized:', {
            driverOptions: !!this.driverOptions,
            confirmBookingBtn: !!this.confirmBookingBtn,
            cancelBookingBtn: !!this.cancelBookingBtn
        });
        
        // Payment modal elements
        this.paymentModal = document.getElementById('paymentModal');
        this.paymentAmount = document.getElementById('paymentAmount');
        this.totalPaid = document.getElementById('totalPaid');
        this.remainingAmount = document.getElementById('remainingAmount');
        this.payFullAmount = document.getElementById('payFullAmount');
        this.closePaymentModal = document.getElementById('closePaymentModal');
        this.cancelPayment = document.getElementById('cancelPayment');
        this.confirmPayment = document.getElementById('confirmPayment');
        this.walletPhoneSection = document.getElementById('walletPhoneSection');
        this.walletPhone = document.getElementById('walletPhone');
        this.cardDetailsSection = document.getElementById('cardDetailsSection');
        this.cardNumber = document.getElementById('cardNumber');
        this.cardExpiry = document.getElementById('cardExpiry');
        this.cardCVV = document.getElementById('cardCVV');
        
        // Toast
        this.toast = document.getElementById('toast');
        this.toastMessage = document.getElementById('toastMessage');
        
        console.log('Elements initialized');
        console.log('Driver options element:', this.driverOptions);
        console.log('Confirm booking button:', this.confirmBookingBtn);
    }
    
    attachEventListeners() {
        console.log('Attaching event listeners...');
        
        if (this.searchBtn) {
            this.searchBtn.addEventListener('click', () => this.searchForCars());
        }
        if (this.swapLocations) {
            this.swapLocations.addEventListener('click', () => this.swapLocations());
        }
        if (this.confirmBookingBtn) {
            console.log('=== ADDING CONFIRM BOOKING LISTENER ===');
            console.log('Button element:', this.confirmBookingBtn);
            console.log('Button disabled state:', this.confirmBookingBtn.disabled);
            
            this.confirmBookingBtn.addEventListener('click', (e) => {
                e.preventDefault();
                console.log('=== CONFIRM BOOKING BUTTON CLICKED! ===');
                console.log('Event object:', e);
                console.log('Selected driver:', this.selectedDriver);
                console.log('Button disabled state:', this.confirmBookingBtn.disabled);
                
                if (this.selectedDriver) {
                    console.log('✅ Driver is selected, showing payment modal');
                    this.showPaymentModal();
                } else {
                    console.log('❌ No driver selected, showing error');
                    this.showToast('الرجاء اختيار السائق أولاً');
                }
            });
            
            console.log('✅ Confirm booking listener added successfully');
        } else {
            console.error('❌ Confirm booking button not found in DOM!');
            console.log('Looking for element with id "confirmBooking"');
            console.log('All buttons on page:', document.querySelectorAll('button'));
        }
        if (this.cancelBookingBtn) {
            this.cancelBookingBtn.addEventListener('click', () => this.cancelBooking());
        }
        
        // Date/Time listeners
        if (this.addToGoogleCalendarBtn) {
            this.addToGoogleCalendarBtn.addEventListener('click', () => this.addToGoogleCalendar());
        }
        
        if (this.setNowBtn) {
            this.setNowBtn.addEventListener('click', () => this.setCurrentDateTime());
        }
        
        // Payment modal listeners
        if (this.closePaymentModal) {
            this.closePaymentModal.addEventListener('click', () => this.closePaymentModalFunc());
        }
        if (this.cancelPayment) {
            this.cancelPayment.addEventListener('click', () => this.closePaymentModalFunc());
        }
        if (this.confirmPayment) {
            this.confirmPayment.addEventListener('click', () => this.processPayment());
        }
        if (this.payFullAmount) {
            this.payFullAmount.addEventListener('click', () => this.payFullAmountFunc());
        }
        
        // Driver selection
        if (this.driverOptions) {
            console.log('=== ADDING DRIVER SELECTION LISTENER ===');
            console.log('Driver options element:', this.driverOptions);
            console.log('Driver cards found:', document.querySelectorAll('.driver-card').length);
            
            this.driverOptions.addEventListener('click', (e) => {
                console.log('=== DRIVER OPTIONS CLICKED ===');
                console.log('Event target:', e.target);
                
                const driverCard = e.target.closest('.driver-card');
                console.log('Closest driver card:', driverCard);
                
                if (driverCard) {
                    console.log('Driver card clicked:', driverCard);
                    console.log('Driver data:', {
                        id: driverCard.dataset.driverId,
                        price: driverCard.dataset.price
                    });
                    this.selectDriver(driverCard);
                } else {
                    console.log('Clicked element is not a driver card');
                    console.log('Clicked element classes:', e.target.className);
                }
            });
        } else {
            console.error('Driver options element not found!');
        }
        
        // Payment method selection
        if (this.paymentModal) {
            this.paymentModal.addEventListener('click', (e) => {
                const paymentOption = e.target.closest('.payment-method-card');
                if (paymentOption) {
                    this.selectPaymentMethod(paymentOption);
                }
                
                // Handle payment amount input
                if (e.target.classList.contains('payment-amount')) {
                    this.updatePaymentSummary();
                }
            });
        }
        
        // Enter key support
        if (this.pickupInput) {
            this.pickupInput.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') this.searchForCars();
            });
        }
        if (this.destinationInput) {
            this.destinationInput.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') this.searchForCars();
            });
        }
        if (this.contactPhone) {
            this.contactPhone.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') this.searchForCars();
            });
        }
        
        // Phone number validation
        if (this.contactPhone) {
            this.contactPhone.addEventListener('input', (e) => {
                this.validateContactPhone();
            });
        }
        
        // Phone number validation
        if (this.walletPhone) {
            this.walletPhone.addEventListener('input', (e) => {
                this.validatePaymentForm();
            });
        }
        
        // Card details validation
        [this.cardNumber, this.cardExpiry, this.cardCVV].forEach(input => {
            if (input) {
                input.addEventListener('input', () => this.validatePaymentForm());
            }
        });
        
        // Add input animations
        [this.pickupInput, this.destinationInput].forEach(input => {
            if (input) {
                input.addEventListener('focus', () => {
                    input.parentElement.classList.add('scale-[1.02]');
                });
                input.addEventListener('blur', () => {
                    input.parentElement.classList.remove('scale-[1.02]');
                });
            }
        });
        
        console.log('Event listeners attached');
    }
    
    startRealTimeClock() {
        const updateDateTime = () => {
            const now = new Date();
            
            // Update header date/time
            const dateOptions = { 
                weekday: 'long', 
                year: 'numeric', 
                month: 'long', 
                day: 'numeric',
                timeZone: 'Africa/Cairo'
            };
            const timeOptions = { 
                hour: '2-digit', 
                minute: '2-digit',
                second: '2-digit',
                hour12: true,
                timeZone: 'Africa/Cairo'
            };
            
            // Make sure elements exist before updating
            const dateElement = document.getElementById('currentDate');
            const timeElement = document.getElementById('currentTime');
            
            if (dateElement) {
                dateElement.textContent = now.toLocaleDateString('ar-EG', dateOptions);
            }
            
            if (timeElement) {
                timeElement.textContent = now.toLocaleTimeString('ar-EG', timeOptions);
            }
            
            // Update form inputs with current time
            this.updateFormDateTime(now);
        };
        
        // Update immediately and then every second
        updateDateTime();
        setInterval(updateDateTime, 1000);
        
        console.log('Real-time clock started');
    }
    
    updateFormDateTime(now) {
        // Only update if inputs are empty to preserve default values
        if (!this.dateInput.value) {
            // Format date for input (YYYY-MM-DD)
            const year = now.getFullYear();
            const month = String(now.getMonth() + 1).padStart(2, '0');
            const day = String(now.getDate()).padStart(2, '0');
            const formattedDate = `${year}-${month}-${day}`;
            this.dateInput.value = formattedDate;
        }
        
        if (!this.timeInput.value) {
            // Format time for input (HH:MM)
            const hours = String(now.getHours()).padStart(2, '0');
            const minutes = String(now.getMinutes()).padStart(2, '0');
            const formattedTime = `${hours}:${minutes}`;
            this.timeInput.value = formattedTime;
        }
    }
    
    initializeAnimations() {
        // Add smooth scroll behavior
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                e.preventDefault();
                const target = document.querySelector(this.getAttribute('href'));
                if (target) {
                    target.scrollIntoView({ behavior: 'smooth' });
                }
            });
        });

        // Add loading states
        this.searchBtn.addEventListener('click', () => {
            this.searchBtn.innerHTML = '<div class="loading-spinner inline-block w-4 h-4 ml-2"></div> جاري البحث...';
            this.searchBtn.disabled = true;
            
            setTimeout(() => {
                this.searchBtn.innerHTML = '<i class="fas fa-search ml-2"></i> بحث عن سائقين متاحين';
                this.searchBtn.disabled = false;
            }, 2000);
        });
    }
    
    setCurrentDateTime() {
        const now = new Date();
        
        // Use Cairo timezone
        const cairoTime = new Date(now.toLocaleString("en-US", {timeZone: "Africa/Cairo"}));
        
        // Format date for input (YYYY-MM-DD)
        const year = cairoTime.getFullYear();
        const month = String(cairoTime.getMonth() + 1).padStart(2, '0');
        const day = String(cairoTime.getDate()).padStart(2, '0');
        const formattedDate = `${year}-${month}-${day}`;
        
        // Format time for input (HH:MM)
        const hours = String(cairoTime.getHours()).padStart(2, '0');
        const minutes = String(cairoTime.getMinutes()).padStart(2, '0');
        const formattedTime = `${hours}:${minutes}`;
        
        this.dateInput.value = formattedDate;
        this.timeInput.value = formattedTime;
        
        // Add animation effect
        this.setNowBtn.classList.add('rotate-180');
        setTimeout(() => {
            this.setNowBtn.classList.remove('rotate-180');
        }, 300);
        
        this.showToast('تم تحديث التاريخ والوقت حسب توقيت القاهرة');
    }
    
    addToGoogleCalendar() {
        const pickup = this.pickupInput.value.trim();
        const destination = this.destinationInput.value.trim();
        const date = this.dateInput.value;
        const time = this.timeInput.value;
        
        if (!pickup || !destination || !date || !time) {
            this.showToast('الرجاء ملء جميع حقول التاريخ والوقت والمواقع');
            return;
        }
        
        // Create Google Calendar event with Cairo timezone
        const startDate = new Date(`${date}T${time}:00`);
        const endDate = new Date(startDate.getTime() + 2 * 60 * 60 * 1000); // Add 2 hours
        
        // Format dates for Google Calendar (UTC format)
        const formatDate = (date) => {
            return date.toISOString().replace(/-|:|\.\d\d\d/g, '');
        };
        
        const title = `رحلة تاكسي: ${pickup} إلى ${destination}`;
        const description = `رحلة تاكسي من ${pickup} إلى ${destination}\nالسائق: ${this.selectedDriver?.name || 'لم يتم التحديد'}\nالسعر: ${this.selectedDriver?.price || 0} جنيه\nالتوقيت: توقيت القاهرة`;
        
        const googleCalendarUrl = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(title)}&dates=${formatDate(startDate)}/${formatDate(endDate)}&details=${encodeURIComponent(description)}&location=${encodeURIComponent(destination)}&ctz=Africa/Cairo`;
        
        // Open Google Calendar in new tab
        window.open(googleCalendarUrl, '_blank');
        
        this.showToast('تم فتح تقويم جوجل بإعدادات توقيت القاهرة');
        
        // Add animation effect
        this.addToGoogleCalendarBtn.classList.add('scale-110');
        setTimeout(() => {
            this.addToGoogleCalendarBtn.classList.remove('scale-110');
        }, 200);
    }
    
    setDefaultDateTime() {
        // Set default values if inputs are empty
        if (!this.dateInput.value) {
            this.dateInput.value = '2026-02-03';
        }
        if (!this.timeInput.value) {
            this.timeInput.value = '22:57';
        }
    }
    
    swapLocations() {
        const temp = this.pickupInput.value;
        this.pickupInput.value = this.destinationInput.value;
        this.destinationInput.value = temp;
        this.showToast('تم تبديل المواقع');
    }
    
    async searchForCars() {
        console.log('Searching for cars...');
        
        const pickup = this.pickupInput.value.trim();
        const destination = this.destinationInput.value.trim();
        const contactPhone = this.contactPhone ? this.contactPhone.value.trim() : '';
        
        console.log('Pickup:', pickup, 'Destination:', destination, 'Contact:', contactPhone);
        
        if (!pickup || !destination) {
            this.showToast('الرجاء إدخال موقع الانطلاق والوجهة');
            return;
        }
        
        if (!contactPhone) {
            this.showToast('الرجاء إدخال رقم التواصل');
            return;
        }
        
        // Validate phone number
        const phoneRegex = /^01[0-9]{9}$/;
        if (!phoneRegex.test(contactPhone)) {
            this.showToast('الرجاء إدخال رقم هاتف مصري صحيح (01xxxxxxxxx)');
            return;
        }
        
        this.showToast('جاري البحث عن سائقين متاحين...');
        
        // Show booking section
        if (this.bookingSection) {
            this.bookingSection.classList.remove('hidden');
        }
        
        // Simulate route calculation (without map)
        setTimeout(() => {
            const distance = Math.floor(Math.random() * 10) + 5; // 5-15 km
            const duration = Math.floor(Math.random() * 20) + 10; // 10-30 min
            
            if (this.distanceElement) {
                this.distanceElement.textContent = `${distance} كم`;
            }
            if (this.durationElement) {
                this.durationElement.textContent = `${duration} دقيقة`;
            }
            
            this.showToast(`تم العثور على ${document.querySelectorAll('.driver-card').length} سائقين متاحين!`);
        }, 1500);
        
        // Scroll to booking section
        if (this.bookingSection) {
            this.bookingSection.scrollIntoView({ behavior: 'smooth' });
        }
        
        console.log('Search completed');
    }
    
    initializeMap() {
        // Initialize Leaflet map centered on Cairo
        this.map = L.map('map').setView([30.0444, 31.2357], 12);
        
        // Add tile layer
        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
            attribution: '© OpenStreetMap contributors'
        }).addTo(this.map);
        
        // Add sample markers for pickup and destination
        this.addSampleMarkers();
    }
    
    addSampleMarkers() {
        // Sample coordinates in Cairo
        const pickupCoords = [30.0444, 31.2357];
        const destinationCoords = [30.0544, 31.2457];
        
        // Custom icons
        const pickupIcon = L.divIcon({
            html: '<div class="bg-green-500 text-white rounded-full w-8 h-8 flex items-center justify-center"><i class="fas fa-map-marker-alt"></i></div>',
            iconSize: [32, 32],
            className: 'custom-marker'
        });
        
        const destinationIcon = L.divIcon({
            html: '<div class="bg-red-500 text-white rounded-full w-8 h-8 flex items-center justify-center"><i class="fas fa-flag-checkered"></i></div>',
            iconSize: [32, 32],
            className: 'custom-marker'
        });
        
        this.pickupMarker = L.marker(pickupCoords, { icon: pickupIcon }).addTo(this.map);
        this.destinationMarker = L.marker(destinationCoords, { icon: destinationIcon }).addTo(this.map);
        
        // Fit map to show both markers
        const group = new L.featureGroup([this.pickupMarker, this.destinationMarker]);
        this.map.fitBounds(group.getBounds().pad(0.1));
        
        // Draw route line
        this.routeLine = L.polyline([pickupCoords, destinationCoords], {
            color: '#3b82f6',
            weight: 4,
            opacity: 0.7
        }).addTo(this.map);
    }
    
    async calculateRoute(pickup, destination) {
        // Simulate route calculation
        return new Promise((resolve) => {
            setTimeout(() => {
                const distance = (Math.random() * 15 + 5).toFixed(1);
                const duration = Math.floor(Math.random() * 20 + 10);
                
                this.distanceElement.textContent = `${distance} كم`;
                this.durationElement.textContent = `${duration} دقيقة`;
                
                resolve();
            }, 1500);
        });
    }
    
    selectDriver(driverCard) {
        console.log('=== SELECT DRIVER FUNCTION CALLED ===');
        console.log('Driver card element:', driverCard);
        
        // Remove previous selection
        document.querySelectorAll('.driver-card').forEach(card => {
            card.classList.remove('selected', 'border-blue-500', 'bg-blue-50');
        });
        
        // Add selection to clicked driver
        driverCard.classList.add('selected', 'border-blue-500', 'bg-blue-50');
        
        // Get driver info
        const driverName = driverCard.querySelector('.font-semibold');
        const driverPrice = driverCard.dataset.price;
        
        console.log('Driver name element:', driverName);
        console.log('Driver name text:', driverName ? driverName.textContent : 'NOT FOUND');
        console.log('Driver price:', driverPrice);
        
        this.selectedDriver = {
            id: driverCard.dataset.driverId,
            name: driverName ? driverName.textContent : 'Unknown',
            price: parseFloat(driverPrice) || 0
        };
        
        console.log('Selected driver object:', this.selectedDriver);
        
        // Enable confirm button
        const confirmBtn = document.getElementById('confirmBooking');
        console.log('Confirm button element:', confirmBtn);
        
        if (confirmBtn) {
            confirmBtn.disabled = false;
            console.log('Confirm button enabled! Disabled state:', confirmBtn.disabled);
            
            // Add visual feedback
            confirmBtn.classList.add('ring-2', 'ring-green-500', 'ring-offset-2');
            setTimeout(() => {
                confirmBtn.classList.remove('ring-2', 'ring-green-500', 'ring-offset-2');
            }, 1000);
            
        } else {
            console.error('Confirm button not found!');
        }
        
        this.showToast(`تم اختيار السائق: ${this.selectedDriver.name}`);
        console.log('=== SELECT DRIVER FUNCTION COMPLETED ===');
    }
    
    showPaymentModal() {
        console.log('showPaymentModal called');
        console.log('Selected driver:', this.selectedDriver);
        
        if (!this.selectedDriver) {
            console.log('No driver selected, showing error');
            this.showToast('الرجاء اختيار السائق أولاً');
            return;
        }
        
        console.log('Showing payment modal');
        
        // Set payment amount
        this.totalAmount = this.selectedDriver.price;
        this.paymentAmount.textContent = `${this.totalAmount} جنيه`;
        
        // Set booking details
        document.getElementById('driverName').textContent = this.selectedDriver.name;
        document.getElementById('pickupLocation').textContent = this.pickupInput.value;
        document.getElementById('destinationLocation').textContent = this.destinationInput.value;
        document.getElementById('contactPhoneDisplay').textContent = this.contactPhone ? this.contactPhone.value.trim() : '--';
        document.getElementById('bookingDateTime').textContent = `${this.dateInput.value} ${this.timeInput.value}`;
        
        // Reset payment methods
        this.paymentMethods.clear();
        this.updatePaymentSummary();
        
        // Show modal
        console.log('Adding classes to modal');
        this.paymentModal.classList.remove('hidden');
        this.paymentModal.classList.add('flex');
        
        console.log('Payment modal should be visible now');
        
        // Reset payment selection
        this.resetPaymentSelection();
    }
    
    closePaymentModalFunc() {
        this.paymentModal.classList.add('hidden');
        this.paymentModal.classList.remove('flex');
        this.resetPaymentSelection();
    }
    
    resetPaymentSelection() {
        console.log('Resetting payment selection');
        
        document.querySelectorAll('.payment-method-card').forEach(card => {
            card.classList.remove('border-blue-500', 'bg-blue-50', 'selected');
            const checkIcon = card.querySelector('.fa-check-circle');
            if (checkIcon) {
                checkIcon.classList.add('hidden');
            }
        });
        
        if (this.walletPhoneSection) {
            this.walletPhoneSection.classList.add('hidden');
        }
        if (this.cardDetailsSection) {
            this.cardDetailsSection.classList.add('hidden');
        }
        if (this.confirmPayment) {
            this.confirmPayment.disabled = true;
        }
        
        // Clear payment methods
        this.paymentMethods.clear();
        
        console.log('Payment selection reset completed');
    }
    
    payFullAmountFunc() {
        // Reset all payment methods first
        this.resetPaymentSelection();
        
        // Select cash payment and set full amount
        const cashOption = document.querySelector('[data-payment="cash"]');
        if (cashOption) {
            cashOption.classList.add('border-blue-500', 'bg-blue-50', 'selected');
            cashOption.querySelector('.fa-check-circle').classList.remove('hidden');
            
            // Store payment method
            this.paymentMethods.set('cash', {
                amount: this.totalAmount,
                element: cashOption
            });
            
            // Update summary
            this.updatePaymentSummary();
            
            // Enable confirm button
            if (this.confirmPayment) {
                this.confirmPayment.disabled = false;
            }
            
            this.showToast('تم تحديد المبلغ بالكامل للدفع كاش');
        }
    }
    
    selectPaymentMethod(paymentOption) {
        console.log('Selecting payment method:', paymentOption);
        
        const paymentType = paymentOption.dataset.payment;
        const checkIcon = paymentOption.querySelector('.fa-check-circle');
        
        console.log('Payment type:', paymentType);
        console.log('Check icon:', checkIcon);
        
        // Toggle selection
        if (paymentOption.classList.contains('selected')) {
            // Deselect if already selected
            paymentOption.classList.remove('border-blue-500', 'bg-blue-50', 'selected');
            checkIcon.classList.add('hidden');
            this.paymentMethods.delete(paymentType);
            
            // Hide input fields if no wallet payment selected
            const hasWalletPayment = Array.from(this.paymentMethods.keys()).some(key => 
                ['vodafone', 'etisalat', 'orange', 'wecell'].includes(key)
            );
            const hasCardPayment = this.paymentMethods.has('card');
            
            if (!hasWalletPayment) {
                this.walletPhoneSection.classList.add('hidden');
            }
            if (!hasCardPayment) {
                this.cardDetailsSection.classList.add('hidden');
            }
        } else {
            // Remove previous selection
            document.querySelectorAll('.payment-method-card').forEach(card => {
                card.classList.remove('border-blue-500', 'bg-blue-50', 'selected');
                const icon = card.querySelector('.fa-check-circle');
                if (icon) icon.classList.add('hidden');
            });
            
            // Select new payment method
            paymentOption.classList.add('border-blue-500', 'bg-blue-50', 'selected');
            checkIcon.classList.remove('hidden');
            
            // Store payment method with full amount
            this.paymentMethods.clear();
            this.paymentMethods.set(paymentType, {
                amount: this.totalAmount,
                element: paymentOption
            });
            
            console.log('Payment methods stored:', Array.from(this.paymentMethods.entries()));
            
            // Show/hide relevant input fields
            this.walletPhoneSection.classList.add('hidden');
            this.cardDetailsSection.classList.add('hidden');
            
            if (['vodafone', 'etisalat', 'orange', 'wecell'].includes(paymentType)) {
                console.log('Showing wallet phone section');
                this.walletPhoneSection.classList.remove('hidden');
                // Auto-fill the wallet number
                if (this.walletPhone) {
                    this.walletPhone.value = '01119243605';
                }
            } else if (paymentType === 'card') {
                console.log('Showing card details section');
                this.cardDetailsSection.classList.remove('hidden');
            }
        }
        
        this.updatePaymentSummary();
        this.validatePaymentForm();
    }
    
    updatePaymentSummary() {
        let totalPaid = 0;
        
        // Calculate total from selected payment method
        this.paymentMethods.forEach((payment) => {
            totalPaid += payment.amount;
        });
        
        // Update summary
        this.totalPaid.textContent = `${totalPaid.toFixed(2)} جنيه`;
        
        const remaining = this.totalAmount - totalPaid;
        if (remaining <= 0) {
            this.remainingAmount.textContent = '0 جنيه';
            this.remainingAmount.classList.remove('text-red-600');
            this.remainingAmount.classList.add('text-green-600');
        } else {
            this.remainingAmount.textContent = `${remaining.toFixed(2)} جنيه`;
            this.remainingAmount.classList.remove('text-green-600');
            this.remainingAmount.classList.add('text-red-600');
        }
    }
    
    validateContactPhone() {
        if (!this.contactPhone) return;
        
        const phone = this.contactPhone.value.trim();
        const phoneRegex = /^01[0-9]{9}$/;
        
        if (phone && !phoneRegex.test(phone)) {
            this.contactPhone.classList.add('border-red-500');
            this.contactPhone.classList.remove('border-gray-200');
        } else {
            this.contactPhone.classList.remove('border-red-500');
            this.contactPhone.classList.add('border-gray-200');
        }
    }
    
    validatePaymentForm() {
        let isValid = false;
        let totalPaid = 0;
        
        // Calculate total paid
        this.paymentMethods.forEach((payment) => {
            totalPaid += payment.amount;
        });
        
        // Check if payment is complete
        if (totalPaid >= this.totalAmount) {
            // Check additional validation for selected payment methods
            let hasValidPayment = false;
            
            this.paymentMethods.forEach((payment, type) => {
                if (type === 'cash') {
                    hasValidPayment = true;
                } else if (['vodafone', 'etisalat', 'orange', 'wecell'].includes(type)) {
                    const phone = this.walletPhone ? this.walletPhone.value.trim() : '';
                    if (phone.length === 11 && phone.startsWith('01')) {
                        hasValidPayment = true;
                    }
                } else if (type === 'card') {
                    const cardNumber = this.cardNumber ? this.cardNumber.value.trim().replace(/\s/g, '') : '';
                    const expiry = this.cardExpiry ? this.cardExpiry.value.trim() : '';
                    const cvv = this.cardCVV ? this.cardCVV.value.trim() : '';
                    if (cardNumber.length === 16 && expiry.length === 5 && cvv.length === 3) {
                        hasValidPayment = true;
                    }
                }
            });
            
            isValid = hasValidPayment;
        }
        
        if (this.confirmPayment) {
            this.confirmPayment.disabled = !isValid;
        }
    }
    
    async processPayment() {
        if (this.paymentMethods.size === 0) {
            this.showToast('الرجاء اختيار طريقة الدفع');
            return;
        }
        
        let totalPaid = 0;
        this.paymentMethods.forEach((payment) => {
            totalPaid += payment.amount;
        });
        
        if (totalPaid < this.totalAmount) {
            this.showToast('المبلغ المدفوع غير كافي');
            return;
        }
        
        this.showToast('جاري معالجة الدفع...');
        
        // Simulate payment processing for each method
        const paymentPromises = [];
        this.paymentMethods.forEach((payment, type) => {
            paymentPromises.push(
                new Promise(resolve => {
                    setTimeout(() => {
                        console.log(`Processed ${payment.amount} جنيه via ${type}`);
                        resolve();
                    }, 1000);
                })
            );
        });
        
        await Promise.all(paymentPromises);
        
        // Create booking object
        this.currentBooking = {
            id: Date.now(),
            pickup: this.pickupInput.value,
            destination: this.destinationInput.value,
            contactPhone: this.contactPhone ? this.contactPhone.value.trim() : '',
            driver: this.selectedDriver,
            paymentMethods: Array.from(this.paymentMethods.entries()).map(([type, payment]) => ({
                type,
                amount: payment.amount
            })),
            price: this.totalAmount,
            paidAmount: totalPaid,
            date: this.dateInput.value,
            time: this.timeInput.value,
            status: 'confirmed'
        };
        
        // Close payment modal
        this.closePaymentModalFunc();
        
        // Show tracking section
        this.bookingSection.classList.add('hidden');
        this.trackingSection.classList.remove('hidden');
        
        // Scroll to tracking section
        this.trackingSection.scrollIntoView({ behavior: 'smooth' });
        
        this.showToast(`تم تأكيد حجزك والدفع بنجاح! المدفوع: ${totalPaid.toFixed(2)} جنيه`);
        
        // Start driver tracking simulation
        this.startDriverTracking();
    }
    
    startDriverTracking() {
        // Simulate driver approaching
        let arrivalTime = 5;
        const arrivalElement = document.querySelector('#trackingSection .font-bold.text-lg');
        
        const countdown = setInterval(() => {
            arrivalTime--;
            if (arrivalElement) {
                arrivalElement.textContent = `${arrivalTime} دقيقة`;
            }
            
            if (arrivalTime <= 0) {
                clearInterval(countdown);
                this.showToast('وصل السائق!');
                if (arrivalElement) {
                    arrivalElement.textContent = 'وصل';
                }
            }
        }, 60000); // Update every minute (simulation)
        
        // Store interval ID for cleanup
        this.driverTrackingInterval = countdown;
    }
    
    cancelBooking() {
        if (confirm('هل أنت متأكد من إلغاء الرحلة؟')) {
            // Clear tracking interval
            if (this.driverTrackingInterval) {
                clearInterval(this.driverTrackingInterval);
            }
            
            // Reset booking
            this.currentBooking = null;
            this.selectedDriver = null;
            this.paymentMethods.clear();
            
            // Hide tracking section, show main page
            this.trackingSection.classList.add('hidden');
            
            // Reset form
            this.pickupInput.value = '';
            this.destinationInput.value = '';
            this.setDefaultDateTime();
            
            // Reset driver selection
            document.querySelectorAll('.driver-card').forEach(card => {
                card.classList.remove('selected', 'border-blue-500', 'bg-blue-50');
            });
            this.confirmBookingBtn.disabled = true;
            
            this.showToast('تم إلغاء الرحلة');
            
            // Scroll to top
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }
    }
    
    showToast(message) {
        this.toastMessage.textContent = message;
        this.toast.classList.remove('hidden', 'translate-y-full');
        
        setTimeout(() => {
            this.toast.classList.add('translate-y-full');
            setTimeout(() => {
                this.toast.classList.add('hidden');
            }, 300);
        }, 3000);
    }
    
    // Additional utility methods
    formatPrice(price) {
        return `${price} جنيه`;
    }
    
    formatTime(time) {
        const [hours, minutes] = time.split(':');
        const hour = parseInt(hours);
        const ampm = hour >= 12 ? 'م' : 'ص';
        const displayHour = hour > 12 ? hour - 12 : hour;
        return `${displayHour}:${minutes} ${ampm}`;
    }
    
    // Simulate getting user location
    async getUserLocation() {
        if (navigator.geolocation) {
            return new Promise((resolve, reject) => {
                navigator.geolocation.getCurrentPosition(
                    (position) => {
                        resolve({
                            lat: position.coords.latitude,
                            lng: position.coords.longitude
                        });
                    },
                    (error) => {
                        reject(error);
                    }
                );
            });
        }
        return null;
    }
    
    // Simulate location autocomplete
    setupLocationAutocomplete() {
        const locations = [
            'المطار الدولي',
            'مدينة نصر',
            'الهرم',
            'الأهرامات',
            'التجمع الخامس',
            'مصر الجديدة',
            'وسط البلد',
            'المعادي',
            'الشيخ زايد',
            '6 أكتوبر'
        ];
        
        [this.pickupInput, this.destinationInput].forEach(input => {
            input.addEventListener('input', (e) => {
                const value = e.target.value.toLowerCase();
                if (value.length > 2) {
                    // In a real app, this would show a dropdown with suggestions
                    console.log('Searching for:', value);
                }
            });
        });
    }
    
    // Simulate location autocomplete
    setupLocationAutocomplete() {
        const locations = [
            'المطار الدولي',
            'مدينة نصر',
            'الهرم',
            'الأهرامات',
            'التجمع الخامس',
            'مصر الجديدة',
            'وسط البلد',
            'المعادي',
            'الشيخ زايد',
            '6 أكتوبر'
        ];
        
        [this.pickupInput, this.destinationInput].forEach(input => {
            input.addEventListener('input', (e) => {
                const value = e.target.value.toLowerCase();
                if (value.length > 2) {
                    // In a real app, this would show a dropdown with suggestions
                    console.log('Searching for:', value);
                }
            });
        });
    }
}

// Initialize app when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    console.log('=== DOM CONTENT LOADED ===');
    console.log('Window object:', window);
    console.log('Document readyState:', document.readyState);
    
    try {
        window.taxiApp = new TaxiBookingApp();
        console.log('=== APP CREATED SUCCESSFULLY ===');
        console.log('App instance:', window.taxiApp);
        
        // Test button access
        const testBtn = document.getElementById('confirmBooking');
        console.log('Direct button test:', testBtn);
        
    } catch (error) {
        console.error('=== ERROR CREATING APP ===', error);
    }
});

// Backup function for button click
function handleConfirmBooking() {
    console.log('=== BACKUP BUTTON CLICK HANDLER CALLED ===');
    alert('handleConfirmBooking function called!');
    console.log('App instance:', window.taxiApp);
    
    // Check if driver is selected
    if (window.taxiApp && window.taxiApp.selectedDriver) {
        console.log('✅ Driver selected:', window.taxiApp.selectedDriver);
        alert('Driver selected: ' + window.taxiApp.selectedDriver.name);
        
        // Show payment modal directly
        const modal = document.getElementById('paymentModal');
        console.log('Payment modal element:', modal);
        
        if (modal) {
            console.log('Showing payment modal...');
            modal.classList.remove('hidden');
            modal.classList.add('flex');
            
            // Set payment amount
            const paymentAmount = document.getElementById('paymentAmount');
            if (paymentAmount) {
                paymentAmount.textContent = window.taxiApp.selectedDriver.price + ' جنيه';
            }
            
            // Set booking details
            const driverName = document.getElementById('driverName');
            if (driverName) {
                driverName.textContent = window.taxiApp.selectedDriver.name;
            }
            
            const pickupLocation = document.getElementById('pickupLocation');
            if (pickupLocation && window.taxiApp.pickupInput) {
                pickupLocation.textContent = window.taxiApp.pickupInput.value;
            }
            
            const destinationLocation = document.getElementById('destinationLocation');
            if (destinationLocation && window.taxiApp.destinationInput) {
                destinationLocation.textContent = window.taxiApp.destinationInput.value;
            }
            
            const contactPhoneDisplay = document.getElementById('contactPhoneDisplay');
            if (contactPhoneDisplay && window.taxiApp.contactPhone) {
                contactPhoneDisplay.textContent = window.taxiApp.contactPhone.value;
            }
            
            const bookingDateTime = document.getElementById('bookingDateTime');
            if (bookingDateTime && window.taxiApp.dateInput && window.taxiApp.timeInput) {
                bookingDateTime.textContent = window.taxiApp.dateInput.value + ' ' + window.taxiApp.timeInput.value;
            }
            
            alert('Payment modal should be visible now!');
        } else {
            alert('Payment modal not found!');
        }
    } else {
        console.log('❌ No driver selected');
        alert('الرجاء اختيار السائق أولاً');
    }
}

// Simple test function
function showPaymentModalDirect() {
    console.log('=== SHOW PAYMENT MODAL DIRECT ===');
    const modal = document.getElementById('paymentModal');
    console.log('Modal element:', modal);
    
    if (modal) {
        console.log('Modal found, removing hidden class...');
        modal.classList.remove('hidden');
        modal.classList.add('flex');
        console.log('Modal classes after change:', modal.className);
        alert('Payment modal should be visible now!');
    } else {
        console.error('Modal not found!');
        alert('Modal not found!');
    }
}

// Handle page visibility changes
document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
        console.log('App is hidden');
    } else {
        console.log('App is visible');
    }
});

// Handle orientation change for mobile
window.addEventListener('orientationchange', () => {
    console.log('Orientation changed to:', window.orientation);
    // Reinitialize map if needed
    if (window.taxiApp && window.taxiApp.map) {
        setTimeout(() => {
            window.taxiApp.map.invalidateSize();
        }, 100);
    }
});

// Handle resize events
window.addEventListener('resize', () => {
    console.log('Window resized to:', window.innerWidth + 'x' + window.innerHeight);
    // Reinitialize map if needed
    if (window.taxiApp && window.taxiApp.map) {
        window.taxiApp.map.invalidateSize();
    }
});

// Add touch support for mobile
if ('ontouchstart' in window) {
    console.log('Touch device detected');
    document.body.classList.add('touch-device');
}

// Prevent double-tap zoom on mobile
let lastTouchEnd = 0;
document.addEventListener('touchend', (event) => {
    const now = Date.now();
    if (now - lastTouchEnd <= 300) {
        event.preventDefault();
    }
    lastTouchEnd = now;
}, false);

// Handle page unload
window.addEventListener('beforeunload', () => {
    // Clean up any intervals or resources
    if (window.taxiApp && window.taxiApp.driverTrackingInterval) {
        clearInterval(window.taxiApp.driverTrackingInterval);
    }
});
