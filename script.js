document.addEventListener('DOMContentLoaded', function() {
  // Smooth scroll for navigation links
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      e.preventDefault();
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;
      
      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        // Close mobile menu if open
        const nav = document.querySelector('.main-nav');
        nav.classList.remove('active');
        
        // Calculate header height for offset
        const headerHeight = document.querySelector('.site-header').offsetHeight;
        const targetPosition = targetElement.getBoundingClientRect().top + window.pageYOffset - headerHeight - 20;
        
        window.scrollTo({
          top: targetPosition,
          behavior: 'smooth'
        });
      }
    });
  });

  // Highlight active navigation item
  const sections = document.querySelectorAll('section, article.card');
  const navLinks = document.querySelectorAll('.main-nav a');

  function highlightNav() {
    let current = '';
    const headerHeight = document.querySelector('.site-header').offsetHeight;
    const scrollPosition = window.scrollY + headerHeight + 20;

    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;
      
      if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
        current = section.getAttribute('id') || '';
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${current}`) {
        link.classList.add('active');
      }
    });
  }

  // Add to cart functionality
  document.querySelectorAll('.add-to-cart').forEach(button => {
    button.addEventListener('click', function() {
      const productCard = this.closest('.card');
      const productId = productCard.dataset.product;
      const productName = productCard.querySelector('h3').textContent;
      const isSubscription = productCard.querySelector('input[type="radio"]:checked').value === 'subscribe';
      const price = isSubscription 
        ? (parseFloat(productCard.dataset.price) - 5).toFixed(2)
        : productCard.dataset.price;
      
      // Create cart item
      const item = {
        id: `${productId}-${isSubscription ? 'sub' : 'one-time'}`,
        name: productName,
        price: price,
        isSubscription: isSubscription,
        quantity: 1,
        image: productCard.querySelector('.product-image')?.src || ''
      };
      
      // In a real app, you would add this to a cart array or state management
      console.log('Added to cart:', item);
      
      // Show success notification
      showNotification(`Added ${productName} ${isSubscription ? 'with subscription' : ''} to cart!`);
      
      // Update cart count
      updateCartCount();
      
      // Show subscription modal if this is a subscription
      if (isSubscription) {
        showSubscriptionModal();
      }
    });
  });

  // Show notification function
  function showNotification(message) {
    const notification = document.getElementById('cart-notification');
    if (!notification) return;
    
    notification.textContent = message;
    notification.classList.add('show');
    
    // Hide after 3 seconds
    setTimeout(() => {
      notification.classList.remove('show');
    }, 3000);
  }

  // Update cart count in header
  function updateCartCount() {
    let cartCount = document.querySelector('.cart-count');
    if (!cartCount) {
      // Create cart count element if it doesn't exist
      const cartLink = document.createElement('li');
      cartLink.innerHTML = `
        <a href="#cart" class="cart-link">
          Cart <span class="cart-count">0</span>
        </a>
      `;
      document.querySelector('.main-nav ul').appendChild(cartLink);
      cartCount = document.querySelector('.cart-count');
    }
    
    // Increment cart count
    const currentCount = parseInt(cartCount.textContent) || 0;
    cartCount.textContent = currentCount + 1;
  }

  // Show subscription modal
  function showSubscriptionModal() {
    const modal = document.createElement('div');
    modal.className = 'modal';
    modal.innerHTML = `
      <div class="modal-content">
        <button class="close-modal" aria-label="Close">&times;</button>
        <h3>🎉 Subscription Benefits</h3>
        <p>Thank you for subscribing! Here's what you get:</p>
        <ul style="margin: 1.5rem 0; padding-left: 1.5rem;">
          <li>15% off every order</li>
          <li>Free shipping on all orders</li>
          <li>Exclusive flavors and early access</li>
          <li>Pause or cancel anytime</li>
        </ul>
        <p>Your first order will be processed immediately, and subsequent orders will be delivered every 30 days.</p>
        <div style="margin-top: 1.5rem;">
          <button class="btn" id="manage-subscription">Manage Subscription</button>
        </div>
      </div>
    `;
    
    document.body.appendChild(modal);
    
    // Show modal with animation
    setTimeout(() => {
      modal.classList.add('show');
    }, 10);
    
    // Close modal
    const closeModal = () => {
      modal.classList.remove('show');
      setTimeout(() => {
        modal.remove();
      }, 300);
    };
    
    modal.querySelector('.close-modal').addEventListener('click', closeModal);
    modal.querySelector('#manage-subscription').addEventListener('click', () => {
      // In a real app, this would take the user to their account/subscription page
      alert('Subscription management would open here in a production environment.');
      closeModal();
    });
    
    // Close when clicking outside the modal content
    modal.addEventListener('click', (e) => {
      if (e.target === modal) {
        closeModal();
      }
    });
    
    // Close with Escape key
    document.addEventListener('keydown', function handleEscape(e) {
      if (e.key === 'Escape') {
        closeModal();
        document.removeEventListener('keydown', handleEscape);
      }
    });
  }

  // Handle radio button selection
  document.querySelectorAll('.subscription-option input[type="radio"]').forEach(radio => {
    radio.addEventListener('change', function() {
      const card = this.closest('.card');
      const labels = card.querySelectorAll('.subscription-option label');
      
      // Update active state for labels
      labels.forEach(label => {
        if (label.htmlFor === this.id) {
          label.style.fontWeight = '600';
          label.style.color = 'var(--navy)';
        } else {
          label.style.fontWeight = 'normal';
          label.style.color = 'var(--muted)';
        }
      });
    });
  });

  // Initialize radio button states
  document.querySelectorAll('.subscription-option input[type="radio"]:checked').forEach(radio => {
    const label = document.querySelector(`label[for="${radio.id}"]`);
    if (label) {
      label.style.fontWeight = '600';
      label.style.color = 'var(--navy)';
    }
  });

  // Run once on page load
  highlightNav();
  
  // Update on scroll
  window.addEventListener('scroll', highlightNav);
  
  // Add active class to current section on page load
  window.addEventListener('load', highlightNav);
});