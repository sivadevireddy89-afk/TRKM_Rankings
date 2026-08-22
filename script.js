document.addEventListener('DOMContentLoaded', () => {
    // Dark Mode Toggle
    const themeToggle = document.getElementById('themeToggle');
    const savedTheme = localStorage.getItem('theme') || 'light';
    
    // Apply saved theme
    document.documentElement.setAttribute('data-theme', savedTheme);
    updateThemeIcon(savedTheme);
    
    if (themeToggle) {
        themeToggle.addEventListener('click', () => {
            const currentTheme = document.documentElement.getAttribute('data-theme');
            const newTheme = currentTheme === 'light' ? 'dark' : 'light';
            
            document.documentElement.setAttribute('data-theme', newTheme);
            localStorage.setItem('theme', newTheme);
            updateThemeIcon(newTheme);
        });
    }
    
    function updateThemeIcon(theme) {
        const icon = themeToggle?.querySelector('i');
        if (icon) {
            icon.className = theme === 'light' ? 'fa-solid fa-moon' : 'fa-solid fa-sun';
        }
    }

    // Mobile Menu Toggle
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const navLinks = document.querySelector('.nav-links');
    
    if (mobileMenuBtn && navLinks) {
        mobileMenuBtn.addEventListener('click', () => {
            navLinks.classList.toggle('show');
        });

        // Close menu when clicking on a link
        navLinks.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('show');
            });
        });
    }

    // Rankings Table Functionality
    const tableBody = document.querySelector('#rankingsTable tbody');
    const searchInput = document.getElementById('rankingSearch');
    const countryFilter = document.getElementById('countryFilter');
    const scoreFilter = document.getElementById('scoreFilter');
    
    if (tableBody) {
        const originalRows = Array.from(tableBody.querySelectorAll('tr'));
        const itemsPerPage = 10;
        let filteredRows = [...originalRows];
        let currentPage = 1;

        function renderTable() {
            originalRows.forEach(row => row.style.display = 'none');

            const start = (currentPage - 1) * itemsPerPage;
            const end = start + itemsPerPage;
            const pageRows = filteredRows.slice(start, end);

            pageRows.forEach(row => row.style.display = '');

            renderPaginationControls();
            updatePaginationInfo();
        }

        function renderPaginationControls() {
            let paginationContainer = document.querySelector('.pagination');
            if (!paginationContainer) {
                paginationContainer = document.createElement('div');
                paginationContainer.classList.add('pagination');
                tableBody.closest('.table-container').after(paginationContainer);
            }

            const totalPages = Math.ceil(filteredRows.length / itemsPerPage);
            paginationContainer.innerHTML = '';

            if (totalPages <= 1) return;

            const prevBtn = document.createElement('button');
            prevBtn.innerHTML = '<i class="fa-solid fa-chevron-left"></i> Previous';
            prevBtn.disabled = currentPage === 1;
            prevBtn.addEventListener('click', () => { currentPage--; renderTable(); });
            paginationContainer.appendChild(prevBtn);

            for (let i = 1; i <= totalPages; i++) {
                const pageBtn = document.createElement('button');
                pageBtn.innerText = i;
                if (i === currentPage) pageBtn.classList.add('active');
                pageBtn.addEventListener('click', () => { currentPage = i; renderTable(); });
                paginationContainer.appendChild(pageBtn);
            }

            const nextBtn = document.createElement('button');
            nextBtn.innerHTML = 'Next <i class="fa-solid fa-chevron-right"></i>';
            nextBtn.disabled = currentPage === totalPages;
            nextBtn.addEventListener('click', () => { currentPage++; renderTable(); });
            paginationContainer.appendChild(nextBtn);
        }

        function updatePaginationInfo() {
            let infoElement = document.querySelector('.pagination-info');
            if (!infoElement) {
                infoElement = document.createElement('span');
                infoElement.classList.add('pagination-info');
                const paginationContainer = document.querySelector('.pagination');
                if (paginationContainer) {
                    paginationContainer.insertBefore(infoElement, paginationContainer.firstChild);
                }
            }

            const start = (currentPage - 1) * itemsPerPage + 1;
            const end = Math.min(currentPage * itemsPerPage, filteredRows.length);
            infoElement.innerText = `Showing ${start}-${end} of ${filteredRows.length} universities`;
        }

        function applyFilters() {
            const query = searchInput ? searchInput.value.toLowerCase().trim() : '';
            const country = countryFilter ? countryFilter.value : '';
            const score = scoreFilter ? scoreFilter.value : '';

            filteredRows = originalRows.filter(row => {
                const universityName = row.cells[1].textContent.toLowerCase();
                const location = row.cells[2].textContent.toLowerCase();
                const overallScore = parseFloat(row.cells[row.cells.length - 1].textContent);

                const matchesSearch = universityName.includes(query) || location.includes(query);
                const matchesCountry = !country || location.includes(country.toLowerCase());
                const matchesScore = !score || overallScore >= parseFloat(score);

                return matchesSearch && matchesCountry && matchesScore;
            });

            currentPage = 1;
            renderTable();
        }

        if (searchInput) {
            searchInput.addEventListener('input', applyFilters);
        }

        if (countryFilter) {
            countryFilter.addEventListener('change', applyFilters);
        }

        if (scoreFilter) {
            scoreFilter.addEventListener('change', applyFilters);
        }

        renderTable();
    }

    // Contact Form Handling
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const formData = new FormData(contactForm);
            const data = Object.fromEntries(formData);
            
            // Validate form
            if (!data.name || !data.email || !data.subject || !data.message) {
                alert('Please fill in all required fields.');
                return;
            }

            // Email validation
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(data.email)) {
                alert('Please enter a valid email address.');
                return;
            }

            // Simulate form submission
            alert('Thank you for your message! We will get back to you soon.');
            contactForm.reset();
        });
    }

    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Add active class to nav links based on current page
    const currentPagePath = window.location.pathname;
    const navLinksItems = document.querySelectorAll('.nav-links a');
    
    navLinksItems.forEach(link => {
        const linkPath = link.getAttribute('href');
        if (currentPagePath.includes(linkPath) && linkPath !== 'index.html') {
            link.classList.add('active');
        } else if (currentPagePath.endsWith('/') || currentPagePath.endsWith('index.html')) {
            if (linkPath === 'index.html') {
                link.classList.add('active');
            }
        }
    });

    // Animate stats on scroll
    const observerOptions = {
        threshold: 0.5
    };

    const animateStats = (entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const statNumbers = entry.target.querySelectorAll('.stat-number');
                statNumbers.forEach(stat => {
                    const targetValue = parseInt(stat.textContent);
                    let currentValue = 0;
                    const increment = targetValue / 50;
                    const timer = setInterval(() => {
                        currentValue += increment;
                        if (currentValue >= targetValue) {
                            stat.textContent = stat.textContent.replace(targetValue, targetValue);
                            clearInterval(timer);
                        } else {
                            stat.textContent = stat.textContent.replace(/\d+/, Math.floor(currentValue));
                        }
                    }, 30);
                });
                observer.unobserve(entry.target);
            }
        });
    };

    const statsSection = document.querySelector('.stats-section');
    if (statsSection) {
        const observer = new IntersectionObserver(animateStats, observerOptions);
        observer.observe(statsSection);
    }

    // Scroll Reveal Animations
    const revealOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                revealObserver.unobserve(entry.target);
            }
        });
    }, revealOptions);

    // Apply reveal animations to elements
    const revealElements = document.querySelectorAll('.fade-in, .slide-in-left, .slide-in-right, .scale-in');
    revealElements.forEach(el => revealObserver.observe(el));

    // Auto-assign animation classes to common elements
    const statCards = document.querySelectorAll('.stat-card');
    statCards.forEach((card, index) => {
        card.classList.add('fade-in', 'stagger-item');
        card.style.transitionDelay = `${index * 0.1}s`;
        revealObserver.observe(card);
    });

    const pillarCards = document.querySelectorAll('.pillar-card');
    pillarCards.forEach((card, index) => {
        card.classList.add('scale-in', 'stagger-item');
        card.style.transitionDelay = `${index * 0.15}s`;
        revealObserver.observe(card);
    });

    const featureItems = document.querySelectorAll('.feature-item');
    featureItems.forEach((item, index) => {
        item.classList.add('slide-in-left', 'stagger-item');
        item.style.transitionDelay = `${index * 0.1}s`;
        revealObserver.observe(item);
    });

    const regionalCards = document.querySelectorAll('.regional-card');
    regionalCards.forEach((card, index) => {
        card.classList.add('fade-in', 'stagger-item');
        card.style.transitionDelay = `${index * 0.15}s`;
        revealObserver.observe(card);
    });

    const teamCards = document.querySelectorAll('.team-card');
    teamCards.forEach((card, index) => {
        card.classList.add('scale-in', 'stagger-item');
        card.style.transitionDelay = `${index * 0.1}s`;
        revealObserver.observe(card);
    });

    const valueCards = document.querySelectorAll('.value-card');
    valueCards.forEach((card, index) => {
        card.classList.add('fade-in', 'stagger-item');
        card.style.transitionDelay = `${index * 0.1}s`;
        revealObserver.observe(card);
    });

    // Back to Top Button
    const backToTopBtn = document.getElementById('backToTop');
    if (backToTopBtn) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 300) {
                backToTopBtn.classList.add('visible');
            } else {
                backToTopBtn.classList.remove('visible');
            }
        });

        backToTopBtn.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }

    // University Comparison Feature
    const compareCheckboxes = document.querySelectorAll('.compare-checkbox');
    const comparePanel = document.getElementById('comparePanel');
    const compareSelected = document.getElementById('compareSelected');
    const compareCount = document.getElementById('compareCount');
    const clearCompareBtn = document.getElementById('clearCompare');
    const compareNowBtn = document.getElementById('compareNow');
    const compareModal = document.getElementById('compareModal');
    const closeCompareModal = document.getElementById('closeCompareModal');
    const comparisonContent = document.getElementById('comparisonContent');

    let selectedUniversities = [];

    if (compareCheckboxes.length > 0) {
        compareCheckboxes.forEach(checkbox => {
            checkbox.addEventListener('change', (e) => {
                const university = e.target.dataset.university;
                const row = e.target.closest('tr');
                
                if (e.target.checked) {
                    if (selectedUniversities.length >= 3) {
                        e.target.checked = false;
                        alert('You can compare up to 3 universities at a time.');
                        return;
                    }
                    selectedUniversities.push({
                        name: university,
                        rank: row.dataset.rank,
                        teaching: row.dataset.teaching,
                        research: row.dataset.research,
                        km: row.dataset.km,
                        overall: row.dataset.overall
                    });
                } else {
                    selectedUniversities = selectedUniversities.filter(u => u.name !== university);
                }
                
                updateComparePanel();
            });
        });
    }

    function updateComparePanel() {
        compareCount.textContent = selectedUniversities.length;
        
        if (selectedUniversities.length > 0) {
            comparePanel.classList.add('visible');
            compareSelected.innerHTML = selectedUniversities.map(u => `
                <div class="compare-tag">
                    ${u.name}
                    <span class="compare-tag-remove" data-university="${u.name}">
                        <i class="fa-solid fa-times"></i>
                    </span>
                </div>
            `).join('');
            
            // Add remove event listeners
            document.querySelectorAll('.compare-tag-remove').forEach(btn => {
                btn.addEventListener('click', () => {
                    const university = btn.dataset.university;
                    selectedUniversities = selectedUniversities.filter(u => u.name !== university);
                    
                    // Uncheck the corresponding checkbox
                    const checkbox = document.querySelector(`.compare-checkbox[data-university="${university}"]`);
                    if (checkbox) checkbox.checked = false;
                    
                    updateComparePanel();
                });
            });
        } else {
            comparePanel.classList.remove('visible');
        }
    }

    if (clearCompareBtn) {
        clearCompareBtn.addEventListener('click', () => {
            selectedUniversities = [];
            compareCheckboxes.forEach(cb => cb.checked = false);
            updateComparePanel();
        });
    }

    if (compareNowBtn) {
        compareNowBtn.addEventListener('click', () => {
            if (selectedUniversities.length < 2) {
                alert('Please select at least 2 universities to compare.');
                return;
            }
            showComparisonModal();
        });
    }

    function showComparisonModal() {
        const tableHTML = `
            <table class="comparison-table">
                <thead>
                    <tr>
                        <th>Metric</th>
                        ${selectedUniversities.map(u => `<th>${u.name}</th>`).join('')}
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>World Rank</td>
                        ${selectedUniversities.map(u => `<td class="comparison-score">#${u.rank}</td>`).join('')}
                    </tr>
                    <tr>
                        <td>Teaching Score</td>
                        ${selectedUniversities.map(u => `<td class="comparison-score">${u.teaching}</td>`).join('')}
                    </tr>
                    <tr>
                        <td>Research Score</td>
                        ${selectedUniversities.map(u => `<td class="comparison-score">${u.research}</td>`).join('')}
                    </tr>
                    <tr>
                        <td>Knowledge Mission</td>
                        ${selectedUniversities.map(u => `<td class="comparison-score">${u.km}</td>`).join('')}
                    </tr>
                    <tr>
                        <td>Overall Score</td>
                        ${selectedUniversities.map(u => `<td class="comparison-score"><strong>${u.overall}</strong></td>`).join('')}
                    </tr>
                </tbody>
            </table>
        `;
        
        comparisonContent.innerHTML = tableHTML;
        compareModal.classList.add('visible');
    }

    if (closeCompareModal) {
        closeCompareModal.addEventListener('click', () => {
            compareModal.classList.remove('visible');
        });
    }

    if (compareModal) {
        compareModal.addEventListener('click', (e) => {
            if (e.target === compareModal) {
                compareModal.classList.remove('visible');
            }
        });
    }

    // Table Sorting Functionality
    const sortableHeaders = document.querySelectorAll('th.sortable');
    if (sortableHeaders.length > 0) {
        let currentSort = { column: null, direction: 'asc' };

        sortableHeaders.forEach(header => {
            header.addEventListener('click', () => {
                const column = header.dataset.column;
                const table = header.closest('table');
                const tbody = table.querySelector('tbody');
                const rows = Array.from(tbody.querySelectorAll('tr'));

                // Toggle sort direction
                if (currentSort.column === column) {
                    currentSort.direction = currentSort.direction === 'asc' ? 'desc' : 'asc';
                } else {
                    currentSort.column = column;
                    currentSort.direction = 'asc';
                }

                // Update header classes
                sortableHeaders.forEach(h => {
                    h.classList.remove('sort-asc', 'sort-desc');
                });
                header.classList.add(currentSort.direction === 'asc' ? 'sort-asc' : 'sort-desc');

                // Sort rows
                rows.sort((a, b) => {
                    let aValue, bValue;

                    switch (column) {
                        case 'rank':
                            aValue = parseInt(a.querySelector('.rank-badge').textContent);
                            bValue = parseInt(b.querySelector('.rank-badge').textContent);
                            break;
                        case 'university':
                            aValue = a.querySelector('.uni-name').textContent.toLowerCase();
                            bValue = b.querySelector('.uni-name').textContent.toLowerCase();
                            break;
                        case 'location':
                            aValue = a.cells[3].textContent.toLowerCase();
                            bValue = b.cells[3].textContent.toLowerCase();
                            break;
                        case 'teaching':
                            aValue = parseFloat(a.cells[4].textContent);
                            bValue = parseFloat(b.cells[4].textContent);
                            break;
                        case 'research':
                            aValue = parseFloat(a.cells[5].textContent);
                            bValue = parseFloat(b.cells[5].textContent);
                            break;
                        case 'km':
                            aValue = parseFloat(a.cells[6].textContent);
                            bValue = parseFloat(b.cells[6].textContent);
                            break;
                        case 'overall':
                            aValue = parseFloat(a.cells[7].textContent);
                            bValue = parseFloat(b.cells[7].textContent);
                            break;
                        default:
                            return 0;
                    }

                    if (aValue < bValue) return currentSort.direction === 'asc' ? -1 : 1;
                    if (aValue > bValue) return currentSort.direction === 'asc' ? 1 : -1;
                    return 0;
                });

                // Reappend sorted rows
                rows.forEach(row => tbody.appendChild(row));
            });
        });
    }

    // Newsletter Form Handling
    const newsletterForm = document.getElementById('newsletterForm');
    const newsletterSuccess = document.getElementById('newsletterSuccess');
    
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const email = newsletterForm.querySelector('input[type="email"]').value;
            
            // Email validation
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email)) {
                alert('Please enter a valid email address.');
                return;
            }
            
            // Simulate form submission
            newsletterForm.style.display = 'none';
            newsletterSuccess.classList.add('visible');
            
            // Reset form after 3 seconds
            setTimeout(() => {
                newsletterForm.style.display = 'flex';
                newsletterForm.reset();
                newsletterSuccess.classList.remove('visible');
            }, 3000);
        });
    }

    // Chart Animations
    const chartCards = document.querySelectorAll('.chart-card');
    if (chartCards.length > 0) {
        const chartObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const barFills = entry.target.querySelectorAll('.bar-fill');
                    const progressFills = entry.target.querySelectorAll('.progress-fill');
                    
                    barFills.forEach(bar => {
                        const width = bar.style.width;
                        bar.style.width = '0%';
                        setTimeout(() => {
                            bar.style.width = width;
                        }, 100);
                    });
                    
                    progressFills.forEach(progress => {
                        const width = progress.style.width;
                        progress.style.width = '0%';
                        setTimeout(() => {
                            progress.style.width = width;
                        }, 100);
                    });
                    
                    chartObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.3 });

        chartCards.forEach(card => chartObserver.observe(card));
    }

    // Share Functionality
    const shareButtons = document.querySelectorAll('.share-btn');
    if (shareButtons.length > 0) {
        const shareTooltip = document.createElement('div');
        shareTooltip.className = 'share-tooltip';
        document.body.appendChild(shareTooltip);

        shareButtons.forEach(btn => {
            btn.addEventListener('click', () => {
                const platform = btn.dataset.platform;
                const url = encodeURIComponent(window.location.href);
                const title = encodeURIComponent('TRKM World University Rankings 2026');
                const text = encodeURIComponent('Check out the latest university rankings from TRKM!');

                let shareUrl = '';

                switch (platform) {
                    case 'twitter':
                        shareUrl = `https://twitter.com/intent/tweet?url=${url}&text=${text}`;
                        window.open(shareUrl, '_blank');
                        showTooltip(btn, 'Opening Twitter...');
                        break;
                    case 'facebook':
                        shareUrl = `https://www.facebook.com/sharer/sharer.php?u=${url}`;
                        window.open(shareUrl, '_blank');
                        showTooltip(btn, 'Opening Facebook...');
                        break;
                    case 'linkedin':
                        shareUrl = `https://www.linkedin.com/sharing/share-offsite/?url=${url}`;
                        window.open(shareUrl, '_blank');
                        showTooltip(btn, 'Opening LinkedIn...');
                        break;
                    case 'copy':
                        navigator.clipboard.writeText(window.location.href).then(() => {
                            showTooltip(btn, 'Link copied!');
                        }).catch(() => {
                            showTooltip(btn, 'Failed to copy');
                        });
                        break;
                }
            });
        });

        function showTooltip(btn, message) {
            const rect = btn.getBoundingClientRect();
            shareTooltip.textContent = message;
            shareTooltip.style.left = `${rect.left + rect.width / 2}px`;
            shareTooltip.style.top = `${rect.top - 40}px`;
            shareTooltip.style.transform = 'translateX(-50%)';
            shareTooltip.classList.add('visible');

            setTimeout(() => {
                shareTooltip.classList.remove('visible');
            }, 2000);
        }
    }

    // Coming Soon Page Functionality
    const countdownElement = document.getElementById('countdown');
    if (countdownElement) {
        // Set launch date to 30 days from now
        const launchDate = new Date();
        launchDate.setDate(launchDate.getDate() + 30);

        let previousValues = { days: '', hours: '', minutes: '', seconds: '' };

        function updateCountdown() {
            const now = new Date().getTime();
            const distance = launchDate.getTime() - now;

            const days = Math.floor(distance / (1000 * 60 * 60 * 24));
            const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
            const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
            const seconds = Math.floor((distance % (1000 * 60)) / 1000);

            const daysStr = String(days).padStart(2, '0');
            const hoursStr = String(hours).padStart(2, '0');
            const minutesStr = String(minutes).padStart(2, '0');
            const secondsStr = String(seconds).padStart(2, '0');

            // Update with animation if value changed
            const daysEl = document.getElementById('days');
            const hoursEl = document.getElementById('hours');
            const minutesEl = document.getElementById('minutes');
            const secondsEl = document.getElementById('seconds');

            if (daysStr !== previousValues.days) {
                daysEl.classList.add('changing');
                setTimeout(() => daysEl.classList.remove('changing'), 300);
            }
            if (hoursStr !== previousValues.hours) {
                hoursEl.classList.add('changing');
                setTimeout(() => hoursEl.classList.remove('changing'), 300);
            }
            if (minutesStr !== previousValues.minutes) {
                minutesEl.classList.add('changing');
                setTimeout(() => minutesEl.classList.remove('changing'), 300);
            }
            if (secondsStr !== previousValues.seconds) {
                secondsEl.classList.add('changing');
                setTimeout(() => secondsEl.classList.remove('changing'), 300);
            }

            daysEl.textContent = daysStr;
            hoursEl.textContent = hoursStr;
            minutesEl.textContent = minutesStr;
            secondsEl.textContent = secondsStr;

            previousValues = { days: daysStr, hours: hoursStr, minutes: minutesStr, seconds: secondsStr };

            if (distance < 0) {
                document.getElementById('days').textContent = '00';
                document.getElementById('hours').textContent = '00';
                document.getElementById('minutes').textContent = '00';
                document.getElementById('seconds').textContent = '00';
            }
        }

        updateCountdown();
        setInterval(updateCountdown, 1000);
    }

    // Notify Form for Coming Soon Page
    const notifyForm = document.getElementById('notifyForm');
    const notifySuccess = document.getElementById('notifySuccess');
    
    if (notifyForm) {
        notifyForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const email = notifyForm.querySelector('input[type="email"]').value;
            
            // Email validation
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email)) {
                alert('Please enter a valid email address.');
                return;
            }
            
            // Simulate form submission
            notifyForm.style.display = 'none';
            notifySuccess.classList.add('visible');
            
            // Reset form after 3 seconds
            setTimeout(() => {
                notifyForm.style.display = 'flex';
                notifyForm.reset();
                notifySuccess.classList.remove('visible');
            }, 3000);
        });
    }
});