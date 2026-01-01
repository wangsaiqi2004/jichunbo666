// 页面加载完成后执行
window.addEventListener('DOMContentLoaded', function() {
    // 初始化回到顶部按钮
    initBackToTop();
    
    // 初始化导航高亮
    initNavHighlight();
    
    // 初始化滚动动画
    initScrollAnimation();
    
    // 初始化平滑滚动
    initSmoothScroll();
    
    // 初始化表单验证
    initFormValidation();
    
    // 初始化轮播图（如果有）
    initCarousel();
});

// 回到顶部按钮功能
function initBackToTop() {
    // 创建回到顶部按钮
    const backToTopBtn = document.createElement('button');
    backToTopBtn.id = 'back-to-top';
    backToTopBtn.innerHTML = '↑';
    backToTopBtn.title = '回到顶部';
    document.body.appendChild(backToTopBtn);
    
    // 监听滚动事件
    window.addEventListener('scroll', function() {
        if (window.pageYOffset > 300) {
            backToTopBtn.classList.add('show');
        } else {
            backToTopBtn.classList.remove('show');
        }
    });
    
    // 点击事件
    backToTopBtn.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// 导航高亮当前页面
function initNavHighlight() {
    const navLinks = document.querySelectorAll('.nav-link');
    const currentUrl = window.location.href;
    
    navLinks.forEach(link => {
        if (link.href === currentUrl) {
            link.classList.add('active');
        }
        
        // 移除其他链接的active类
        link.addEventListener('click', function(e) {
            navLinks.forEach(l => l.classList.remove('active'));
            this.classList.add('active');
        });
    });
}

// 滚动动画效果
function initScrollAnimation() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in-up');
            }
        });
    }, observerOptions);
    
    // 观察所有需要动画的元素
    const animatedElements = document.querySelectorAll('.feature-item, .news-item, .classic-item');
    animatedElements.forEach(el => {
        observer.observe(el);
    });
}

// 平滑滚动功能
function initSmoothScroll() {
    const smoothLinks = document.querySelectorAll('a[href^="#"]');
    
    smoothLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });
}

// 表单验证功能
function initFormValidation() {
    const forms = document.querySelectorAll('form');
    
    forms.forEach(form => {
        form.addEventListener('submit', function(e) {
            let isValid = true;
            
            // 重置错误信息
            const errorElements = form.querySelectorAll('.form-error');
            errorElements.forEach(el => el.remove());
            
            // 验证必填字段
            const requiredFields = form.querySelectorAll('[required]');
            requiredFields.forEach(field => {
                if (!field.value.trim()) {
                    isValid = false;
                    showError(field, '此字段为必填项');
                }
            });
            
            // 验证邮箱格式
            const emailFields = form.querySelectorAll('input[type="email"]');
            emailFields.forEach(field => {
                if (field.value && !isValidEmail(field.value)) {
                    isValid = false;
                    showError(field, '请输入有效的邮箱地址');
                }
            });
            
            // 验证密码长度
            const passwordFields = form.querySelectorAll('input[type="password"]');
            passwordFields.forEach(field => {
                if (field.value && field.value.length < 6) {
                    isValid = false;
                    showError(field, '密码长度至少为6个字符');
                }
            });
            
            // 验证密码匹配（如果有确认密码字段）
            const password = form.querySelector('input[name="password"]');
            const confirmPassword = form.querySelector('input[name="confirmPassword"]');
            if (password && confirmPassword && password.value !== confirmPassword.value) {
                isValid = false;
                showError(confirmPassword, '两次输入的密码不一致');
            }
            
            // 验证电话号码格式
            const phoneFields = form.querySelectorAll('input[type="tel"]');
            phoneFields.forEach(field => {
                if (field.value && !isValidPhone(field.value)) {
                    isValid = false;
                    showError(field, '请输入有效的电话号码');
                }
            });
            
            if (!isValid) {
                e.preventDefault();
            }
        });
    });
    
    // 邮箱格式验证
    function isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }
    
    // 电话号码格式验证
    function isValidPhone(phone) {
        const phoneRegex = /^1[3-9]\d{9}$/;
        return phoneRegex.test(phone);
    }
    
    // 显示错误信息
    function showError(field, message) {
        const errorDiv = document.createElement('div');
        errorDiv.className = 'form-error';
        errorDiv.textContent = message;
        errorDiv.style.color = 'red';
        errorDiv.style.fontSize = '0.9rem';
        errorDiv.style.marginTop = '5px';
        
        field.parentNode.appendChild(errorDiv);
        field.focus();
    }
}

// 轮播图功能
function initCarousel() {
    const carousel = document.querySelector('.carousel');
    if (!carousel) return;
    
    const carouselImg = carousel.querySelector('.carousel-img');
    const images = [
        'images/classics-banner.jpg',
        'images/analects-banner.jpg',
        'images/shanhaijing-banner.jpg',
        'images/qianjiashi-banner.jpg'
    ];
    
    let currentIndex = 0;
    
    // 自动轮播
    setInterval(function() {
        currentIndex = (currentIndex + 1) % images.length;
        carouselImg.src = images[currentIndex];
        
        // 添加淡入淡出效果
        carouselImg.style.opacity = '0';
        setTimeout(function() {
            carouselImg.style.opacity = '1';
        }, 100);
    }, 5000);
    
    // 添加过渡效果
    carouselImg.style.transition = 'opacity 0.5s ease';
}

// 页面加载动画
window.addEventListener('load', function() {
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.5s ease';
    
    setTimeout(function() {
        document.body.style.opacity = '1';
    }, 100);
});

// 导航栏滚动效果
window.addEventListener('scroll', function() {
    const navbar = document.querySelector('.navbar');
    if (navbar) {
        if (window.pageYOffset > 100) {
            navbar.style.boxShadow = '0 5px 20px rgba(0, 0, 0, 0.15)';
        } else {
            navbar.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
        }
    }
});

// 搜索功能（如果有搜索框）
function initSearch() {
    const searchForm = document.querySelector('.search-form');
    if (!searchForm) return;
    
    searchForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const searchInput = searchForm.querySelector('.search-input');
        const searchTerm = searchInput.value.trim();
        
        if (searchTerm) {
            alert('搜索关键词：' + searchTerm);
            // 这里可以添加实际的搜索逻辑
        } else {
            alert('请输入搜索关键词');
        }
    });
}

// 登录状态检查
function checkLoginStatus() {
    // 模拟登录状态检查
    const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';
    const loginLink = document.querySelector('a[href="login.html"]');
    const registerLink = document.querySelector('a[href="register.html"]');
    
    if (isLoggedIn && loginLink && registerLink) {
        loginLink.textContent = '退出登录';
        registerLink.style.display = 'none';
        
        loginLink.addEventListener('click', function(e) {
            e.preventDefault();
            localStorage.removeItem('isLoggedIn');
            window.location.reload();
        });
    }
}

// 初始化所有功能
window.addEventListener('DOMContentLoaded', function() {
    // 调用所有初始化函数
    initBackToTop();
    initNavHighlight();
    initScrollAnimation();
    initSmoothScroll();
    initFormValidation();
    initCarousel();
    initSearch();
    checkLoginStatus();
});